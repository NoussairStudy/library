<?php
/**
 * LinguaSolo lesson progress and statistics (Code Snippets, run everywhere).
 *
 * Saves each logged-in student's lesson state to their account (user meta ls_prog_<lesson>), so a lesson
 * started on a computer continues on a phone. Lessons send a few requests per lesson (every 90 s while
 * active and when a stage is finished), never one per answer. An admin page (Tools > LinguaSolo stats)
 * summarises the saved states: starts, completions, real active time, hardest questions, common answers.
 * From the same page the owner can open one student's answers and ask the student to redo a lesson or
 * some of its parts. The old answers are archived (user meta ls_prog_arch_<lesson>), never deleted, and
 * can be restored. A reset wins over the copy kept in the student's browser on every device
 * (user meta ls_prog_reset_<lesson> = time; the lesson adopts the account copy when its own copy is older).
 */
if ( ! defined( 'ABSPATH' ) ) { return; }

function ls_prog_lesson_id( $id ) { return preg_replace( '/[^a-z0-9\-]/', '', strtolower( (string) $id ) ); }
function ls_prog_is_state_key( $k ) { return 0 === strpos( $k, 'ls_prog_' ) && ! preg_match( '/^ls_prog_(time|arch|reset)_/', $k ); }

add_action( 'rest_api_init', function () {
	// The site owner's "Restart this lesson" button (only admins see it): clears their own answers in that lesson.
	register_rest_route( 'linguasolo/v1', '/progress/restart', array(
		'methods'             => 'POST',
		'permission_callback' => function () { return current_user_can( 'manage_options' ); },
		'callback'            => function ( WP_REST_Request $r ) {
			$id = ls_prog_lesson_id( $r->get_param( 'lesson' ) );
			if ( ! $id ) { return new WP_Error( 'ls_bad', 'lesson missing', array( 'status' => 400 ) ); }
			$uid = get_current_user_id();
			$raw = get_user_meta( $uid, 'ls_prog_' . $id, true );
			$st = $raw ? json_decode( $raw, true ) : array();
			$new = ls_prog_reset_all( $uid, $id, is_array( $st ) ? $st : array(), 'restart by owner', 'Leçon recommencée.' );
			return array( 'ok' => true, 'state' => $new, 'resetAt' => $new['rv'] );
		},
	) );
	register_rest_route( 'linguasolo/v1', '/progress', array(
		array(
			'methods'             => 'GET',
			'permission_callback' => function () { return is_user_logged_in(); },
			'callback'            => function ( WP_REST_Request $r ) {
				$id = ls_prog_lesson_id( $r->get_param( 'lesson' ) );
				if ( ! $id ) { return new WP_Error( 'ls_bad', 'lesson missing', array( 'status' => 400 ) ); }
				$raw  = get_user_meta( get_current_user_id(), 'ls_prog_' . $id, true );
				$meta = get_option( 'ls_lesson_meta_' . $id );
				$reset = (int) get_user_meta( get_current_user_id(), 'ls_prog_reset_' . $id, true );
				return array( 'state' => $raw ? json_decode( $raw ) : null, 'metaV' => is_array( $meta ) ? $meta['v'] : '', 'resetAt' => $reset );
			},
		),
		array(
			'methods'             => 'POST',
			'permission_callback' => function () { return is_user_logged_in(); },
			'callback'            => function ( WP_REST_Request $r ) {
				$id = ls_prog_lesson_id( $r->get_param( 'lesson' ) );
				$state = $r->get_param( 'state' );
				if ( ! $id || ! is_array( $state ) ) { return new WP_Error( 'ls_bad', 'bad request', array( 'status' => 400 ) ); }
				$reset = (int) get_user_meta( get_current_user_id(), 'ls_prog_reset_' . $id, true );
				if ( $reset && ( empty( $state['rv'] ) || (int) $state['rv'] < $reset ) ) {
					// an older copy from before the teacher's reset: refuse it, the lesson then loads the account copy
					return new WP_REST_Response( array( 'ok' => false, 'reset' => $reset ), 409 );
				}
				$json = wp_json_encode( $state );
				if ( strlen( $json ) > 300000 ) { return new WP_Error( 'ls_big', 'too large', array( 'status' => 413 ) ); }
				update_user_meta( get_current_user_id(), 'ls_prog_' . $id, wp_slash( $json ) );
				update_user_meta( get_current_user_id(), 'ls_prog_time_' . $id, time() );
				$meta = $r->get_param( 'meta' );
				if ( is_array( $meta ) && ! empty( $meta['v'] ) && strlen( wp_json_encode( $meta ) ) < 200000 ) {
					update_option( 'ls_lesson_meta_' . $id, $meta, false );
				}
				return array( 'ok' => true, 'saved' => time() );
			},
		),
	) );
} );

