/*
 * LinguaSolo: lesson locks and study-first start (Code Snippet 12)
 * - One rule for "can this student open this lesson": ls_lesson_state( $uid, $lesson_id ).
 *   A lesson is open when it is the first lesson of the course, or the lesson before it is completed.
 *   The level test places a student higher with user meta ls_level = 1..5 (level = topic position
 *   in the course): every lesson of a lower level is open, and the first lesson of that level is open.
 *   Inside the level the normal rule applies. Other cases can use the filter 'ls_lesson_open'.
 * - Course page, lesson sidebar and Next button: green tick on passed lessons, lock on lessons
 *   that are not open yet; locked links can't be clicked. A direct link to a locked lesson goes
 *   back to the course page with a short note.
 * - Administrators see the same ticks and locks but can still open every lesson.
 * - After login, students go to their course (or the course list), not the homepage.
 */

/* Ordered lesson IDs of a course (topic order, then lesson order) */
function ls_course_lesson_ids( $course_id ) {
	static $cache = array();
	if ( isset( $cache[ $course_id ] ) ) { return $cache[ $course_id ]; }
	$ids    = array();
	$GLOBALS['ls_lesson_level'] = $GLOBALS['ls_lesson_level'] ?? array();
	$topics = get_posts( array( 'post_type' => 'topics', 'post_parent' => $course_id, 'numberposts' => -1, 'orderby' => array( 'menu_order' => 'ASC', 'ID' => 'ASC' ), 'post_status' => 'any', 'fields' => 'ids' ) );
	foreach ( $topics as $ti => $t ) {
		$ls = get_posts( array( 'post_type' => 'lesson', 'post_parent' => $t, 'numberposts' => -1, 'orderby' => array( 'menu_order' => 'ASC', 'ID' => 'ASC' ), 'post_status' => 'publish', 'fields' => 'ids' ) );
		foreach ( $ls as $k => $lid ) { $GLOBALS['ls_lesson_level'][ $lid ] = array( $ti + 1, $k === 0 ); }
		$ids = array_merge( $ids, $ls );
	}
	return $cache[ $course_id ] = $ids;
}

function ls_lesson_course_id( $lesson_id ) {
	$topic = wp_get_post_parent_id( $lesson_id );
	$c     = $topic ? wp_get_post_parent_id( $topic ) : 0;
	if ( ! $c ) { $c = (int) get_post_meta( $lesson_id, '_tutor_course_id_for_lesson', true ); }
	return (int) $c;
}

/* States of every lesson of a course for a user: [lesson_id => 'done'|'open'|'locked'] */
function ls_course_lesson_states( $uid, $course_id ) {
	$ids   = ls_course_lesson_ids( $course_id );
	$tu    = function_exists( 'tutor_utils' ) ? tutor_utils() : null;
	$level = $uid ? (int) get_user_meta( $uid, 'ls_level', true ) : 0;
	$out   = array();
	$prev_done = true;
	foreach ( $ids as $i => $lid ) {
		$done = $uid && $tu && $tu->is_completed_lesson( $lid, $uid );
		$lv   = $GLOBALS['ls_lesson_level'][ $lid ] ?? array( 1, false );
		$open = $done || $i === 0 || $prev_done || ( $level > 1 && ( $lv[0] < $level || ( $lv[0] === $level && $lv[1] ) ) );
		$open = (bool) apply_filters( 'ls_lesson_open', $open, $lid, $uid, $course_id );
		$out[ $lid ] = $done ? 'done' : ( $open ? 'open' : 'locked' );
		$prev_done = $done;
	}
	return $out;
}

function ls_lesson_state( $uid, $lesson_id ) {
	$c = ls_lesson_course_id( $lesson_id );
	if ( ! $c ) { return 'open'; }
	$s = ls_course_lesson_states( $uid, $c );
	return $s[ $lesson_id ] ?? 'open';
}

/* Direct link to a locked lesson: back to the course page (administrators can open everything) */
add_action( 'template_redirect', function () {
	if ( ! is_singular( 'lesson' ) || current_user_can( 'manage_options' ) ) { return; }
	$lid = get_queried_object_id();
	if ( ls_lesson_state( get_current_user_id(), $lid ) === 'locked' ) {
		$c = ls_lesson_course_id( $lid );
		wp_safe_redirect( add_query_arg( 'ls_locked', 1, get_permalink( $c ) ) );
		exit;
	}
}, 5 );

