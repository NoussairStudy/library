<?php
/**
 * LinguaSolo lesson progress and statistics (Code Snippets, run everywhere).
 *
 * Saves each logged-in student's lesson state to their account (user meta ls_prog_<lesson>), so a lesson
 * started on a computer continues on a phone. Lessons send a few requests per lesson (every 90 s while
 * active and when a stage is finished), never one per answer. An admin page (Tools > LinguaSolo stats)
 * summarises the saved states: starts, completions, real active time, hardest questions, common answers.
 */
if ( ! defined( 'ABSPATH' ) ) { return; }

function ls_prog_lesson_id( $id ) { return preg_replace( '/[^a-z0-9\-]/', '', strtolower( (string) $id ) ); }

add_action( 'rest_api_init', function () {
	register_rest_route( 'linguasolo/v1', '/progress', array(
		array(
			'methods'             => 'GET',
			'permission_callback' => function () { return is_user_logged_in(); },
			'callback'            => function ( WP_REST_Request $r ) {
				$id = ls_prog_lesson_id( $r->get_param( 'lesson' ) );
				if ( ! $id ) { return new WP_Error( 'ls_bad', 'lesson missing', array( 'status' => 400 ) ); }
				$raw  = get_user_meta( get_current_user_id(), 'ls_prog_' . $id, true );
				$meta = get_option( 'ls_lesson_meta_' . $id );
				return array( 'state' => $raw ? json_decode( $raw ) : null, 'metaV' => is_array( $meta ) ? $meta['v'] : '' );
			},
		),
		array(
			'methods'             => 'POST',
			'permission_callback' => function () { return is_user_logged_in(); },
			'callback'            => function ( WP_REST_Request $r ) {
				$id = ls_prog_lesson_id( $r->get_param( 'lesson' ) );
				$state = $r->get_param( 'state' );
				if ( ! $id || ! is_array( $state ) ) { return new WP_Error( 'ls_bad', 'bad request', array( 'status' => 400 ) ); }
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
	echo '<script>window.LS_PROG_API=' . wp_json_encode( $api ) . ';</script>' . "\n";
}, 6 );

/* ---------- admin statistics page ---------- */
add_action( 'admin_menu', function () {
	add_management_page( 'LinguaSolo stats', 'LinguaSolo stats', 'manage_options', 'ls-stats', 'ls_stats_page' );
} );

function ls_stats_page() {
	if ( ! current_user_can( 'manage_options' ) ) { return; }
	global $wpdb;
	$rows = $wpdb->get_results( "SELECT user_id, meta_key, meta_value FROM {$wpdb->usermeta} WHERE meta_key LIKE 'ls\\_prog\\_%' AND meta_key NOT LIKE 'ls\\_prog\\_time\\_%'" );
	$admins = get_users( array( 'role' => 'administrator', 'fields' => 'ID' ) );
	$by = array();
	foreach ( $rows as $row ) {
		if ( in_array( (string) $row->user_id, array_map( 'strval', $admins ), true ) && empty( $_GET['admins'] ) ) { continue; }
		$lesson = substr( $row->meta_key, 8 );
		$st = json_decode( $row->meta_value, true );
		if ( ! is_array( $st ) ) { continue; }
		$by[ $lesson ][] = $st;
	}
	ksort( $by );
	echo '<div class="wrap"><h1>LinguaSolo statistics</h1>';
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