add_action( 'wp_head', function () {
	if ( ! is_user_logged_in() ) { return; }
	$api = array( 'url' => esc_url_raw( rest_url( 'linguasolo/v1/progress' ) ), 'nonce' => wp_create_nonce( 'wp_rest' ) );
	if ( current_user_can( 'manage_options' ) ) { $api['restart'] = esc_url_raw( rest_url( 'linguasolo/v1/progress/restart' ) ); }
	echo '<script>window.LS_PROG_API=' . wp_json_encode( $api ) . ';</script>' . "\n";
}, 6 );

/* ---------- admin statistics page ---------- */
add_action( 'admin_menu', function () {
	add_management_page( 'LinguaSolo stats', 'LinguaSolo stats', 'manage_options', 'ls-stats', 'ls_stats_page' );
} );

function ls_stats_page() {
	if ( ! current_user_can( 'manage_options' ) ) { return; }
	global $wpdb;
	if ( ! empty( $_GET['student'] ) && ! empty( $_GET['lesson'] ) ) { ls_student_page( (int) $_GET['student'], ls_prog_lesson_id( $_GET['lesson'] ) ); return; }
	$rows = $wpdb->get_results( "SELECT user_id, meta_key, meta_value FROM {$wpdb->usermeta} WHERE meta_key LIKE 'ls\\_prog\\_%'" );
	$admins = get_users( array( 'role' => 'administrator', 'fields' => 'ID' ) );
	$by = array();
	foreach ( $rows as $row ) {
		if ( in_array( (string) $row->user_id, array_map( 'strval', $admins ), true ) && empty( $_GET['admins'] ) ) { continue; }
		if ( ! ls_prog_is_state_key( $row->meta_key ) ) { continue; }
		$lesson = substr( $row->meta_key, 8 );
		$st = json_decode( $row->meta_value, true );
		if ( ! is_array( $st ) ) { continue; }
		$st['_uid'] = (int) $row->user_id;
		$by[ $lesson ][] = $st;
	}
	ksort( $by );
	echo '<div class="wrap"><h1>LinguaSolo statistics</h1>';
	if ( ! empty( $_GET['ls_msg'] ) ) { echo '<div class="notice notice-success"><p>' . esc_html( wp_unslash( $_GET['ls_msg'] ) ) . '</p></div>'; }
	echo '<p>Students who are logged in. Administrators are left out (<a href="' . esc_url( add_query_arg( 'admins', '1' ) ) . '">include them</a>). Time is active time only: the lesson clock stops after 2 minutes without any action.</p>';
	if ( ! $by ) { echo '<p>No lesson progress saved yet.</p></div>'; return; }
	foreach ( $by as $lesson => $states ) {
		$meta  = get_option( 'ls_lesson_meta_' . $lesson );
		$items = is_array( $meta ) && isset( $meta['items'] ) ? $meta['items'] : array();
		$stages = is_array( $meta ) && isset( $meta['stages'] ) ? $meta['stages'] : array();
		$n = count( $states ); $fin = 0; $times = array(); $q = array(); $st_t = array(); $topics = array();
		foreach ( $states as $s ) {
			if ( ! empty( $s['finished'] ) ) { $fin++; $times[] = (float) ( isset( $s['elapsed'] ) ? $s['elapsed'] : 0 ); }
			foreach ( ( isset( $s['st'] ) && is_array( $s['st'] ) ? $s['st'] : array() ) as $sid => $sec ) { $st_t[ $sid ][] = (float) $sec; }
			foreach ( ( isset( $s['ans'] ) && is_array( $s['ans'] ) ? $s['ans'] : array() ) as $k => $a ) {
				if ( ! isset( $q[ $k ] ) ) { $q[ $k ] = array( 'n' => 0, 'wrong' => 0, 'hint' => 0, 'tries' => 0, 'typo' => 0, 'vals' => array() ); }
				$q[ $k ]['n']++;
				$q[ $k ]['tries'] += isset( $a['n'] ) ? (int) $a['n'] : 1;
				if ( ! empty( $a['h'] ) ) { $q[ $k ]['hint']++; }
				if ( empty( $a['ok'] ) ) {
					$q[ $k ]['wrong']++;
					$v = is_array( $a['v'] ) ? implode( ' | ', array_map( 'strval', $a['v'] ) ) : (string) $a['v'];
					if ( isset( $items[ $k ]['o'] ) && is_numeric( $v ) && isset( $items[ $k ]['o'][ (int) $v ] ) ) { $v = $items[ $k ]['o'][ (int) $v ]; }
					$v = mb_substr( trim( $v ), 0, 80 );
					$q[ $k ]['vals'][ $v ] = ( isset( $q[ $k ]['vals'][ $v ] ) ? $q[ $k ]['vals'][ $v ] : 0 ) + 1;
					$tp = isset( $items[ $k ]['topic'] ) ? $items[ $k ]['topic'] : '';
					if ( $tp ) { $topics[ $tp ] = ( isset( $topics[ $tp ] ) ? $topics[ $tp ] : 0 ) + 1; }
				}
				if ( ! empty( $s['ty'][ $k ] ) ) { $q[ $k ]['typo']++; }
			}
		}
		$title = is_array( $meta ) && ! empty( $meta['title'] ) ? $meta['title'] : $lesson;
		sort( $times ); $med = $times ? $times[ (int) floor( count( $times ) / 2 ) ] : 0;
		echo '<h2>' . esc_html( $title ) . '</h2>';
		echo '<details><summary><b>Students</b> (open one to see the answers or ask the student to redo the lesson)</summary><table class="widefat striped" style="max-width:900px"><tr><th>Student</th><th>Answered</th><th>Finished</th><th>Active time</th><th>Last saved</th><th></th></tr>';
		foreach ( $states as $s ) {
			$u = get_userdata( $s['_uid'] ); if ( ! $u ) { continue; }
			$saved = (int) get_user_meta( $s['_uid'], 'ls_prog_time_' . $lesson, true );
			$link = add_query_arg( array( 'page' => 'ls-stats', 'student' => $s['_uid'], 'lesson' => $lesson ), admin_url( 'tools.php' ) );
			echo '<tr><td>' . esc_html( $u->display_name ) . ' <span style="color:#777">' . esc_html( $u->user_email ) . '</span></td><td>' . ( isset( $s['ans'] ) && is_array( $s['ans'] ) ? count( $s['ans'] ) : 0 ) . '</td><td>' . ( ! empty( $s['finished'] ) ? 'yes' : 'no' ) . '</td><td>' . round( ( isset( $s['elapsed'] ) ? (float) $s['elapsed'] : 0 ) / 60 ) . ' min</td><td>' . ( $saved ? esc_html( wp_date( 'Y-m-d H:i', $saved ) ) : '' ) . '</td><td><a class="button" href="' . esc_url( $link ) . '">Open</a></td></tr>';
		}
		echo '</table></details>';
		echo '<p><b>' . $n . '</b> started · <b>' . $fin . '</b> finished · median active time of those who finished: <b>' . ( $med ? round( $med / 60 ) . ' min' : 'n/a' ) . '</b>' . ( $times ? ' (shortest ' . round( $times[0] / 60 ) . ', longest ' . round( end( $times ) / 60 ) . ' min)' : '' ) . '</p>';
		if ( $st_t ) {
			echo '<details><summary>Average active time per stage</summary><table class="widefat striped" style="max-width:700px"><tr><th>Stage</th><th>Students</th><th>Average</th></tr>';
			foreach ( $st_t as $sid => $arr ) { echo '<tr><td>' . esc_html( isset( $stages[ $sid ] ) ? $stages[ $sid ] : $sid ) . '</td><td>' . count( $arr ) . '</td><td>' . round( array_sum( $arr ) / count( $arr ) / 60, 1 ) . ' min</td></tr>'; }
			echo '</table></details>';
		}
		if ( $topics ) {
			arsort( $topics );
			echo '<h3>Topics with the most mistakes</h3><ul>';
			foreach ( $topics as $tp => $c ) { echo '<li>' . esc_html( isset( $meta['topics'][ $tp ] ) ? $meta['topics'][ $tp ] : $tp ) . ': ' . $c . '</li>'; }
			echo '</ul>';
		}
		uasort( $q, function ( $a, $b ) { $ra = $a['n'] ? $a['wrong'] / $a['n'] : 0; $rb = $b['n'] ? $b['wrong'] / $b['n'] : 0; return $rb <=> $ra; } );
		echo '<h3>Hardest questions (first try)</h3><table class="widefat striped"><tr><th>Q</th><th>Question</th><th>Answered</th><th>Wrong first try</th><th>Used hint</th><th>Average tries</th><th>Typos</th><th>Most common wrong answers</th></tr>';
		$shown = 0;
		foreach ( $q as $k => $d ) {
			if ( $shown++ >= 25 ) { break; }
			arsort( $d['vals'] ); $vals = array_slice( $d['vals'], 0, 3, true ); $vt = array();
			foreach ( $vals as $v => $c ) { $vt[] = esc_html( $v ) . ' (' . $c . ')'; }
			$it = isset( $items[ $k ] ) ? $items[ $k ] : array();
			echo '<tr><td>' . esc_html( isset( $it['n'] ) ? $it['n'] : $k ) . '</td><td>' . esc_html( isset( $it['q'] ) ? $it['q'] : $k ) . '</td><td>' . $d['n'] . '</td><td>' . round( 100 * $d['wrong'] / max( 1, $d['n'] ) ) . '%</td><td>' . round( 100 * $d['hint'] / max( 1, $d['n'] ) ) . '%</td><td>' . round( $d['tries'] / max( 1, $d['n'] ), 1 ) . '</td><td>' . $d['typo'] . '</td><td>' . implode( '<br>', $vt ) . '</td></tr>';
		}
		echo '</table>';
	}
	echo '</div>';
}