/* Ticks and locks in the course page list, the lesson sidebar and the Next button */
add_action( 'wp_footer', function () {
	if ( ! is_singular( array( 'courses', 'lesson' ) ) ) { return; }
	$id = get_queried_object_id();
	$c  = is_singular( 'courses' ) ? $id : ls_lesson_course_id( $id );
	if ( ! $c ) { return; }
	$uid = get_current_user_id();
	$map = array();
	foreach ( ls_course_lesson_states( $uid, $c ) as $lid => $st ) {
		$map[ untrailingslashit( wp_parse_url( get_permalink( $lid ), PHP_URL_PATH ) ) ] = $st;
	}
	$owner = current_user_can( 'manage_options' ) && empty( $_GET['ls_as_student'] ); // ?ls_as_student=1 lets you see the student view
	?>
	<style>
	.ls-lk-badge{display:inline-grid;place-items:center;flex:none;width:22px;height:22px;border-radius:50%;margin:2px 12px 0 0}
	.ls-lk-badge svg{width:14px;height:14px}
	.ls-st-done .ls-lk-badge{background:#22b07d;color:#fff}
	.ls-st-locked .ls-lk-badge{background:#e7ebf3;color:#6b7590}
	a.ls-st-locked,.ls-st-locked a{cursor:not-allowed}
	a.ls-st-locked{opacity:.62}
	li.ls-st-locked{opacity:.62}
	li.ls-st-done .tutor-course-content-list-item-icon,a.ls-st-done>svg:first-child{color:#22b07d!important}
	.tutor-learning-nav-item .ls-lk-badge{margin:0}
	.tutor-learning-nav-item{display:flex!important;align-items:center;gap:10px}
	.tutor-learning-nav-item .tutor-overflow-hidden{flex:1 1 auto}
	.tutor-learning-area-footer a.ls-st-locked{pointer-events:none}
	.ls-lk-note{max-width:1180px;margin:16px auto;padding:14px 18px;border-radius:12px;background:#fff4e5;color:#7a4b00;font:500 15px/1.5 Inter,sans-serif}
	</style>
	<script>
	(function(){
		var MAP=<?php echo wp_json_encode( $map ); ?>,OWNER=<?php echo $owner ? 'true' : 'false'; ?>;
		var LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
		var TICK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
		function key(a){try{return new URL(a.href,location.href).pathname.replace(/\/$/,'')}catch(e){return ''}}
		function badge(st){var s=document.createElement('span');s.className='ls-lk-badge';s.innerHTML=st==='done'?TICK:LOCK;s.title=st==='done'?'Lesson passed':(OWNER?'Locked for students (you can open it)':'Finish the lesson before to open this one');return s}
		function run(){
			document.querySelectorAll('button').forEach(function(b){if(/^\s*Complete (the )?Course\s*$/i.test(b.textContent)){b.style.display='none'}});
			document.querySelectorAll('a[href*="/lessons/"]').forEach(function(a){
				if(a.dataset.lsLk){return}var st=MAP[key(a)];if(!st){return}a.dataset.lsLk=st;
				var footer=a.closest('.tutor-learning-area-footer');
				var li=a.closest('li.tutor-course-content-list-item');
				var box=li||a;box.classList.add('ls-st-'+st);
				if(st==='open'){return}
				if(!footer){var ic=li?li.querySelector('.tutor-course-content-list-item-icon'):a.querySelector(':scope>svg');var bd=badge(st);if(ic){ic.parentNode.insertBefore(bd,ic);ic.style.display='none'}else{(li||a).insertBefore(bd,(li||a).firstChild)}}
				if(st==='locked'&&!OWNER){
					a.setAttribute('aria-disabled','true');a.setAttribute('tabindex','-1');a.dataset.href=a.getAttribute('href');a.removeAttribute('href');a.setAttribute('role','link');
					a.title='Finish the lesson before to open this one';
					a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation()},true);
					if(footer){a.classList.add('ls-st-locked')}
				}
			});
		}
		if(/[?&]ls_locked=1/.test(location.search)){
			var n=document.createElement('div');n.className='ls-lk-note';n.setAttribute('role','status');n.textContent='This lesson opens when you finish the lesson before it.';
			var m=document.querySelector('main')||document.body;m.insertBefore(n,m.firstChild);
		}
		run();document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);
		var tm=0;new MutationObserver(function(){if(tm){return}tm=setTimeout(function(){tm=0;run()},400)}).observe(document.body,{childList:true,subtree:true});
	})();
	</script>
	<?php
}, 30 );

/* After login: students go straight to studying (their course, or the course list) */
function ls_study_url( $user ) {
	if ( ! $user || ! isset( $user->ID ) ) { return home_url( '/self-study-courses/' ); }
	if ( user_can( $user, 'manage_options' ) ) { return ''; }
	$tu = function_exists( 'tutor_utils' ) ? tutor_utils() : null;
	if ( $tu && defined( 'LS_ST_COURSE' ) && $tu->is_enrolled( LS_ST_COURSE, $user->ID ) ) { return get_permalink( LS_ST_COURSE ); }
	return home_url( '/self-study-courses/' );
}
add_filter( 'woocommerce_login_redirect', function ( $to, $user ) {
	if ( isset( $_REQUEST['redirect'] ) && $_REQUEST['redirect'] && false === strpos( $_REQUEST['redirect'], 'my-account' ) ) { return $to; }
	$u = ls_study_url( $user );
	return $u ? $u : $to;
}, 20, 2 );
add_filter( 'login_redirect', function ( $to, $requested, $user ) {
	if ( is_wp_error( $user ) || ! $user ) { return $to; }
	if ( $requested && false === strpos( $requested, 'wp-admin' ) && untrailingslashit( $requested ) !== untrailingslashit( home_url() ) ) { return $to; }
	$u = ls_study_url( $user );
	return $u ? $u : $to;
}, 20, 3 );
add_filter( 'tutor_login_redirect_url', function ( $to ) {
	$u = ls_study_url( wp_get_current_user() );
	return $u ? $u : $to;
}, 20 );

/* Menu "My course": only for logged-in users. Tutor's "Complete Course" button is hidden (lessons are completed one by one) */
add_action( 'wp_head', function () {
	echo '<style>body:not(.logged-in) .wp-block-navigation-item.ls-nav-mycourse{display:none!important}form:has(button[name=complete_course_btn]){display:none!important}</style>';
} );
