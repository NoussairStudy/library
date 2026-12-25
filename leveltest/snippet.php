<?php
/**
 * LinguaSolo free level test (Code Snippets, run everywhere).
 *
 * Shortcode [ls_level_test] (page /test-de-niveau/) = placement test, 5 parts (A1, A2, B1, B2, C1), 8 questions
 * each; a part with at least 6 right opens the next one. Result = course level 1 to 5 (topics of course 45).
 * Saved in user meta ls_level (read by the lesson locks, Code Snippets 12) and ls_level_test (details).
 * Guests: localStorage "linguasolo:level", copied to the account the first time they are logged in.
 * Entry points: a box above "Add to cart" on product 67, at the top of course 45, and on the order received page.
 * Listening audio: base64 JSON in WP media, URL in option ls_lt_audio_url (default: media 334, level-test-audio-v1.txt). Not an official TCF/TEF/NCLC result.
 */
if ( ! defined( 'ABSPATH' ) ) { return; }

const LS_LT_COURSE  = 45;
const LS_LT_PRODUCT = 67;
const LS_LT_TOPICS  = array( 47, 86, 87, 88, 89 );

function ls_lt_page_url() {
	$p = get_page_by_path( 'test-de-niveau' );
	return $p ? get_permalink( $p ) : home_url( '/test-de-niveau/' );
}
function ls_lt_levels() {
	$out = array();
	foreach ( LS_LT_TOPICS as $i => $tid ) {
		$first = get_posts( array( 'post_type' => 'lesson', 'post_parent' => $tid, 'post_status' => 'publish', 'orderby' => 'menu_order', 'order' => 'ASC', 'numberposts' => 1, 'fields' => 'ids' ) );
		$out[] = array( 'n' => $i + 1, 'title' => get_the_title( $tid ), 'url' => $first ? get_permalink( $first[0] ) : '' );
	}
	return $out;
}
function ls_lt_user_level( $uid = 0 ) {
	$uid = $uid ? $uid : get_current_user_id();
	$l = (int) get_user_meta( $uid, 'ls_level', true );
	return ( $l >= 1 && $l <= 5 ) ? $l : 0;
}
function ls_lt_enrolled( $uid = 0 ) {
	$uid = $uid ? $uid : get_current_user_id();
	return $uid && function_exists( 'tutor_utils' ) && tutor_utils()->is_enrolled( LS_LT_COURSE, $uid );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'linguasolo/v1', '/level', array(
		'methods'             => 'POST',
		'permission_callback' => function () { return is_user_logged_in(); },
		'callback'            => function ( WP_REST_Request $r ) {
			$uid = get_current_user_id();
			$level = (int) $r->get_param( 'level' );
			if ( $level < 1 || $level > 5 ) { return new WP_Error( 'ls_bad', 'bad level', array( 'status' => 400 ) ); }
			// a result kept in the browser from before login never replaces a level already in the account
			if ( $r->get_param( 'sync' ) && ls_lt_user_level( $uid ) ) { return array( 'ok' => true, 'level' => ls_lt_user_level( $uid ), 'kept' => true ); }
			$d = array(
				'level'    => $level,
				'beginner' => (bool) $r->get_param( 'beginner' ),
				'scores'   => array_map( 'intval', array_slice( (array) $r->get_param( 'scores' ), 0, 5 ) ),
				'answers'  => array_map( 'sanitize_text_field', array_slice( (array) $r->get_param( 'answers' ), 0, 40 ) ),
				'minutes'  => (float) $r->get_param( 'minutes' ),
				'at'       => time(),
			);
			update_user_meta( $uid, 'ls_level', $level );
			update_user_meta( $uid, 'ls_level_test', wp_json_encode( $d ) );
			return array( 'ok' => true, 'level' => $level );
		},
	) );
} );

// Logged-in students: window.LS_LEVEL, and a guest result from this browser is copied to the account once.
add_action( 'wp_head', function () {
	if ( ! is_user_logged_in() ) { return; }
	$lvl = ls_lt_user_level();
	echo '<script>window.LS_LEVEL=' . ( $lvl ? $lvl : 'null' ) . ';';
	if ( ! $lvl ) {
		echo '(function(){try{var d=JSON.parse(localStorage.getItem("linguasolo:level")||"null");if(!d||!d.level)return;d.sync=1;'
			. 'fetch(' . wp_json_encode( rest_url( 'linguasolo/v1/level' ) ) . ',{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-WP-Nonce":' . wp_json_encode( wp_create_nonce( 'wp_rest' ) ) . '},body:JSON.stringify(d)}).then(function(r){if(r.ok)window.LS_LEVEL=d.level;});}catch(e){}})();';
	}
	echo '</script>' . "\n";
}, 5 );

