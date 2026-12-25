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
	if ( ! ls_has_course( $uid, $course_id ) ) {
		// Not bought (visitor or free account): only the free trial lessons (Lesson 1 of each live level)
		$trial = ls_trial_lessons( $course_id );
		$doneT = $uid ? (array) get_user_meta( $uid, 'ls_trial_done', true ) : array();
		$out   = array();
		foreach ( $ids as $lid ) {
			$out[ $lid ] = in_array( $lid, $trial, true ) ? ( in_array( $lid, $doneT, true ) ? 'done' : 'open' ) : 'locked';
		}
		return $out;
	}
	$level = $uid ? (int) get_user_meta( $uid, 'ls_level', true ) : 0;
	$out   = array();
	$prev_done = true;
	$exam      = $uid ? strtolower( (string) get_user_meta( $uid, 'ls_exam', true ) ) : '';
	$train_prev = array(); // exam-training lessons: own sequence per exam, outside the level sequence
	foreach ( $ids as $i => $lid ) {
		$done = $uid && $tu && $tu->is_completed_lesson( $lid, $uid );
		$tx   = strtolower( (string) get_post_meta( $lid, 'ls_exam_lesson', true ) ); // tcf | tef | ''
		if ( $tx ) {
			if ( $exam && $exam !== $tx && ! user_can( $uid, 'manage_options' ) ) { $out[ $lid ] = 'hidden'; continue; }
			$open = $done || ! isset( $train_prev[ $tx ] ) || $train_prev[ $tx ];
			$open = (bool) apply_filters( 'ls_lesson_open', $open, $lid, $uid, $course_id );
			$out[ $lid ] = $done ? 'done' : ( $open ? 'open' : 'locked' );
			$train_prev[ $tx ] = $done;
			continue;
		}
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

/* ---------- Free trial: Lesson 1 of each level ---------- */
/* Levels whose Lesson 1 is ready for the free trial (switch a level on when its lesson is live) */
function ls_trial_live_levels() { $l = get_option( 'ls_trial_levels', array( 1 ) ); return array_map( 'intval', (array) $l ); }
/* First lesson of every level: [level => lesson_id] */
function ls_level_first_lessons( $course_id ) {
	ls_course_lesson_ids( $course_id );
	$out = array();
	foreach ( $GLOBALS['ls_lesson_level'] ?? array() as $lid => $lv ) { if ( $lv[1] ) { $out[ $lv[0] ] = $lid; } }
	ksort( $out );
	return $out;
}
function ls_trial_lessons( $course_id ) {
	$f = ls_level_first_lessons( $course_id );
	return array_values( array_intersect_key( $f, array_flip( ls_trial_live_levels() ) ) );
}
function ls_has_course( $uid, $course_id ) {
	if ( ! $uid ) { return false; }
	if ( user_can( $uid, 'manage_options' ) ) { return true; }
	$tu = function_exists( 'tutor_utils' ) ? tutor_utils() : null;
	return $tu && $tu->is_enrolled( $course_id, $uid );
}

/* Trial lessons can be opened without buying (Tutor "preview") */
add_action( 'init', function () {
	if ( ! defined( 'LS_ST_COURSE' ) ) { return; }
	$t = array_merge( ls_trial_lessons( LS_ST_COURSE ), array_map( 'intval', array_values( (array) get_option( 'ls_trial_courses', array() ) ) ) ); $key = implode( ',', $t );
	if ( get_option( 'ls_trial_preview_set' ) === $key ) { return; }
	foreach ( $t as $lid ) { update_post_meta( $lid, '_is_preview', 1 ); }
	update_option( 'ls_trial_preview_set', $key, false );
}, 20 );

/* /?ls_trial=N (N = level 1..5): opens that level's free lesson. Visitors first create a free account,
   so their answers are saved to it and stay after they buy the course. */
add_action( 'template_redirect', function () {
	if ( ! isset( $_GET['ls_trial'] ) || 'signup' === $_GET['ls_trial'] || ! defined( 'LS_ST_COURSE' ) ) { return; }
	$tc = (array) get_option( 'ls_trial_courses', array() );
	$key = sanitize_key( $_GET['ls_trial'] );
	if ( isset( $tc[ $key ] ) ) {
		$lid = (int) $tc[ $key ];
		if ( ! $lid || get_post_status( $lid ) !== 'publish' ) { wp_safe_redirect( home_url( '/#free-lesson' ) ); exit; }
		if ( ! is_user_logged_in() ) {
			setcookie( 'ls_trial_next', (string) $lid, time() + DAY_IN_SECONDS, COOKIEPATH, COOKIE_DOMAIN, is_ssl(), true );
			wp_safe_redirect( home_url( '/student-registration/?ls_trial=signup' ) ); exit;
		}
		wp_safe_redirect( get_permalink( $lid ) ); exit;
	}
	$lv = (int) $_GET['ls_trial'];
	$f  = ls_level_first_lessons( LS_ST_COURSE );
	if ( empty( $f[ $lv ] ) || ! in_array( $lv, ls_trial_live_levels(), true ) ) { wp_safe_redirect( home_url( '/#free-lesson' ) ); exit; }
	$url = get_permalink( $f[ $lv ] );
	if ( ! is_user_logged_in() ) {
		setcookie( 'ls_trial_next', (string) $f[ $lv ], time() + DAY_IN_SECONDS, COOKIEPATH, COOKIE_DOMAIN, is_ssl(), true );
		wp_safe_redirect( home_url( '/student-registration/?ls_trial=signup' ) ); exit;
	}
	wp_safe_redirect( $url ); exit;
}, 1 );
/* After sign-up or sign-in: go to the free lesson that was chosen */
add_action( 'template_redirect', function () {
	if ( ! is_user_logged_in() || empty( $_COOKIE['ls_trial_next'] ) || isset( $_GET['ls_trial'] ) ) { return; }
	$lid = (int) $_COOKIE['ls_trial_next'];
	setcookie( 'ls_trial_next', '', time() - 3600, COOKIEPATH, COOKIE_DOMAIN, is_ssl(), true );
	if ( $lid && get_post_type( $lid ) === 'lesson' && ! is_singular( 'lesson' ) ) { wp_safe_redirect( get_permalink( $lid ) ); exit; }
}, 2 );
/* A free lesson finished (the lesson's own results page says so): remember it */
add_action( 'rest_api_init', function () {
	register_rest_route( 'linguasolo/v1', '/trial-done', array(
		'methods'             => 'POST',
		'permission_callback' => function () { return is_user_logged_in(); },
		'callback'            => function ( WP_REST_Request $r ) {
			$lid = (int) $r->get_param( 'lesson' );
			if ( ! in_array( $lid, ls_trial_lessons( ls_lesson_course_id( $lid ) ), true ) ) { return new WP_Error( 'ls_bad', 'not a trial lesson', array( 'status' => 400 ) ); }
			$uid  = get_current_user_id();
			$done = array_values( array_unique( array_merge( (array) get_user_meta( $uid, 'ls_trial_done', true ), array( $lid ) ) ) );
			update_user_meta( $uid, 'ls_trial_done', array_filter( array_map( 'intval', $done ) ) );
			$tu = function_exists( 'tutor_utils' ) ? tutor_utils() : null;
			if ( ls_has_course( $uid, LS_ST_COURSE ) ) { ls_trial_carry_over( $uid ); }
			return array( 'ok' => true );
		},
	) );
} );
/* Owner tool: which free lessons are on. POST /linguasolo/v1/trial-config {levels:[1,2], courses:{tcf:id, tef:id}} */
add_action( 'rest_api_init', function () {
	register_rest_route( 'linguasolo/v1', '/trial-config', array(
		'methods'             => 'POST',
		'permission_callback' => function () { return current_user_can( 'manage_options' ); },
		'callback'            => function ( WP_REST_Request $r ) {
			$lv = $r->get_param( 'levels' );
			if ( is_array( $lv ) ) { update_option( 'ls_trial_levels', array_values( array_filter( array_map( 'intval', $lv ), function ( $x ) { return $x >= 1 && $x <= 5; } ) ) ); }
			$c = $r->get_param( 'courses' );
			if ( is_array( $c ) ) { $o = array(); foreach ( $c as $k => $v ) { $o[ sanitize_key( $k ) ] = (int) $v; } update_option( 'ls_trial_courses', $o ); }
			return array( 'levels' => ls_trial_live_levels(), 'courses' => get_option( 'ls_trial_courses', array() ) );
		},
	) );
} );

/* Owner tool (for testing): mark a user's free lesson as passed. POST /linguasolo/v1/trial-done-for {user, lesson} */
add_action( 'rest_api_init', function () {
	register_rest_route( 'linguasolo/v1', '/trial-done-for', array(
		'methods'             => 'POST',
		'permission_callback' => function () { return current_user_can( 'manage_options' ); },
		'callback'            => function ( WP_REST_Request $r ) {
			$uid = (int) $r->get_param( 'user' ); $lid = (int) $r->get_param( 'lesson' );
			if ( ! $uid || ! get_userdata( $uid ) || ! in_array( $lid, ls_trial_lessons( LS_ST_COURSE ), true ) ) { return new WP_Error( 'ls_bad', 'bad user or lesson', array( 'status' => 400 ) ); }
			$done = array_values( array_unique( array_merge( (array) get_user_meta( $uid, 'ls_trial_done', true ), array( $lid ) ) ) );
			update_user_meta( $uid, 'ls_trial_done', array_filter( array_map( 'intval', $done ) ) );
			return array( 'ok' => true, 'done' => get_user_meta( $uid, 'ls_trial_done', true ) );
		},
	) );
} );

/* After buying: the free lesson counts as passed, the level is set, and the student continues at the next lesson */
function ls_trial_carry_over( $uid ) {
	$done = array_filter( array_map( 'intval', (array) get_user_meta( $uid, 'ls_trial_done', true ) ) );
	if ( ! $done || ! defined( 'LS_ST_COURSE' ) ) { return 0; }
	$tu = function_exists( 'tutor_utils' ) ? tutor_utils() : null;
	if ( ! $tu || ! $tu->is_enrolled( LS_ST_COURSE, $uid ) ) { return 0; }
	$ids = ls_course_lesson_ids( LS_ST_COURSE ); $next = 0;
	foreach ( $done as $lid ) {
		if ( ! $tu->is_completed_lesson( $lid, $uid ) ) {
			if ( method_exists( $tu, 'mark_lesson_complete' ) ) { $tu->mark_lesson_complete( $lid, $uid ); }
			else { update_user_meta( $uid, '_tutor_completed_lesson_id_' . $lid, tutor_time() ); }
		}
		$lv = $GLOBALS['ls_lesson_level'][ $lid ][0] ?? 1;
		if ( $lv > 1 && (int) get_user_meta( $uid, 'ls_level', true ) < $lv ) { update_user_meta( $uid, 'ls_level', $lv ); }
		$i = array_search( $lid, $ids, true );
		if ( $i !== false && isset( $ids[ $i + 1 ] ) ) { $next = $ids[ $i + 1 ]; }
	}
	delete_user_meta( $uid, 'ls_trial_done' );
	update_user_meta( $uid, 'ls_trial_moved', $done );
	if ( $next ) { update_user_meta( $uid, 'ls_trial_go_next', $next ); }
	return $next;
}
add_action( 'tutor_after_enrolled', function ( $course_id, $uid ) { if ( (int) $course_id === LS_ST_COURSE ) { ls_trial_carry_over( $uid ); } }, 20, 2 );
add_action( 'template_redirect', function () {
	$uid = get_current_user_id();
	if ( ! $uid || ! defined( 'LS_ST_COURSE' ) ) { return; }
	if ( get_user_meta( $uid, 'ls_trial_done', true ) ) { ls_trial_carry_over( $uid ); }
	$next = (int) get_user_meta( $uid, 'ls_trial_go_next', true );
	if ( ! $next ) { return; }
	$here = is_front_page() || is_singular( 'courses' ) || ( function_exists( 'is_account_page' ) && is_account_page() && ! is_wc_endpoint_url() );
	if ( $here ) { delete_user_meta( $uid, 'ls_trial_go_next' ); wp_safe_redirect( get_permalink( $next ) ); exit; }
}, 3 );

/* Direct link to a locked lesson: back to the course page (administrators can open everything) */
add_action( 'template_redirect', function () {
	if ( ! is_singular( 'lesson' ) || current_user_can( 'manage_options' ) ) { return; }
	$lid = get_queried_object_id();
	if ( ! is_user_logged_in() && in_array( $lid, ls_trial_lessons( ls_lesson_course_id( $lid ) ), true ) ) {
		// free lesson: create a free account first, so the answers are saved
		setcookie( 'ls_trial_next', (string) $lid, time() + DAY_IN_SECONDS, COOKIEPATH, COOKIE_DOMAIN, is_ssl(), true );
		wp_safe_redirect( home_url( '/student-registration/?ls_trial=signup' ) ); exit;
	}
	if ( in_array( ls_lesson_state( get_current_user_id(), $lid ), array( 'locked', 'hidden' ), true ) ) {
		$c = ls_lesson_course_id( $lid );
		wp_safe_redirect( add_query_arg( 'ls_locked', 1, get_permalink( $c ) ) );
		exit;
	}
}, 5 );

/* On an open lesson page, tell the lesson embed it may start (window.LS_LESSON_OPEN), so it does not need its own check */
add_action( 'wp_head', function () {
	if ( ! is_singular( 'lesson' ) ) { return; }
	$st = ls_lesson_state( get_current_user_id(), get_queried_object_id() );
	if ( ! in_array( $st, array( 'locked', 'hidden' ), true ) || current_user_can( 'manage_options' ) ) { echo '<script>window.LS_LESSON_OPEN=true;</script>' . "\n"; }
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
	$trial = is_singular( 'lesson' ) && in_array( $id, ls_trial_lessons( $c ), true ) && ( ! ls_has_course( $uid, $c ) || ( current_user_can( 'manage_options' ) && ! empty( $_GET['ls_as_trial'] ) ) ); // ?ls_as_trial=1: owner preview of the trial view
	$cfg   = array( 'trial' => $trial, 'lesson' => $id, 'offer' => ( defined( 'LS_ST_COURSE' ) && $c === LS_ST_COURSE ) ? home_url( '/product/french-exam-tcf-canada-tef-canada/?ls_from=trial' ) : add_query_arg( 'ls_from', 'trial', get_permalink( $c ) ), 'training' => ! ( defined( 'LS_ST_COURSE' ) && $c === LS_ST_COURSE ), 'api' => esc_url_raw( rest_url( 'linguasolo/v1/trial-done' ) ), 'nonce' => wp_create_nonce( 'wp_rest' ) );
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
	.ls-trial-bar{background:#e8f6ef!important;color:#14532d!important}
	.ls-lk-note{max-width:1180px;margin:16px auto;padding:14px 18px;border-radius:12px;background:#fff4e5;color:#7a4b00;font:500 15px/1.5 Inter,sans-serif}
	</style>
	<script>
	(function(){
		var MAP=<?php echo wp_json_encode( $map ); ?>,OWNER=<?php echo $owner ? 'true' : 'false'; ?>,TR=<?php echo wp_json_encode( $cfg ); ?>;
		if(TR.trial){
			window.addEventListener('message',function(e){if(e.data&&e.data.type==='linguasolo:lesson-complete'){fetch(TR.api,{method:'POST',credentials:'same-origin',headers:{'X-WP-Nonce':TR.nonce,'Content-Type':'application/json'},body:JSON.stringify({lesson:TR.lesson})})}});
		}
		var LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
		var TICK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
		function key(a){try{return new URL(a.href,location.href).pathname.replace(/\/$/,'')}catch(e){return ''}}
		function badge(st){var s=document.createElement('span');s.className='ls-lk-badge';s.innerHTML=st==='done'?TICK:LOCK;s.title=st==='done'?'Lesson passed':(OWNER?'Locked for students (you can open it)':'Finish the lesson before to open this one');return s}
		function run(){
			if(TR.trial){document.querySelectorAll('.tutor-learning-area-footer a').forEach(function(a){if(a.dataset.lsLk!=='offer'&&/next/i.test(a.textContent)){a.dataset.lsLk='offer';a.setAttribute('href',TR.offer);a.removeAttribute('aria-disabled');a.classList.remove('ls-st-locked');a.textContent='Next lesson'}})}
			document.querySelectorAll('button').forEach(function(b){if(/^\s*Complete (the )?Course\s*$/i.test(b.textContent)){b.style.display='none'}});
			document.querySelectorAll('a[href*="/lessons/"]').forEach(function(a){
				if(a.dataset.lsLk){return}var st=MAP[key(a)];if(!st){return}a.dataset.lsLk=st;
				var footer=a.closest('.tutor-learning-area-footer');
				var li=a.closest('li.tutor-course-content-list-item');
				var box=li||a;box.classList.add('ls-st-'+st);
				if(st==='hidden'){(li||(footer?a:a)).style.display='none';return}
				if(TR.trial&&footer&&/next/i.test(a.textContent)){a.dataset.lsLk='offer';a.setAttribute('href',TR.offer);a.classList.remove('ls-st-locked');a.textContent='Next lesson';return}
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
		if(TR.trial){
			var tb=document.createElement('div');tb.className='ls-lk-note ls-trial-bar';tb.setAttribute('role','status');
			tb.innerHTML=TR.training?'<b>1st training test for free.</b> Your answers are saved to your account. When you finish, press <b>Next lesson</b> to continue the training.':'<b>1st lesson for free.</b> Your answers are saved to your account. When you finish, press <b>Next lesson</b> to continue the course.';
			var lc=document.querySelector('.tutor-lesson-content, .tutor-course-topic-single-body, main')||document.body;lc.insertBefore(tb,lc.firstChild);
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

/* Sign-up page reached from a free lesson, and the course page reached after a free lesson */
add_action( 'wp_footer', function () {
	$msg = '';
	if ( isset( $_GET['ls_trial'] ) && 'signup' === $_GET['ls_trial'] ) {
		$msg = '<b>Create your free account to start your free lesson or training test.</b> Your answers are saved to it, so nothing is lost if you continue with the course. Already have an account? <a href="' . esc_url( home_url( '/my-account/' ) ) . '">Sign in</a>';
	} elseif ( isset( $_GET['ls_from'] ) && 'trial' === $_GET['ls_from'] ) {
		$msg = '<b>Well done, your free lesson is saved.</b> Get the course to continue with the next lesson. Your result stays in your account and the lesson shows as passed.';
	}
	if ( ! $msg ) { return; }
	echo '<div id="ls-trial-msg" role="status" style="max-width:1180px;margin:16px auto;padding:14px 18px;border-radius:12px;background:#e8f6ef;color:#14532d;font:500 15px/1.55 Inter,sans-serif">' . $msg . '</div>';
	echo '<script>(function(){var n=document.getElementById("ls-trial-msg"),m=document.querySelector("main")||document.body;if(n&&m){m.insertBefore(n,m.firstChild)}})();</script>';
} );

/* Homepage: which free lessons are ready (window.LS_TRIAL.live = [levels]) */
add_action( 'wp_head', function () {
	if ( ! is_front_page() ) { return; }
	$courses = array();
	foreach ( (array) get_option( 'ls_trial_courses', array() ) as $k => $lid ) { if ( $lid && get_post_status( (int) $lid ) === 'publish' ) { $courses[ $k ] = true; } }
	echo '<script>window.LS_TRIAL=' . wp_json_encode( array( 'live' => ls_trial_live_levels(), 'courses' => (object) $courses ) ) . ';</script>' . "\n";
}, 5 );