/* ---------- one student's answers, and "redo" ---------- */
function ls_prog_val( $a, $item ) {
	if ( ! is_array( $a ) || ! array_key_exists( 'v', $a ) ) { return ''; }
	$v = $a['v'];
	if ( is_array( $v ) ) { return implode( ' | ', array_map( 'strval', $v ) ); }
	if ( isset( $item['o'] ) && is_numeric( $v ) && isset( $item['o'][ (int) $v ] ) ) { return $item['o'][ (int) $v ]; }
	return (string) $v;
}
function ls_student_page( $uid, $lesson ) {
	$u = get_userdata( $uid );
	$back = add_query_arg( array( 'page' => 'ls-stats' ), admin_url( 'tools.php' ) );
	echo '<div class="wrap"><p><a href="' . esc_url( $back ) . '">&larr; All statistics</a></p>';
	if ( ! empty( $_GET['ls_msg'] ) ) { echo '<div class="notice notice-success"><p>' . esc_html( wp_unslash( $_GET['ls_msg'] ) ) . '</p></div>'; }
	$raw = get_user_meta( $uid, 'ls_prog_' . $lesson, true );
	$st = $raw ? json_decode( $raw, true ) : null;
	$meta = get_option( 'ls_lesson_meta_' . $lesson );
	$items = is_array( $meta ) && isset( $meta['items'] ) ? $meta['items'] : array();
	$stages = is_array( $meta ) && isset( $meta['stages'] ) ? $meta['stages'] : array();
	$title = is_array( $meta ) && ! empty( $meta['title'] ) ? $meta['title'] : $lesson;
	echo '<h1>' . esc_html( $title ) . ' · ' . esc_html( $u ? $u->display_name : '#' . $uid ) . '</h1>';
	if ( ! is_array( $st ) ) { echo '<p>No saved progress for this lesson.</p></div>'; return; }
	$ans = isset( $st['ans'] ) && is_array( $st['ans'] ) ? $st['ans'] : array();
	$ok = 0; foreach ( $ans as $a ) { if ( ! empty( $a['ok'] ) ) { $ok++; } }
	echo '<p><b>' . count( $ans ) . '</b> questions answered · <b>' . $ok . '</b> right at the first try · active time <b>' . round( ( isset( $st['elapsed'] ) ? (float) $st['elapsed'] : 0 ) / 60 ) . ' min</b> · finished: <b>' . ( ! empty( $st['finished'] ) ? 'yes' : 'no' ) . '</b></p>';
	// redo form
	$action = admin_url( 'admin-post.php' );
	echo '<div style="background:#fff;border:1px solid #ccd0d4;padding:12px 16px;max-width:900px;margin:12px 0"><h2 style="margin-top:0">Ask the student to do it again</h2>';
	echo '<form method="post" action="' . esc_url( $action ) . '" onsubmit="return confirm(\'The selected answers will be cleared for this student, on all their devices. The old answers are kept here and can be restored. Continue?\');">';
	wp_nonce_field( 'ls_reset_' . $uid . '_' . $lesson );
	echo '<input type="hidden" name="action" value="ls_prog_reset"><input type="hidden" name="uid" value="' . (int) $uid . '"><input type="hidden" name="lesson" value="' . esc_attr( $lesson ) . '">';
	echo '<p><label><input type="radio" name="what" value="all" checked> The whole lesson</label><br><label><input type="radio" name="what" value="parts"> Only these parts:</label></p><p style="margin-left:22px">';
	foreach ( $stages as $sid => $name ) {
		if ( in_array( $sid, array( 'intro', 'results', 'practice' ), true ) ) { continue; }
		echo '<label style="display:inline-block;margin:2px 14px 2px 0"><input type="checkbox" name="stages[]" value="' . esc_attr( $sid ) . '" onclick="this.form.what[1].checked=true"> ' . esc_html( $name ) . '</label>';
	}
	echo '</p><p class="description">The lesson stays open: nothing is locked. Next time the student opens it, they see a message and the cleared questions are empty again.</p>';
	submit_button( 'Clear and ask to redo', 'primary', 'submit', false );
	echo '</form>';
	$arch = get_user_meta( $uid, 'ls_prog_arch_' . $lesson, true );
	$arch = $arch ? json_decode( $arch, true ) : array();
	if ( $arch ) {
		echo '<h3>Earlier versions (kept after each reset)</h3><ul>';
		foreach ( array_reverse( $arch, true ) as $i => $a ) {
			$n = isset( $a['state']['ans'] ) && is_array( $a['state']['ans'] ) ? count( $a['state']['ans'] ) : 0;
			echo '<li>' . esc_html( wp_date( 'Y-m-d H:i', (int) $a['time'] ) ) . ' · ' . $n . ' answers · ' . esc_html( isset( $a['what'] ) ? $a['what'] : '' ) . ' <form method="post" action="' . esc_url( $action ) . '" style="display:inline" onsubmit="return confirm(\'Put this earlier version back for the student?\');">';
			wp_nonce_field( 'ls_reset_' . $uid . '_' . $lesson );
			echo '<input type="hidden" name="action" value="ls_prog_restore"><input type="hidden" name="uid" value="' . (int) $uid . '"><input type="hidden" name="lesson" value="' . esc_attr( $lesson ) . '"><input type="hidden" name="i" value="' . (int) $i . '"><button class="button button-small">Restore</button></form></li>';
		}
		echo '</ul>';
	}
	echo '</div>';
	// answers per stage
	$per = array();
	foreach ( $items as $k => $it ) { $per[ isset( $it['stage'] ) ? $it['stage'] : '?' ][ $k ] = $it; }
	foreach ( $per as $sid => $list ) {
		echo '<h2>' . esc_html( isset( $stages[ $sid ] ) ? $stages[ $sid ] : $sid ) . '</h2><table class="widefat striped"><tr><th>Q</th><th>Question</th><th>First answer</th><th>Last answer</th><th>1st try</th><th>Tries</th><th>Hint</th></tr>';
		foreach ( $list as $k => $it ) {
			$a = isset( $ans[ $k ] ) ? $ans[ $k ] : null;
			$first = $a ? ls_prog_val( $a, $it ) : '';
			$last = $a && array_key_exists( 'lv', $a ) ? ls_prog_val( array( 'v' => $a['lv'] ), $it ) : $first;
			$res = ! $a ? '<span style="color:#999">not answered</span>' : ( ! empty( $a['ok'] ) ? '<span style="color:#0a7a2f">right</span>' : '<span style="color:#b32d2e">wrong</span>' . ( ! empty( $a['fix'] ) ? ', corrected later' : '' ) );
			echo '<tr><td>' . esc_html( isset( $it['n'] ) ? $it['n'] : '' ) . '</td><td>' . esc_html( isset( $it['q'] ) ? $it['q'] : $k ) . '</td><td>' . esc_html( $first ) . '</td><td>' . esc_html( $last !== $first ? $last : '' ) . '</td><td>' . $res . '</td><td>' . ( $a ? (int) ( isset( $a['n'] ) ? $a['n'] : 1 ) : '' ) . '</td><td>' . ( $a && ! empty( $a['h'] ) ? 'yes' : '' ) . '</td></tr>';
		}
		echo '</table>';
	}
	if ( ! empty( $st['write'] ) && is_array( $st['write'] ) ) {
		echo '<h2>Writing</h2>';
		foreach ( $st['write'] as $wid => $w ) { if ( ! empty( $w['text'] ) ) { echo '<div style="background:#fff;border:1px solid #ddd;padding:10px;max-width:900px;white-space:pre-wrap">' . esc_html( $w['text'] ) . '</div>'; } }
	}
	echo '</div>';
}
function ls_prog_archive( $uid, $lesson, $state, $what ) {
	$arch = get_user_meta( $uid, 'ls_prog_arch_' . $lesson, true );
	$arch = $arch ? json_decode( $arch, true ) : array();
	if ( ! is_array( $arch ) ) { $arch = array(); }
	$arch[] = array( 'time' => time(), 'what' => $what, 'state' => $state );
	$arch = array_slice( $arch, -10 );
	update_user_meta( $uid, 'ls_prog_arch_' . $lesson, wp_slash( wp_json_encode( $arch ) ) );
}
function ls_prog_back( $uid, $lesson, $msg ) {
	wp_safe_redirect( add_query_arg( array( 'page' => 'ls-stats', 'student' => $uid, 'lesson' => $lesson, 'ls_msg' => rawurlencode( $msg ) ), admin_url( 'tools.php' ) ) );
	exit;
}
/* Clear a whole lesson for one user: archive the old state, save a fresh one that wins on every device. */
function ls_prog_reset_all( $uid, $lesson, $st, $what, $note ) {
	$now = time();
	ls_prog_archive( $uid, $lesson, $st, $what );
	$new = array( 'v' => 2, 'started' => $now * 1000, 'elapsed' => 0, 'view' => 'intro', 'ans' => new stdClass(), 'prac' => new stdClass(), 'builder' => new stdClass(), 'rec' => new stdClass(), 'write' => new stdClass(), 'finished' => false, 'completedSent' => ! empty( $st['completedSent'] ), 'rv' => $now, 'resetNote' => 'toute la leçon', 'resetMsg' => $note );
	update_user_meta( $uid, 'ls_prog_' . $lesson, wp_slash( wp_json_encode( $new ) ) );
	update_user_meta( $uid, 'ls_prog_time_' . $lesson, $now );
	update_user_meta( $uid, 'ls_prog_reset_' . $lesson, $now );
	return $new;
}
add_action( 'admin_post_ls_prog_reset', function () {
	$uid = (int) ( isset( $_POST['uid'] ) ? $_POST['uid'] : 0 ); $lesson = ls_prog_lesson_id( isset( $_POST['lesson'] ) ? $_POST['lesson'] : '' );
	if ( ! current_user_can( 'manage_options' ) || ! $uid || ! $lesson ) { wp_die( 'Not allowed' ); }
	check_admin_referer( 'ls_reset_' . $uid . '_' . $lesson );
	$raw = get_user_meta( $uid, 'ls_prog_' . $lesson, true );
	$st = $raw ? json_decode( $raw, true ) : null;
	if ( ! is_array( $st ) ) { ls_prog_back( $uid, $lesson, 'Nothing to reset.' ); }
	$meta = get_option( 'ls_lesson_meta_' . $lesson );
	$stages = is_array( $meta ) && isset( $meta['stages'] ) ? $meta['stages'] : array();
	$parts = is_array( $meta ) && isset( $meta['parts'] ) ? $meta['parts'] : array( 'write' => array(), 'rec' => array() );
	$now = time();
	$all = ( isset( $_POST['what'] ) ? $_POST['what'] : 'all' ) !== 'parts';
	$sel = $all ? array() : array_map( 'ls_prog_lesson_id', (array) ( isset( $_POST['stages'] ) ? $_POST['stages'] : array() ) );
	if ( ! $all && ! $sel ) { ls_prog_back( $uid, $lesson, 'Choose at least one part.' ); }
	if ( ! $all ) { ls_prog_archive( $uid, $lesson, $st, 'reset: ' . implode( ', ', $sel ) ); }
	if ( $all ) {
		ls_prog_reset_all( $uid, $lesson, $st, 'whole lesson reset', '' );
		ls_prog_back( $uid, $lesson, 'Done. The student will be asked to redo it next time they open the lesson. The old answers are kept below.' );
	} else {
		$new = $st; $names = array();
		foreach ( $sel as $sid ) { $names[] = isset( $stages[ $sid ] ) ? $stages[ $sid ] : $sid; }
		foreach ( array( 'ans', 'prac', 'ty', 'hint' ) as $f ) {
			if ( empty( $new[ $f ] ) || ! is_array( $new[ $f ] ) ) { continue; }
			foreach ( array_keys( $new[ $f ] ) as $k ) { foreach ( $sel as $sid ) { if ( 0 === strpos( $k, $sid . '-' ) ) { unset( $new[ $f ][ $k ] ); } } }
			if ( ! $new[ $f ] ) { $new[ $f ] = new stdClass(); }
		}
		foreach ( array( 'write', 'rec' ) as $f ) {
			if ( empty( $new[ $f ] ) || ! is_array( $new[ $f ] ) ) { continue; }
			foreach ( array_keys( $new[ $f ] ) as $k ) { if ( isset( $parts[ $f ][ $k ] ) && in_array( $parts[ $f ][ $k ], $sel, true ) ) { unset( $new[ $f ][ $k ] ); } }
			if ( ! $new[ $f ] ) { $new[ $f ] = new stdClass(); }
		}
		if ( isset( $stages['break'] ) && in_array( 'break', $sel, true ) ) { unset( $new['breakDone'] ); }
		$new['finished'] = false; $new['view'] = $sel[0]; $new['rv'] = $now; $new['resetNote'] = implode( ', ', $names ); $new['resetMsg'] = '';
	}
	update_user_meta( $uid, 'ls_prog_' . $lesson, wp_slash( wp_json_encode( $new ) ) );
	update_user_meta( $uid, 'ls_prog_time_' . $lesson, $now );
	update_user_meta( $uid, 'ls_prog_reset_' . $lesson, $now );
	ls_prog_back( $uid, $lesson, 'Done. The student will be asked to redo it next time they open the lesson. The old answers are kept below.' );
} );
add_action( 'admin_post_ls_prog_restore', function () {
	$uid = (int) ( isset( $_POST['uid'] ) ? $_POST['uid'] : 0 ); $lesson = ls_prog_lesson_id( isset( $_POST['lesson'] ) ? $_POST['lesson'] : '' );
	if ( ! current_user_can( 'manage_options' ) || ! $uid || ! $lesson ) { wp_die( 'Not allowed' ); }
	check_admin_referer( 'ls_reset_' . $uid . '_' . $lesson );
	$arch = get_user_meta( $uid, 'ls_prog_arch_' . $lesson, true );
	$arch = $arch ? json_decode( $arch, true ) : array();
	$i = (int) ( isset( $_POST['i'] ) ? $_POST['i'] : -1 );
	if ( ! isset( $arch[ $i ]['state'] ) ) { ls_prog_back( $uid, $lesson, 'Version not found.' ); }
	$raw = get_user_meta( $uid, 'ls_prog_' . $lesson, true );
	if ( $raw ) { ls_prog_archive( $uid, $lesson, json_decode( $raw, true ), 'before restore' ); }
	$now = time(); $st = $arch[ $i ]['state']; $st['rv'] = $now; $st['resetMsg'] = 'Votre professeur a rétabli vos réponses.'; unset( $st['resetNote'] );
	update_user_meta( $uid, 'ls_prog_' . $lesson, wp_slash( wp_json_encode( $st ) ) );
	update_user_meta( $uid, 'ls_prog_time_' . $lesson, $now );
	update_user_meta( $uid, 'ls_prog_reset_' . $lesson, $now );
	ls_prog_back( $uid, $lesson, 'Earlier version restored.' );
} );