function ls_lt_box_html() {
	$lvl = ls_lt_user_level();
	$levels = ls_lt_levels();
	$css = '.lslt-box{border:1px solid #d6e0f0;background:#eef3fa;border-radius:14px;padding:16px 18px;margin:0 0 18px;color:#1f2a48;font-family:Inter,sans-serif}.lslt-box strong{display:block;font-family:"Plus Jakarta Sans",sans-serif;font-size:1.05rem;margin-bottom:4px}.lslt-box p{margin:0 0 10px;color:#56617f;font-size:.95rem}.lslt-box a{display:inline-block;background:#d9545a;color:#fff!important;text-decoration:none;border-radius:999px;padding:9px 18px;font-weight:600}';
	if ( $lvl ) {
		$t = esc_html( $levels[ $lvl - 1 ]['title'] );
		$body = '<strong>Votre niveau : ' . $t . '</strong><p>Résultat de votre test de niveau. Vous commencez à la Leçon 1 de ce niveau.</p><a href="' . esc_url( ls_lt_page_url() ) . '">Refaire le test</a>';
	} else {
		$body = '<strong>Test de niveau gratuit</strong><p>Faites le test avant de commencer : il vous place directement au bon niveau du cours.</p><a href="' . esc_url( ls_lt_page_url() ) . '">Passer le test de niveau</a>';
	}
	return '<style>' . $css . '</style><div class="lslt-box">' . $body . '</div>';
}
add_action( 'woocommerce_before_add_to_cart_form', function () {
	if ( get_the_ID() === LS_LT_PRODUCT ) { echo ls_lt_box_html(); } // phpcs:ignore
} );
add_filter( 'the_content', function ( $c ) {
	static $done = false; // Tutor prints the course description outside the main loop, so show the box once
	if ( ! $done && is_singular( 'courses' ) && get_queried_object_id() === LS_LT_COURSE && ! doing_filter( 'get_the_excerpt' ) ) { $done = true; return ls_lt_box_html() . $c; }
	return $c;
}, 5 );
add_action( 'woocommerce_thankyou', function () {
	if ( ! ls_lt_user_level() ) { echo ls_lt_box_html(); } // phpcs:ignore
}, 5 );

// The shortcode prints only the container: the script goes in the footer, because page content filters
// (wptexturize) would turn "&&" inside an inline script into "&#038;&" and break it.
add_shortcode( 'ls_level_test', function () {
	$GLOBALS['ls_lt_on_page'] = true;
	return '<div id="ls-level-test" class="lslt"></div>';
} );
add_action( 'wp_footer', function () {
	if ( empty( $GLOBALS['ls_lt_on_page'] ) ) { return; }
	$cfg = array(
		'logged'     => is_user_logged_in(),
		'api'        => rest_url( 'linguasolo/v1/level' ),
		'nonce'      => is_user_logged_in() ? wp_create_nonce( 'wp_rest' ) : '',
		'level'      => ls_lt_user_level(),
		'lang'       => is_user_logged_in() ? (string) get_user_meta( get_current_user_id(), 'ls_lang', true ) : '',
		'enrolled'   => ls_lt_enrolled(),
		'productUrl' => get_permalink( LS_LT_PRODUCT ),
		'home'       => home_url( '/' ),
		// free trial lessons that are ready (from the lesson locks snippet 12, same data as the homepage cards)
		'trialLive'  => function_exists( 'ls_trial_live_levels' ) ? ls_trial_live_levels() : array( 1 ),
		'trialCourses' => (object) array_filter( array_map( function ( $lid ) { return $lid && get_post_status( (int) $lid ) === 'publish'; }, (array) get_option( 'ls_trial_courses', array() ) ) ),
		'levels'     => ls_lt_levels(),
		'audioUrl'   => (string) get_option( 'ls_lt_audio_url', 'https://linguasolo.com/wp-content/uploads/2026/12/level-test-audio-v1.txt' ),
	);
	echo '<style>' . LS_LT_CSS . '</style><script>window.LS_LT=' . wp_json_encode( $cfg ) . ';' . LS_LT_JS . '</script>' . "\n"; // phpcs:ignore
} );
