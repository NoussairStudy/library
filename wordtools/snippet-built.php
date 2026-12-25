/**
 * LinguaSolo word tools: "Traduire" button on every page (right side), word list saved per student,
 * course dictionary, optional live translation (Google or DeepL) with a hard monthly limit.
 * Settings (wp option "ls_wt_settings"): provider = none|google|deepl, key, monthly_chars (default 400000), daily_per_user (default 150).
 */
if ( ! defined( 'ABSPATH' ) ) { return; }

if ( ! function_exists( 'ls_wt_langs' ) ) {
function ls_wt_langs() {
	return array( 'en' => 'English', 'ar' => 'العربية (Arabic)', 'es' => 'Español', 'fa' => 'فارسی (Persian)', 'ru' => 'Русский', 'pt' => 'Português', 'zh' => '中文 (Chinese)' );
}
function ls_wt_settings() {
	return wp_parse_args( (array) get_option( 'ls_wt_settings', array() ), array( 'provider' => 'none', 'key' => '', 'monthly_chars' => 400000, 'daily_per_user' => 150 ) );
}
function ls_wt_live_on() { $s = ls_wt_settings(); return in_array( $s['provider'], array( 'google', 'deepl' ), true ) && $s['key'] !== ''; }
function ls_wt_unmangle( $v ) { if ( is_array( $v ) ) { return array_map( 'ls_wt_unmangle', $v ); } if ( ! is_string( $v ) || false === strpos( $v, 'u' ) ) { return $v; } return preg_replace_callback( '/(?<![\\\\])u([0-9a-fA-F]{4})/', function ( $m ) { $c = hexdec( $m[1] ); return $c >= 0x80 ? mb_chr( $c, 'UTF-8' ) : $m[0]; }, $v ); }
function ls_wt_words( $uid ) { $w = get_user_meta( $uid, 'ls_words', true ); $w = is_string( $w ) ? json_decode( $w, true ) : $w; return is_array( $w ) ? array_values( ls_wt_unmangle( $w ) ) : array(); }
function ls_wt_save_words( $uid, $w ) { update_user_meta( $uid, 'ls_words', wp_slash( wp_json_encode( array_slice( array_values( $w ), 0, 3000 ), JSON_UNESCAPED_UNICODE ) ) ); }
function ls_wt_clean_word( $w ) {
	$w = (array) $w; $o = array();
	foreach ( array( 'fr' => 120, 'type' => 40, 'en' => 200, 'nat' => 200, 'lang' => 8, 'ex' => 200, 'src' => 80 ) as $k => $max ) {
		$o[ $k ] = isset( $w[ $k ] ) ? mb_substr( sanitize_text_field( (string) $w[ $k ] ), 0, $max ) : '';
	}
	$o['t'] = isset( $w['t'] ) ? (int) $w['t'] : time() * 1000; $o['k'] = isset( $w['k'] ) ? max( 0, min( 5, (int) $w['k'] ) ) : 0;
	foreach ( array( 'b', 'due', 'ok', 'ko' ) as $k ) { if ( isset( $w[ $k ] ) ) { $o[ $k ] = max( 0, (int) $w[ $k ] ); } }
	return $o;
}
function ls_wt_key( $s ) { return mb_strtolower( trim( str_replace( '’', "'", $s ) ) ); }
}

add_action( 'rest_api_init', function () {
	$ns = 'linguasolo/v1';
	$logged = function () { return is_user_logged_in(); };

	register_rest_route( $ns, '/dict', array( 'methods' => 'GET', 'permission_callback' => '__return_true', 'callback' => function () {
		$r = new WP_REST_Response( array( 'v' => get_option( 'ls_wt_dict_v', '1' ), 'entries' => json_decode( (string) get_option( 'ls_wt_dict', '[]' ), true ) ) );
		$r->header( 'Cache-Control', 'public, max-age=3600' ); return $r;
	} ) );
	register_rest_route( $ns, '/dict', array( 'methods' => 'POST', 'permission_callback' => function () { return current_user_can( 'manage_options' ); }, 'callback' => function ( $req ) {
		$e = $req->get_param( 'entries' ); if ( ! is_array( $e ) ) { return new WP_Error( 'bad', 'entries must be a list', array( 'status' => 400 ) ); }
		update_option( 'ls_wt_dict', wp_json_encode( $e ), false ); update_option( 'ls_wt_dict_v', (string) time(), false );
		return array( 'ok' => true, 'count' => count( $e ) );
	} ) );
	register_rest_route( $ns, '/conj', array( 'methods' => 'POST', 'permission_callback' => function () { return current_user_can( 'manage_options' ); }, 'callback' => function ( $req ) {
		$raw = $req->get_body(); $d = json_decode( $raw, true );
		if ( ! is_array( $d ) || count( $d ) < 10 ) { return new WP_Error( 'bad', 'body must be the verb list', array( 'status' => 400 ) ); }
		update_option( 'ls_wt_conj', wp_json_encode( $d, JSON_UNESCAPED_UNICODE ), false ); update_option( 'ls_wt_conj_v', (string) time(), false );
		return array( 'ok' => true, 'count' => count( $d ) );
	} ) );
	register_rest_route( $ns, '/settings', array( 'methods' => 'POST', 'permission_callback' => function () { return current_user_can( 'manage_options' ); }, 'callback' => function ( $req ) {
		$s = ls_wt_settings();
		if ( null !== $req->get_param( 'audio_url' ) ) { update_option( 'ls_wt_audio_url', esc_url_raw( $req->get_param( 'audio_url' ) ), false ); }
		foreach ( array( 'provider', 'key' ) as $k ) { if ( null !== $req->get_param( $k ) ) { $s[ $k ] = sanitize_text_field( $req->get_param( $k ) ); } }
		foreach ( array( 'monthly_chars', 'daily_per_user' ) as $k ) { if ( null !== $req->get_param( $k ) ) { $s[ $k ] = max( 0, (int) $req->get_param( $k ) ); } }
		update_option( 'ls_wt_settings', $s, false );
		return array( 'ok' => true, 'provider' => $s['provider'], 'has_key' => $s['key'] !== '', 'used' => (int) get_option( 'ls_wt_used_' . gmdate( 'Ym' ), 0 ) );
	} ) );

	register_rest_route( $ns, '/words', array( 'methods' => 'GET', 'permission_callback' => $logged, 'callback' => function () {
		$uid = get_current_user_id(); return array( 'lang' => get_user_meta( $uid, 'ls_lang', true ) ?: 'en', 'words' => ls_wt_words( $uid ) );
	} ) );
	register_rest_route( $ns, '/words', array( 'methods' => 'POST', 'permission_callback' => $logged, 'callback' => function ( $req ) {
		$uid = get_current_user_id(); $w = ls_wt_words( $uid ); $a = $req->get_param( 'action' );
		$index = function ( $fr ) use ( &$w ) { foreach ( $w as $i => $x ) { if ( ls_wt_key( $x['fr'] ) === ls_wt_key( $fr ) ) { return $i; } } return -1; };
		if ( 'add' === $a || 'merge' === $a ) {
			$list = 'add' === $a ? array( $req->get_param( 'word' ) ) : (array) $req->get_param( 'words' );
			foreach ( array_reverse( $list ) as $x ) { $x = ls_wt_clean_word( $x ); if ( $x['fr'] !== '' && $index( $x['fr'] ) < 0 ) { array_unshift( $w, $x ); } }
		} elseif ( 'remove' === $a ) {
			$i = $index( (string) $req->get_param( 'fr' ) ); if ( $i >= 0 ) { array_splice( $w, $i, 1 ); }
		} elseif ( 'srs' === $a ) {
			$i = $index( (string) $req->get_param( 'fr' ) );
			if ( $i >= 0 ) { foreach ( array( 'b', 'due', 'ok', 'ko' ) as $k ) { $w[ $i ][ $k ] = max( 0, (int) $req->get_param( $k ) ); } $w[ $i ]['b'] = min( 5, $w[ $i ]['b'] ); $w[ $i ]['k'] = $w[ $i ]['b']; }
		} elseif ( 'mark' === $a ) {
			$i = $index( (string) $req->get_param( 'fr' ) ); if ( $i >= 0 ) { $w[ $i ]['k'] = $req->get_param( 'known' ) ? min( 5, (int) $w[ $i ]['k'] + 1 ) : 0; }
		} else { return new WP_Error( 'bad', 'unknown action', array( 'status' => 400 ) ); }
		ls_wt_save_words( $uid, $w ); return array( 'words' => $w );
	} ) );
	register_rest_route( $ns, '/prefs', array( 'methods' => 'POST', 'permission_callback' => $logged, 'callback' => function ( $req ) {
		if ( $req->get_param( 'tour' ) ) {
			$k = (string) $req->get_param( 'tour' ); $k = ( '1' === $k ) ? 'lesson' : sanitize_key( $k );
			if ( ! in_array( $k, array( 'lesson', 'tr', 'train' ), true ) ) { return new WP_Error( 'bad', 'bad tour', array( 'status' => 400 ) ); }
			$have = ls_wt_tours( get_current_user_id() ); if ( ! in_array( $k, $have, true ) ) { $have[] = $k; }
			update_user_meta( get_current_user_id(), 'ls_wt_tour', implode( ',', $have ) ); return array( 'tour' => $have );
		}
		$l = (string) $req->get_param( 'lang' ); if ( ! isset( ls_wt_langs()[ $l ] ) ) { return new WP_Error( 'bad', 'unknown language', array( 'status' => 400 ) ); }
		update_user_meta( get_current_user_id(), 'ls_lang', $l ); return array( 'lang' => $l );
	} ) );

	register_rest_route( $ns, '/lookup', array( 'methods' => 'GET', 'permission_callback' => $logged, 'callback' => function ( $req ) {
		$s = ls_wt_settings();
		if ( ! ls_wt_live_on() ) { return new WP_Error( 'off', 'La traduction automatique n\'est pas encore activée.', array( 'status' => 503 ) ); }
		$q = mb_substr( trim( sanitize_text_field( (string) $req->get_param( 'q' ) ) ), 0, 80 );
		$from = preg_replace( '/[^a-z]/', '', (string) $req->get_param( 'from' ) ); $to = preg_replace( '/[^a-z]/', '', (string) $req->get_param( 'to' ) );
		if ( $q === '' || ! $to ) { return new WP_Error( 'bad', 'q and to are required', array( 'status' => 400 ) ); }
		if ( $from === $to ) { return array( 'text' => $q ); }
		$ck = 'ls_tr_' . md5( $s['provider'] . '|' . $from . '|' . $to . '|' . mb_strtolower( $q ) );
		$hit = get_transient( $ck ); if ( false !== $hit ) { return array( 'text' => $hit, 'cached' => true ); }
		$uid = get_current_user_id(); $dk = 'ls_wt_day_' . gmdate( 'Ymd' ); $day = (int) get_user_meta( $uid, $dk, true );
		if ( $day >= (int) $s['daily_per_user'] ) { return new WP_Error( 'limit', 'Limite du jour atteinte. Réessayez demain.', array( 'status' => 429 ) ); }
		$mk = 'ls_wt_used_' . gmdate( 'Ym' ); $used = (int) get_option( $mk, 0 ); $len = mb_strlen( $q );
		if ( $used + $len > (int) $s['monthly_chars'] ) { return new WP_Error( 'limit', 'La traduction automatique est en pause jusqu\'au mois prochain.', array( 'status' => 429 ) ); }
		if ( 'google' === $s['provider'] ) {
			$body = array( 'q' => $q, 'target' => $to, 'format' => 'text' ); if ( $from && 'auto' !== $from ) { $body['source'] = $from; }
			$r = wp_remote_post( 'https://translation.googleapis.com/language/translate/v2', array( 'timeout' => 8, 'headers' => array( 'X-goog-api-key' => $s['key'] ), 'body' => $body ) );
			$j = is_wp_error( $r ) ? null : json_decode( wp_remote_retrieve_body( $r ), true );
			$text = isset( $j['data']['translations'][0]['translatedText'] ) ? $j['data']['translations'][0]['translatedText'] : null;
		} else {
			$host = substr( $s['key'], -3 ) === ':fx' ? 'https://api-free.deepl.com' : 'https://api.deepl.com';
			$map = array( 'en' => 'EN-US', 'pt' => 'PT-BR', 'zh' => 'ZH' ); $tl = isset( $map[ $to ] ) ? $map[ $to ] : strtoupper( $to );
			$body = array( 'text' => array( $q ), 'target_lang' => $tl ); if ( $from && 'auto' !== $from ) { $body['source_lang'] = strtoupper( $from ); }
			$r = wp_remote_post( $host . '/v2/translate', array( 'timeout' => 8, 'headers' => array( 'Authorization' => 'DeepL-Auth-Key ' . $s['key'], 'Content-Type' => 'application/json' ), 'body' => wp_json_encode( $body ) ) );
			$j = is_wp_error( $r ) ? null : json_decode( wp_remote_retrieve_body( $r ), true );
			$text = isset( $j['translations'][0]['text'] ) ? $j['translations'][0]['text'] : null;
		}
		if ( null === $text ) { return new WP_Error( 'upstream', 'La traduction automatique ne répond pas. Réessayez plus tard.', array( 'status' => 502 ) ); }
		$text = html_entity_decode( $text, ENT_QUOTES, 'UTF-8' );
		update_option( $mk, $used + $len, false ); update_user_meta( $uid, $dk, $day + 1 );
		set_transient( $ck, $text, 30 * DAY_IN_SECONDS );
		return array( 'text' => $text );
	} ) );
} );

/* Admin page: Settings > LinguaSolo translation. The key is typed here, never in chat. */
add_action( 'admin_menu', function () {
	add_options_page( 'LinguaSolo translation', 'LinguaSolo translation', 'manage_options', 'ls-wt-translation', 'ls_wt_admin_page' );
} );
add_action( 'admin_post_ls_wt_save', function () {
	if ( ! current_user_can( 'manage_options' ) ) { wp_die( 'No permission' ); }
	check_admin_referer( 'ls_wt_save' );
	$s = ls_wt_settings();
	$p = isset( $_POST['provider'] ) ? sanitize_key( wp_unslash( $_POST['provider'] ) ) : 'none';
	$s['provider'] = in_array( $p, array( 'google', 'deepl', 'none' ), true ) ? $p : 'none';
	$k = isset( $_POST['key'] ) ? trim( sanitize_text_field( wp_unslash( $_POST['key'] ) ) ) : '';
	if ( $k !== '' ) { $s['key'] = $k; }
	if ( ! empty( $_POST['clear_key'] ) ) { $s['key'] = ''; }
	$s['monthly_chars'] = max( 0, min( 490000, (int) ( $_POST['monthly_chars'] ?? 400000 ) ) );
	$s['daily_per_user'] = max( 0, (int) ( $_POST['daily_per_user'] ?? 150 ) );
	update_option( 'ls_wt_settings', $s, false );
	$msg = 'saved';
	if ( ! empty( $_POST['test'] ) && ls_wt_live_on() && 'google' === $s['provider'] ) {
		$r = wp_remote_post( 'https://translation.googleapis.com/language/translate/v2', array( 'timeout' => 8, 'headers' => array( 'X-goog-api-key' => $s['key'] ), 'body' => array( 'q' => 'ingénieur', 'source' => 'fr', 'target' => 'en', 'format' => 'text' ) ) );
		$j = is_wp_error( $r ) ? null : json_decode( wp_remote_retrieve_body( $r ), true );
		if ( isset( $j['data']['translations'][0]['translatedText'] ) ) { $msg = 'test_ok'; update_option( 'ls_wt_test', $j['data']['translations'][0]['translatedText'], false ); }
		else { $msg = 'test_fail'; update_option( 'ls_wt_test', is_wp_error( $r ) ? $r->get_error_message() : (string) ( $j['error']['message'] ?? wp_remote_retrieve_response_code( $r ) ), false ); }
	}
	wp_safe_redirect( admin_url( 'options-general.php?page=ls-wt-translation&m=' . $msg ) ); exit;
} );
function ls_wt_admin_page() {
	$s = ls_wt_settings(); $used = (int) get_option( 'ls_wt_used_' . gmdate( 'Ym' ), 0 ); $m = isset( $_GET['m'] ) ? sanitize_key( $_GET['m'] ) : '';
	echo '<div class="wrap"><h1>LinguaSolo translation</h1>';
	if ( 'saved' === $m ) { echo '<div class="notice notice-success"><p>Saved.</p></div>'; }
	if ( 'test_ok' === $m ) { echo '<div class="notice notice-success"><p>Saved. Test worked: "ingénieur" = "' . esc_html( get_option( 'ls_wt_test' ) ) . '". Live translation is on.</p></div>'; }
	if ( 'test_fail' === $m ) { echo '<div class="notice notice-error"><p>Saved, but the test failed: ' . esc_html( get_option( 'ls_wt_test' ) ) . '</p></div>'; }
	echo '<p>Live translation is used only when a word is not in the course dictionary and the student presses "Traduction automatique". Only the word or phrase is sent to the provider, never the student\'s name or email. Results are kept for 30 days, so the same word is never paid for twice.</p>';
	echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="ls_wt_save">';
	wp_nonce_field( 'ls_wt_save' );
	echo '<table class="form-table"><tr><th>Provider</th><td><select name="provider">';
	foreach ( array( 'none' => 'Off', 'google' => 'Google Cloud Translation', 'deepl' => 'DeepL' ) as $v => $l ) { echo '<option value="' . esc_attr( $v ) . '"' . selected( $s['provider'], $v, false ) . '>' . esc_html( $l ) . '</option>'; }
	echo '</select></td></tr>';
	$has = $s['key'] !== '';
	echo '<tr><th>API key</th><td><input type="password" name="key" autocomplete="off" class="regular-text" placeholder="' . ( $has ? 'Saved (ends in ' . esc_attr( substr( $s['key'], -4 ) ) . '). Leave empty to keep it.' : 'Paste the key here' ) . '">';
	if ( $has ) { echo '<br><label><input type="checkbox" name="clear_key" value="1"> Delete the saved key</label>'; }
	echo '</td></tr>';
	echo '<tr><th>Monthly limit (characters)</th><td><input type="number" name="monthly_chars" min="0" max="490000" value="' . (int) $s['monthly_chars'] . '"> <p class="description">Google gives 500,000 free characters a month. Keep this below that and you pay nothing. When the limit is reached, live translation pauses until the 1st of next month; the course dictionary keeps working.</p></td></tr>';
	echo '<tr><th>Per student per day (lookups)</th><td><input type="number" name="daily_per_user" min="0" value="' . (int) $s['daily_per_user'] . '"></td></tr>';
	echo '<tr><th>Used this month</th><td>' . number_format( $used ) . ' characters of ' . number_format( (int) $s['monthly_chars'] ) . '</td></tr></table>';
	echo '<p><button class="button button-primary" name="test" value="1">Save and test</button> <button class="button">Save</button></p></form></div>';
}

function ls_wt_tours( $uid ) { // which guided tours the student has finished ('1' = old value for the lesson tour)
	$v = (string) get_user_meta( $uid, 'ls_wt_tour', true ); if ( '' === $v ) { return array(); }
	return array_values( array_unique( array_map( function ( $x ) { return '1' === $x ? 'lesson' : $x; }, array_filter( explode( ',', $v ) ) ) ) );
}
/* ---------- Language the student knows, asked when the account is created ---------- */
function ls_wt_lang_select_html( $cur ) {
	$h = '<select name="ls_lang" id="ls_lang" required class="tutor-form-control" style="width:100%"><option value="">— Choisir / Choose —</option>';
	foreach ( ls_wt_langs() as $k => $v ) { $h .= '<option value="' . esc_attr( $k ) . '"' . selected( $cur, $k, false ) . '>' . esc_html( $v ) . '</option>'; }
	return $h . '</select>';
}
// WordPress and Tutor LMS registration forms (Tutor prints do_action('register_form') and applies 'registration_errors').
add_action( 'register_form', function () {
	$cur = isset( $_POST['ls_lang'] ) ? sanitize_key( wp_unslash( $_POST['ls_lang'] ) ) : '';
	echo '<div class="tutor-form-row"><div class="tutor-form-col-12"><div class="tutor-form-group"><input type="hidden" name="ls_lang_form" value="1"><label for="ls_lang">Langue que vous connaissez le mieux / Language you know best *</label>'
		. ls_wt_lang_select_html( $cur )
		. '<p style="font-size:13px;color:#666;margin:4px 0 12px">Les traductions et l\'aide du cours seront dans cette langue. Vous pourrez la changer plus tard. (Translations and help in the course will use this language. You can change it later.)</p></div></div></div>';
} );
add_filter( 'registration_errors', function ( $errors ) {
	if ( ! empty( $_POST['ls_lang_form'] ) ) {
		$l = isset( $_POST['ls_lang'] ) ? sanitize_key( wp_unslash( $_POST['ls_lang'] ) ) : '';
		if ( ! isset( ls_wt_langs()[ $l ] ) && is_wp_error( $errors ) ) { $errors->add( 'ls_lang', 'Choisissez votre langue. (Please choose your language.)' ); }
	}
	return $errors;
}, 10, 1 );
add_action( 'user_register', function ( $uid ) {
	$l = isset( $_POST['ls_lang'] ) ? sanitize_key( wp_unslash( $_POST['ls_lang'] ) ) : '';
	if ( isset( ls_wt_langs()[ $l ] ) ) { update_user_meta( $uid, 'ls_lang', $l ); }
} );
// WooCommerce block checkout (accounts are created there): required field in the contact step.
add_action( 'woocommerce_init', function () {
	if ( ! function_exists( 'woocommerce_register_additional_checkout_field' ) ) { return; }
	$opts = array(); foreach ( ls_wt_langs() as $k => $v ) { $opts[] = array( 'value' => $k, 'label' => $v ); }
	woocommerce_register_additional_checkout_field( array( 'id' => 'linguasolo/lang', 'label' => 'Language you know best / Langue que vous connaissez le mieux', 'location' => 'contact', 'type' => 'select', 'required' => true, 'options' => $opts ) );
} );
add_filter( 'woocommerce_get_default_value_for_linguasolo/lang', function ( $v ) { $u = get_current_user_id(); $l = $u ? (string) get_user_meta( $u, 'ls_lang', true ) : ''; return $l !== '' ? $l : $v; } );
add_action( 'woocommerce_set_additional_field_value', function ( $key, $value, $group, $obj ) {
	if ( 'linguasolo/lang' !== $key || ! isset( ls_wt_langs()[ $value ] ) ) { return; }
	if ( $obj instanceof WC_Customer && $obj->get_id() ) { update_user_meta( $obj->get_id(), 'ls_lang', $value ); }
	if ( $obj instanceof WC_Order && $obj->get_customer_id() ) { update_user_meta( $obj->get_customer_id(), 'ls_lang', $value ); }
}, 10, 4 );
add_action( 'woocommerce_store_api_checkout_order_processed', function ( $order ) {
	$u = $order->get_customer_id(); if ( ! $u ) { return; }
	$v = (string) $order->get_meta( '_wc_other/linguasolo/lang' );
	if ( isset( ls_wt_langs()[ $v ] ) ) { update_user_meta( $u, 'ls_lang', $v ); }
} );

add_action( 'init', function () {
	if ( empty( $_GET['ls_conj'] ) || is_admin() ) { return; }
	$raw = (string) get_option( 'ls_wt_conj', '' );
	header( 'Content-Type: application/json; charset=utf-8' );
	header( 'Cache-Control: public, max-age=604800' );
	header_remove( 'Pragma' ); header_remove( 'Expires' );
	echo $raw !== '' ? $raw : '[]';
	exit;
}, 1 );

add_action( 'wp_footer', function () {
	if ( is_admin() ) { return; }
	// Only inside the course: Tutor LMS lesson pages (Noussair, 2026-12-23).
	$lesson_type = ( function_exists( 'tutor' ) && ! empty( tutor()->lesson_post_type ) ) ? tutor()->lesson_post_type : 'lesson';
	if ( ! is_singular( $lesson_type ) ) { return; }
	$uid = get_current_user_id();
	$cfg = array(
		'api'    => esc_url_raw( rest_url( 'linguasolo/v1' ) ),
		'nonce'  => $uid ? wp_create_nonce( 'wp_rest' ) : '',
		'logged' => (bool) $uid,
		'lang'   => $uid ? ( get_user_meta( $uid, 'ls_lang', true ) ?: 'en' ) : 'en',
		'langSet' => $uid ? ( '' !== (string) get_user_meta( $uid, 'ls_lang', true ) ) : false,
		'tourDone' => $uid ? in_array( 'lesson', ls_wt_tours( $uid ), true ) : false,
		'tours'    => $uid ? ls_wt_tours( $uid ) : array(),
		'langs'  => ls_wt_langs(),
		'live'   => ls_wt_live_on(),
		'dictV'  => (string) get_option( 'ls_wt_dict_v', '1' ),
		'audioUrl' => (string) get_option( 'ls_wt_audio_url', '' ),
		'conjUrl' => add_query_arg( array( 'ls_conj' => get_option( 'ls_wt_conj_v', '1' ) ), home_url( '/' ) ),
	);
	echo "\n<script id=\"ls-wt-cfg\">window.LS_WT=" . wp_json_encode( $cfg ) . ";</script>\n";
	echo "<script id=\"ls-wt\">\n";
	echo <<<'LSJS'
/* LinguaSolo word tools: floating "Traduire" button + panel (search, my words, review),
   and press-and-hold / double-click translation inside lesson iframes.
   Config comes from window.LS_WT = {api, nonce, logged, lang, langs, live}. */
(function(){
"use strict";
var C = window.LS_WT || {}; if (window.__lsWT) return; window.__lsWT = 1;
var API = (C.api || "/wp-json/linguasolo/v1").replace(/\/$/, "");
var LANG = C.lang || "en";
var LANG_SET = !!C.langSet;
try { if (!C.logged){ var _l = localStorage.getItem("linguasolo:lang"); if (_l && (C.langs||{})[_l]){ LANG = _l; LANG_SET = true; } } } catch(e){}
var LANGS = C.langs || {en:"English"};
var LOCAL_KEY = "linguasolo:words";
var words = [], dict = null, dictIdx = null, dictP = null, trCache = {};

function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function norm(s){ return String(s||"").toLowerCase().replace(/[’`]/g,"'").replace(/\u0153/g,"oe").trim(); }
function plain(s){ return norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
function req(method, path, body){
  var h = {"Content-Type":"application/json"}; if (C.nonce) h["X-WP-Nonce"] = C.nonce;
  return fetch(API + path, {method:method, headers:h, credentials:"same-origin", body: body ? JSON.stringify(body) : undefined})
    .then(function(r){ return r.json().then(function(j){ if(!r.ok) throw j; return j; }); });
}

/* ---------- dictionary ---------- */
function loadDict(){
  if (dictP) return dictP;
  dictP = fetch(API + "/dict?v=" + encodeURIComponent(C.dictV || "1"), {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(d){
    dict = d.entries || []; dictIdx = {};
    dict.forEach(function(e, i){ var k = norm(e[0]); (dictIdx[k] = dictIdx[k] || []).push(i); var p = plain(e[0]); if (p!==k) (dictIdx[p] = dictIdx[p] || []).push(i); });
    return dict;
  }).catch(function(){ dict = []; dictIdx = {}; return dict; });
  return dictP;
}
function entry(i){ var e = dict[i]; return {fr:e[0], lemma:e[1], type:e[2], en:e[3], tr:(e[4]||{})}; }
function findFr(w){
  var k = norm(w), out = (dictIdx[k] || dictIdx[plain(w)] || []);
  return out.map(entry);
}
function searchDict(q){
  var k = norm(q), p = plain(q); if (!k) return [];
  var exact = [], start = [], part = [];
  dict.forEach(function(e, i){
    var fr = plain(e[0]), en = plain(e[3]).replace(/\([^)]*\)/g," "), nat = e[4] && LANG !== "en" && e[4][LANG] ? plain(e[4][LANG]).replace(/\([^)]*\)/g," ") : "";
    if (nat){ en = en + " ; " + nat; }
    var enWords = en.split(/[^\p{L}\p{N}'-]+/u);
    if (fr === p || enWords.indexOf(p) >= 0 || en.split(/\s*[\/;,]\s*/).indexOf(p) >= 0) exact.push(i);
    else if (fr.indexOf(p) === 0 || ((p.length > 2 || /[^\x00-\x7f]/.test(p)) && en.indexOf(p) >= 0)) start.push(i);
    else if (p.length > 3 && fr.indexOf(p) > 0) part.push(i);
  });
  return exact.concat(start, part).slice(0, 12).map(entry);
}
function live(q, from, to){
  var key = from + ">" + to + ":" + norm(q);
  if (trCache[key]) return trCache[key];
  return trCache[key] = req("GET", "/lookup?q=" + encodeURIComponent(q) + "&from=" + from + "&to=" + to).then(function(j){ return j.text || ""; });
}
function nativeOf(e){ return (LANG !== "en" && e.tr && e.tr[LANG]) || ""; }

/* ---------- word list ---------- */
function localGet(){ try { return JSON.parse(localStorage.getItem(LOCAL_KEY)) || []; } catch(e){ return []; } }
function localSet(){ try { localStorage.setItem(LOCAL_KEY, JSON.stringify(words)); } catch(e){} }
function loadWords(){
  if (!C.logged){ words = localGet(); return Promise.resolve(words); }
  return req("GET", "/words").then(function(j){
    words = j.words || [];
    var loc = localGet(); // move words saved before login
    if (loc.length){ var todo = loc.filter(function(w){ return !has(w.fr); });
      try { localStorage.removeItem(LOCAL_KEY); } catch(e){}
      if (todo.length) return req("POST", "/words", {action:"merge", words:todo}).then(function(j2){ words = j2.words || words; return words; });
    }
    return words;
  }).catch(function(){ words = localGet(); return words; });
}
function has(fr){ fr = norm(fr); return words.some(function(w){ return norm(w.fr) === fr; }); }
function addWord(w){
  if (!w || !w.fr || has(w.fr)) return Promise.resolve(false);
  w = {fr:w.fr, type:w.type||"", en:w.en||"", nat:w.nat||"", lang:LANG, ex:w.ex||"", src:w.src||lessonName(), t:Date.now(), k:0};
  words.unshift(w); refreshCount();
  if (!C.logged){ localSet(); return Promise.resolve(true); }
  return req("POST", "/words", {action:"add", word:w}).then(function(j){ words = j.words || words; refreshCount(); return true; })
    .catch(function(){ toast("Pas enregistré. Vérifiez votre connexion."); return false; });
}
function removeWord(fr){
  words = words.filter(function(w){ return norm(w.fr) !== norm(fr); }); refreshCount();
  if (!C.logged){ localSet(); return Promise.resolve(); }
  return req("POST", "/words", {action:"remove", fr:fr}).then(function(j){ words = j.words || words; refreshCount(); });
}
function markWord(fr, known){
  words.forEach(function(w){ if (norm(w.fr) === norm(fr)) w.k = known ? Math.min(5, (w.k||0)+1) : 0; });
  if (!C.logged){ localSet(); return; }
  req("POST", "/words", {action:"mark", fr:fr, known:!!known}).catch(function(){});
}
function lessonName(){
  try { var f = document.querySelector("#ls-lesson iframe"); var t = f && f.contentDocument && f.contentDocument.title; if (t) return t.split(" · ")[0].slice(0, 80); } catch(e){}
  var h = document.querySelector("h1"); return h ? h.textContent.trim().slice(0, 80) : "";
}
window.LinguaSolo = window.LinguaSolo || {};
window.LinguaSolo.addWord = addWord;
window.LinguaSolo.review = function(onlyLesson){ revOnlyLesson = onlyLesson !== false; learn.set = null; learn.act = null; open("rev"); }; window.LinguaSolo.hasWord = has;

/* ---------- styles ---------- */
var CSS = ""
+ ".lswt-dock{position:fixed;right:22px;top:50%;transform:translateY(-50%);z-index:99990;display:flex;flex-direction:column;gap:10px}"
+ ".lswt-btn{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;background:#0c2048;color:#fff;border:0;border-radius:16px;padding:12px 12px 10px;font:600 13px/1.1 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;cursor:pointer;box-shadow:0 6px 22px rgba(12,32,72,.28)}"
+ ".lswt-btn:hover{background:#16306a}.lswt-btn svg{width:28px;height:28px}.lswt-btn .n{background:#e63946;border-radius:9px;padding:1px 6px;font-size:11px;margin-top:2px}"
+ ".lswt-panel{position:fixed;right:22px;top:50%;transform:translateY(-50%);width:360px;max-width:calc(100vw - 24px);height:min(620px,calc(100vh - 40px));z-index:99991;background:#fff;border:1px solid #dfe4ee;border-radius:16px;box-shadow:0 16px 48px rgba(12,32,72,.25);display:none;flex-direction:column;overflow:hidden;font:15px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2433}"
+ ".lswt-panel.open{display:flex}.lswt-hd{background:#0c2048;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:8px}.lswt-hd b{flex:1;font-size:16px}.lswt-x{background:none;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:0 4px}"
+ ".lswt-tabs{display:flex;border-bottom:1px solid #e6eaf2}.lswt-tabs button{flex:1;background:none;border:0;padding:10px 4px;font:600 14px/1 inherit;font-family:inherit;color:#5a6478;cursor:pointer;border-bottom:3px solid transparent}.lswt-tabs button.on{color:#0c2048;border-bottom-color:#e63946}"
+ ".lswt-body{flex:1;overflow:auto;padding:14px}.lswt-ft{border-top:1px solid #e6eaf2;padding:8px 14px;font-size:13px;color:#5a6478;display:flex;align-items:center;gap:6px}.lswt-ft select{font:inherit;border:1px solid #cfd6e4;border-radius:8px;padding:3px 6px}"
+ ".lswt-dir{display:flex;gap:6px;margin-bottom:8px}.lswt-dir button{flex:1;border:1px solid #cfd6e4;background:#f5f7fb;border-radius:10px;padding:7px 4px;font:600 13px/1.2 inherit;font-family:inherit;cursor:pointer;color:#1d2433}.lswt-dir button.on{background:#0c2048;border-color:#0c2048;color:#fff}"
+ ".lswt-in{width:100%;box-sizing:border-box;border:2px solid #cfd6e4;border-radius:12px;padding:10px 12px;font:16px/1.3 inherit;font-family:inherit}.lswt-in:focus{outline:0;border-color:#0c2048}"
+ ".lswt-r{border:1px solid #e6eaf2;border-radius:12px;padding:10px 12px;margin-top:8px;display:flex;gap:8px;align-items:flex-start}.lswt-r .w{flex:1;min-width:0}.lswt-fr{font-weight:700;color:#0c2048;font-size:17px}.lswt-ty{font-size:12px;color:#7a8396;margin-left:6px;font-weight:400}.lswt-en{color:#3b4456}.lswt-nat{color:#1d2433;font-weight:600}"
+ ".lswt-add{flex:none;border:0;background:#e63946;color:#fff;border-radius:9px;padding:6px 10px;font:700 13px/1 inherit;font-family:inherit;cursor:pointer}.lswt-add[disabled]{background:#c9d0dd;cursor:default}.lswt-del{flex:none;border:0;background:none;color:#9aa3b5;font-size:20px;cursor:pointer;line-height:1}"
+ ".lswt-s{font-size:13px;color:#7a8396;margin:10px 2px 0}.lswt-h{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#7a8396;margin:14px 2px 2px}"
+ ".lswt-card{border:2px solid #dfe4ee;border-radius:16px;padding:26px 16px;text-align:center;margin-top:6px;cursor:pointer;min-height:120px}.lswt-card .q{font-size:22px;font-weight:700;color:#0c2048}.lswt-card .a{margin-top:12px;font-size:20px;color:#1d2433}"
+ ".lswt-row{display:flex;gap:8px;margin-top:12px}.lswt-row button{flex:1;border:0;border-radius:10px;padding:10px;font:700 14px/1 inherit;font-family:inherit;cursor:pointer}.lswt-ok{background:#2a9d5c;color:#fff}.lswt-no{background:#f1f3f8;color:#1d2433}"
+ ".lswt-langs{display:flex;flex-wrap:wrap;gap:6px}.lswt-langs button{border:1px solid #cfd6e4;background:#f5f7fb;border-radius:10px;padding:8px 10px;font:600 14px/1.2 inherit;font-family:inherit;cursor:pointer;color:#1d2433}.lswt-langs button:hover{border-color:#0c2048}"
+ ".lswt-sug{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.lswt-sug button{border:1px solid #cfd6e4;background:#fff;border-radius:16px;padding:4px 10px;font:600 13px/1.3 inherit;font-family:inherit;cursor:pointer;color:#1d2433}.lswt-sug button.on{background:#0c2048;border-color:#0c2048;color:#fff}"
+ ".lswt-vh{border:1px solid #e6eaf2;border-radius:12px;padding:12px;margin-top:10px}.lswt-tch{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 6px}.lswt-tch button{border:0;background:#f1f3f8;border-radius:9px;padding:7px 10px;font:600 13px/1.2 inherit;font-family:inherit;cursor:pointer;color:#1d2433}.lswt-tch button.on{background:#e63946;color:#fff}.lswt-tch button.more{background:none;color:#0c2048;text-decoration:underline}"
+ ".lswt-ct{width:100%;border-collapse:collapse;font-size:17px}.lswt-ct td{padding:8px 4px;border-bottom:1px solid #eef1f6;color:#0c2048}"
+ ".lswt-tip{position:fixed;right:118px;top:50%;transform:translateY(-50%);width:300px;z-index:99992;background:#fff;border:2px solid #0c2048;border-radius:14px;box-shadow:0 12px 36px rgba(12,32,72,.25);padding:14px;font:14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2433}.lswt-tip b{color:#0c2048}"
+ "@media (max-width:900px){.lswt-tip{right:12px;left:12px;top:auto;bottom:76px;transform:none;width:auto}}"
+ ".lswt-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.lswt-acts button{text-align:left;border:1px solid #dfe4ee;background:#f7f9fc;border-radius:12px;padding:10px;font:14px/1.3 inherit;font-family:inherit;cursor:pointer;color:#0c2048;display:flex;flex-direction:column;gap:2px}.lswt-acts button span{font-size:12px;color:#5a6478}.lswt-acts button:hover{border-color:#0c2048}.lswt-acts button[disabled]{opacity:.45;cursor:default}"
+ ".lswt-acth{display:flex;align-items:center;gap:8px;margin-bottom:8px}.lswt-acth b{flex:1;color:#0c2048}.lswt-back{border:0;background:none;color:#0c2048;font:600 13px/1 inherit;font-family:inherit;cursor:pointer;padding:4px 0}"
+ ".lswt-kb{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}.lswt-kb button{min-width:32px;border:1px solid #cfd6e4;background:#fff;border-radius:7px;padding:5px 6px;font:600 15px/1 inherit;font-family:inherit;cursor:pointer}"
+ ".lswt-good{color:#1f7a45;font-weight:600}.lswt-bad{color:#b3261e;font-weight:600}.lswt-cmp{width:100%;border-collapse:collapse;font-size:15px}.lswt-cmp td{padding:4px 6px;border-bottom:1px solid #eef1f6}.lswt-cmp td:first-child{color:#5a6478;font-size:13px;width:40%}.lswt-cmp mark,.lswt-gaps mark{background:#ffd7d4;color:#b3261e;border-radius:3px;padding:0 1px}"
+ ".lswt-gaps{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px;font-size:24px;font-weight:700;color:#0c2048;margin:12px 0}.lswt-gaps input{width:30px;height:38px;text-align:center;font:700 22px/1 inherit;font-family:inherit;border:2px solid #cfd6e4;border-radius:7px}.lswt-gaps input.ok{border-color:#2a9d5c;color:#1f7a45}.lswt-gaps input.ko{border-color:#e63946;color:#b3261e;background:#fff1f0}"
+ ".lswt-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.lswt-opts button,.lswt-match button{border:1px solid #cfd6e4;background:#fff;border-radius:10px;padding:10px 6px;font:600 15px/1.25 inherit;font-family:inherit;cursor:pointer;color:#1d2433}.lswt-opts button.ok,.lswt-match button.ok{background:#e6f6ec;border-color:#2a9d5c;color:#1f7a45}.lswt-opts button.ko,.lswt-match button.ko{background:#fff1f0;border-color:#e63946;color:#b3261e}.lswt-match button.sel{border-color:#0c2048;box-shadow:0 0 0 2px #0c2048 inset}"
+ ".lswt-match{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lswt-match>div{display:flex;flex-direction:column;gap:8px}"
+ ".lswt-cta{display:flex;flex-direction:column;gap:2px;width:100%;box-sizing:border-box;background:#e63946;color:#fff;border:0;border-radius:14px;padding:12px 14px;margin:10px 0;text-align:left;cursor:pointer;font:15px/1.3 inherit;font-family:inherit;box-shadow:0 4px 14px rgba(230,57,70,.25)}.lswt-cta b{font-size:16px}.lswt-cta span{font-size:13px;opacity:.92}.lswt-cta:hover{background:#cf2f3c}.lswt-cta.blue{background:#0c2048;box-shadow:0 4px 14px rgba(12,32,72,.22)}"
+ ".lswt-shade{position:fixed;inset:0;z-index:99993;background:rgba(12,32,72,.25)}.lswt-ring{position:fixed;z-index:99994;border:3px solid #e63946;border-radius:12px;box-shadow:0 0 0 4px rgba(255,255,255,.85);pointer-events:none}.lswt-tour{position:fixed;z-index:99995;background:#fff;border:2px solid #0c2048;border-radius:14px;box-shadow:0 12px 36px rgba(12,32,72,.3);padding:12px 14px;box-sizing:border-box;font:14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2433}.lswt-tour b{color:#0c2048}.lswt-tour .tt{color:#0c2048;font-size:15px;font-weight:700;margin-bottom:2px}"
+ ".lswt-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#0c2048;color:#fff;padding:10px 16px;border-radius:10px;z-index:99999;font:14px/1.3 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif}"
+ "@media (max-width:900px){.lswt-dock{top:auto;bottom:16px;right:12px;transform:none;flex-direction:row;gap:8px}.lswt-btn{flex-direction:row;padding:10px 12px;border-radius:24px}.lswt-btn svg{width:22px;height:22px}"
+ ".lswt-panel{top:auto;bottom:0;right:0;left:0;transform:none;width:auto;max-width:none;height:min(78vh,620px);border-radius:16px 16px 0 0}}";

var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h8M8 3v2M5.5 5c.8 3 3 5.5 6 7M10.5 5c-.8 3.5-3.2 6.5-6.5 8"/><path d="M13 21l4-10 4 10M14.5 17.5h5"/></svg>';

/* ---------- panel ---------- */
var revOnlyLesson = false, dock, btn, panel, body, tab = "find", dir = "to", lastQ = "", rev = null;
function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function toast(t){ var d = el("div", "lswt-toast", esc(t)); document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2200); }
function refreshCount(){ if (!btn) return; var n = btn.querySelector(".n"); n.textContent = words.length; n.style.display = words.length ? "" : "none"; var t = panel && panel.querySelector('[data-t="list"]'); if (t) t.textContent = "Mes mots (" + words.length + ")"; }

function build(){
  var st = el("style"); st.textContent = CSS; document.head.appendChild(st);
  btn = el("button", "lswt-btn", ICON + "<span>Traduire</span><span class='n' style='display:none'>0</span>");
  btn.type = "button"; btn.setAttribute("aria-label", "Traduire un mot et voir mes mots");
  panel = el("div", "lswt-panel"); panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Traduire");
  var opts = Object.keys(LANGS).map(function(k){ return "<option value='" + esc(k) + "'" + (k===LANG?" selected":"") + ">" + esc(LANGS[k]) + "</option>"; }).join("");
  panel.innerHTML = "<div class='lswt-hd'>" + ICON.replace("<svg", "<svg width='22' height='22'") + "<b>Traduire</b><button class='lswt-x' type='button' aria-label='Fermer'>&times;</button></div>"
    + "<div class='lswt-tabs'><button type='button' data-t='find' class='on'>Chercher</button><button type='button' data-t='list'>Mes mots (0)</button><button type='button' data-t='rev'>Apprendre</button></div>"
    + "<div class='lswt-body'></div>"
    + "<div class='lswt-ft'>Ma langue : <select aria-label='Ma langue'>" + opts + "</select>" + (C.logged ? "" : "<span style='margin-left:auto'>Connectez-vous pour garder vos mots</span>") + "</div>";
  dock = el("div", "lswt-dock"); dock.appendChild(btn); document.body.appendChild(dock); document.body.appendChild(panel);
  buildConj(); buildTrain();
  body = panel.querySelector(".lswt-body");
  btn.onclick = function(){ open(tab); };
  panel.querySelector(".lswt-x").onclick = function(){ panel.classList.remove("open"); dock.style.display = ""; };
  panel.querySelectorAll(".lswt-tabs button").forEach(function(b){ b.onclick = function(){ show(b.getAttribute("data-t")); }; });
  panel.querySelector("select").onchange = function(){ setLang(this.value); show(tab); };
  document.addEventListener("keydown", function(e){ if (e.key === "Escape"){ panel.classList.remove("open"); closeConj(); closeTrain(); dock.style.display = ""; } });
}
function setLang(l){
  if (!LANGS[l]) return; LANG = l; LANG_SET = true; C.lang = l; trCache = {};
  var sel = panel && panel.querySelector(".lswt-ft select"); if (sel) sel.value = l;
  if (C.logged) req("POST", "/prefs", {lang:l}).catch(function(){}); else try { localStorage.setItem("linguasolo:lang", l); } catch(e){}
}
function shortLang(){ return (LANGS[LANG] || "English").replace(/\s*\(.*\)$/, ""); }
/* one-time language choice: shown the first time, then saved on the account */
function chooser(doc, box, done){
  box.innerHTML = "<div class='lswt-ch'><b>Quelle est votre langue ?</b><div class='lswt-s' style='margin:2px 0 8px'>Choose your language once. Translations will appear in it. You can change it later at the bottom of the Traduire panel.</div></div>";
  var wrap = doc.createElement("div"); wrap.className = "lswt-langs";
  Object.keys(LANGS).forEach(function(k){ var b = doc.createElement("button"); b.type = "button"; b.textContent = LANGS[k];
    b.onclick = function(ev){ ev.stopPropagation(); setLang(k); done(); }; wrap.appendChild(b); });
  box.querySelector(".lswt-ch").appendChild(wrap);
}
function open(t){ closeConj(); closeTrain(); panel.classList.add("open"); if (window.matchMedia("(max-width:900px)").matches) dock.style.display = "none"; show(t || tab); setTimeout(function(){ toolTour("tr"); }, 250); }
function show(t){
  tab = t;
  if (!LANG_SET){ panel.querySelectorAll(".lswt-tabs button").forEach(function(b){ b.classList.remove("on"); }); chooser(document, body, function(){ show(t); }); return; } panel.querySelectorAll(".lswt-tabs button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-t") === t); });
  if (t === "find") renderFind(); else if (t === "list") renderList(); else renderRev();
}
function langName(){ return LANGS[LANG] || "English"; }
function resultRow(e){
  var nat = nativeOf(e), d = el("div", "lswt-r");
  d.innerHTML = "<div class='w'><span class='lswt-fr'>" + esc(e.fr) + "</span><span class='lswt-ty'>" + esc(e.type) + "</span>"
    + (nat ? "<div class='lswt-nat' dir='auto'>" + esc(nat) + "</div>" : "") + "<div class='lswt-en'>" + esc(e.en) + "</div></div>";
  var a = el("button", "lswt-add", has(e.fr) ? "Ajouté" : "+ Ajouter"); a.type = "button"; a.disabled = has(e.fr);
  a.onclick = function(){ addWord({fr:e.fr, type:e.type, en:e.en, nat:nat}).then(function(ok){ a.textContent = "Ajouté"; a.disabled = true; if (ok) toast("Ajouté à mes mots"); }); };
  d.appendChild(a); return d;
}
function learnCta(){ var due = words.filter(isDue).length, b = el("button", "lswt-cta", "<b>Apprendre mes mots (" + words.length + ")</b><span>" + (due ? due + " à réviser aujourd'hui · " : "") + "Cartes, associer, écouter, écrire</span>"); b.type = "button"; b.onclick = function(){ learn.act = null; show("rev"); }; return b; }
function renderFind(){
  body.innerHTML = "";
  if (words.length) body.appendChild(learnCta());
  var dr = el("div", "lswt-dir"); var other = shortLang();
  dr.innerHTML = "<button type='button' data-d='to'>" + esc(other) + " → français</button><button type='button' data-d='from'>français → " + esc(other) + "</button>";
  dr.querySelectorAll("button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-d") === dir); b.onclick = function(){ dir = b.getAttribute("data-d"); renderFind(); }; });
  var inp = el("input", "lswt-in"); inp.type = "search"; inp.value = lastQ; inp.setAttribute("autocomplete", "off"); inp.setAttribute("enterkeyhint", "search");
  inp.placeholder = dir === "to" ? "Ex. : engineer" : "Ex. : ingénieur";
  var res = el("div");
  body.appendChild(dr); body.appendChild(inp); body.appendChild(res);
  var timer = null, seq = 0;
  function run(force){
    var q = inp.value.trim(); lastQ = q; var my = ++seq; res.innerHTML = "";
    if (!q){ res.appendChild(el("p", "lswt-s", dir === "to" ? "Type a word you want to say in French, for example your job." : "Tapez un mot français que vous ne connaissez pas.")); return; }
    loadDict().then(function(){
      if (my !== seq) return;
      var hits = searchDict(q);
      if (hits.length){ res.appendChild(el("div", "lswt-h", "Dans le cours")); hits.forEach(function(e){ res.appendChild(resultRow(e)); }); }
      if (!C.live){ if (!hits.length) res.appendChild(el("p", "lswt-s", "Ce mot n'est pas encore dans le dictionnaire du cours. (This word is not in the course dictionary yet.)")); return; }
      if (!C.logged){ if (!hits.length) res.appendChild(el("p", "lswt-s", "Connectez-vous pour la traduction automatique.")); return; }
      var box = el("div"); res.appendChild(box);
      if (hits.length && !force){ var more = el("button", "lswt-add", "Pas trouvé ? Traduction automatique"); more.type = "button"; more.style.marginTop = "10px";
        more.onclick = function(){ run(true); }; box.appendChild(more); return; }
      box.appendChild(el("p", "lswt-s", "Traduction automatique…"));
      var from = dir === "to" ? "auto" : "fr", to = dir === "to" ? "fr" : LANG;
      live(q, from, to).then(function(t){
        if (my !== seq) return; box.innerHTML = "";
        if (!t || norm(t) === norm(q)){ box.appendChild(el("p", "lswt-s", "Pas de traduction trouvée. Vérifiez l'orthographe.")); return; }
        box.appendChild(el("div", "lswt-h", "Traduction automatique"));
        var e = dir === "to" ? {fr:t, type:"", en:q} : {fr:q, type:"", en:t};
        box.appendChild(resultRow(e));
        if (dir === "to") box.appendChild(el("p", "lswt-s", "Automatic translation: check masculine and feminine forms with your teacher."));
      }).catch(function(err){ if (my !== seq) return; box.innerHTML = ""; box.appendChild(el("p", "lswt-s", (err && err.message) || "La traduction automatique ne répond pas. Réessayez plus tard.")); });
    });
  }
  inp.onkeydown = function(e){ if (e.key === "Enter"){ clearTimeout(timer); run(); } };
  inp.oninput = function(){ clearTimeout(timer); timer = setTimeout(function(){ run(); }, 450); };
  run(); setTimeout(function(){ if (!window.matchMedia("(pointer:coarse)").matches) inp.focus(); }, 30);
}
function renderList(){
  body.innerHTML = "";
  if (words.length) body.appendChild(learnCta());
  if (!words.length){ body.appendChild(el("p", "lswt-s", "Vous n'avez pas encore de mots. Dans une leçon, cliquez ou touchez un mot français, puis « + Ajouter ». (No words yet: click or tap a French word in a lesson, then + Ajouter.)")); return; }
  words.forEach(function(w){
    var d = el("div", "lswt-r");
    d.innerHTML = "<div class='w'><span class='lswt-fr'>" + esc(w.fr) + "</span><span class='lswt-ty'>" + esc(w.type) + "</span>"
      + (w.nat ? "<div class='lswt-nat' dir='auto'>" + esc(w.nat) + "</div>" : "") + "<div class='lswt-en'>" + esc(w.en) + "</div>"
      + (w.ex ? "<div class='lswt-s' style='margin:4px 0 0'>« " + esc(w.ex) + " »</div>" : "") + "</div>";
    var x = el("button", "lswt-del", "&times;"); x.type = "button"; x.title = "Retirer"; x.setAttribute("aria-label", "Retirer " + w.fr);
    x.onclick = function(){ removeWord(w.fr); d.remove(); if (!words.length) renderList(); };
    d.appendChild(x); body.appendChild(d);
  });
}
/* ---------- Apprendre mes mots: spaced review + practice activities ---------- */
var DAY = 864e5, IVL = [10 * 6e4, DAY, 3 * DAY, 7 * DAY, 14 * DAY, 30 * DAY];
var AUD = null, audP = null, learn = {set:null, act:null};
function loadAudio(){
  if (audP) return audP;
  audP = C.audioUrl ? fetch(C.audioUrl).then(function(r){ return r.text(); }).then(function(t){ AUD = JSON.parse(t.trim()); return AUD; }).catch(function(){ AUD = {}; return AUD; }) : Promise.resolve(AUD = {});
  return audP;
}
function hasAudio(w){ return !!(AUD && AUD[w.fr]); }
var curA = null;
function playWord(w){ if (!AUD || !AUD[w.fr]) return false; if (curA) curA.pause(); curA = new Audio("data:audio/mpeg;base64," + AUD[w.fr]); curA.play().catch(function(){}); return true; }
function isDue(w){ return (w.b || 0) < 5 && (!w.due || w.due <= Date.now()); }
function isHard(w){ return (w.ko || 0) > (w.ok || 0) || ((w.ko || 0) >= 2 && (w.b || 0) < 2); }
function isMastered(w){ return (w.b || 0) >= 5; }
function grade(w, right){
  w.b = w.b || 0; w.ok = w.ok || 0; w.ko = w.ko || 0;
  if (right){ w.ok++; w.b = Math.min(5, w.b + 1); w.due = Date.now() + IVL[Math.min(w.b, 5)]; }
  else { w.ko++; w.b = 0; w.due = Date.now() + IVL[0]; }
  w.k = w.b;
  if (!C.logged){ localSet(); return; }
  req("POST", "/words", {action:"srs", fr:w.fr, b:w.b, due:w.due, ok:w.ok, ko:w.ko}).catch(function(){});
}
function meaning(w){ return w.nat || w.en || ""; }
function sets(){
  var here = lessonName();
  return [
    ["due", "À réviser aujourd'hui", words.filter(isDue)],
    ["lesson", "Cette leçon", words.filter(function(w){ return w.src && w.src === here; })],
    ["hard", "Mots difficiles", words.filter(isHard)],
    ["all", "Tous mes mots", words.slice()],
    ["done", "Maîtrisés", words.filter(isMastered)]
  ];
}
var ACTS = [
  ["cards", "Cartes", "Flashcards, both directions", 1],
  ["match", "Associer", "Match the pairs", 3],
  ["choose", "Choisir la traduction", "Pick the right meaning", 2],
  ["write", "Écrire le mot", "Type the French word", 1],
  ["gaps", "Lettres manquantes", "Fill in the missing letters", 1],
  ["listen", "Écouter et choisir", "Listen and choose the word", 2],
  ["repeat", "Écouter et répéter", "Listen and say it out loud", 1]
];
function renderRev(){
  body.innerHTML = "";
  if (!words.length){ body.appendChild(el("p", "lswt-s", "Ajoutez d'abord des mots à votre liste (cliquez sur un mot dans une leçon, puis « + Ajouter »), puis revenez ici pour les apprendre.")); return; }
  if (learn.act) return runAct();
  var S = sets(); if (!learn.set) learn.set = revOnlyLesson && S[1][2].length ? "lesson" : (S[0][2].length ? "due" : "all");
  body.appendChild(el("div", "lswt-h", "Apprendre mes mots"));
  var chips = el("div", "lswt-sug");
  S.forEach(function(s){ if (s[0] === "lesson" && !s[2].length) return;
    var b = el("button", s[0] === learn.set ? "on" : "", esc(s[1]) + " (" + s[2].length + ")"); b.type = "button";
    b.onclick = function(){ learn.set = s[0]; renderRev(); }; chips.appendChild(b); });
  body.appendChild(chips);
  var list = S.filter(function(s){ return s[0] === learn.set; })[0][2];
  if (learn.set === "due" && !list.length) body.appendChild(el("p", "lswt-s", "Rien à réviser pour le moment. Bravo ! Choisissez « Tous mes mots » pour vous entraîner quand même."));
  if (learn.set === "done") body.appendChild(el("p", "lswt-s", "Un mot est maîtrisé après 5 bonnes réponses espacées dans le temps (10 min, 1 jour, 3 jours, 1 semaine, 2 semaines)."));
  var mix = el("button", "lswt-cta", "<b>Séance variée</b><span>10 mots, un exercice différent à chaque mot (mixed practice)</span>"); mix.type = "button";
  mix.disabled = !list.length; if (!list.length) mix.style.opacity = ".5"; mix.onclick = function(){ startAct("mix", list); }; body.appendChild(mix);
  body.appendChild(el("div", "lswt-h", "Ou choisissez un exercice"));
  var grid = el("div", "lswt-acts");
  ACTS.forEach(function(a){
    var need = a[3], ok = list.length >= need;
    var b = el("button", "", "<b>" + esc(a[1]) + "</b><span>" + esc(a[2]) + "</span>"); b.type = "button"; b.disabled = !ok;
    b.onclick = function(){ startAct(a[0], list); }; grid.appendChild(b);
  });
  body.appendChild(grid);
  body.appendChild(el("p", "lswt-s", "Les mots difficiles reviennent plus souvent. Chaque mot revient après 10 min, 1 jour, 3 jours, 1 semaine… (Hard words come back more often.)"));
}
function pickWords(list, n){
  return list.slice().sort(function(a, b){ return (isDue(b) - isDue(a)) || ((a.b||0) - (b.b||0)) || ((b.ko||0) - (a.ko||0)) || Math.random() - .5; }).slice(0, n);
}
function startAct(kind, list){
  var need = kind === "listen" || kind === "repeat" || kind === "mix";
  var go = function(){
    var pool = (need && kind !== "mix") ? list.filter(hasAudio) : list;
    if (!pool.length){ toast("Pas encore d'audio pour ces mots."); return; }
    var items = pickWords(pool, kind === "match" ? 5 : 10);
    learn.act = {kind:kind, items:items, i:0, ok:0, all:list, dir:"nf"};
    if (kind === "mix"){ var order = shuffle(["choose", "write", "listen", "gaps", "cards"]), pos = 0;
      learn.act.seq = items.map(function(w){ for (var t = 0; t < order.length; t++){ var k = order[pos++ % order.length]; if (k !== "listen" || hasAudio(w)) return k; } return "write"; }); }
    renderRev();
  };
  if (need) { body.innerHTML = "<p class='lswt-s'>Chargement de l'audio…</p>"; loadAudio().then(go); } else go();
}
function actHead(title){
  var A = learn.act, h = el("div", "lswt-acth");
  h.innerHTML = "<button type='button' class='lswt-back'>← Retour</button><b>" + esc(title) + "</b><span class='lswt-s' style='margin:0'>" + Math.min(A.i + 1, A.items.length) + " / " + A.items.length + "</span>";
  h.querySelector("button").onclick = function(){ learn.act = null; renderRev(); };
  body.appendChild(h);
}
function nextItem(right, w){ var A = learn.act; if (w) grade(w, right); if (right) A.ok++; A.i++; runAct(); }
function finish(){
  var A = learn.act; body.innerHTML = "";
  body.appendChild(el("div", "lswt-card", "<div class='q'>" + A.ok + " / " + A.items.length + "</div><div class='lswt-s'>" + (A.ok === A.items.length ? "Parfait !" : "Les mots à revoir reviendront bientôt.") + "</div>"));
  var row = el("div", "lswt-row"); row.innerHTML = "<button type='button' class='lswt-no'>Retour</button><button type='button' class='lswt-ok'>Encore</button>"; body.appendChild(row);
  row.querySelector(".lswt-no").onclick = function(){ learn.act = null; renderRev(); };
  row.querySelector(".lswt-ok").onclick = function(){ var k = A.kind, l = A.all; learn.act = null; startAct(k, l); };
}
function runAct(){
  var A = learn.act; body.innerHTML = "";
  if (A.kind === "match") return actMatch();
  if (A.i >= A.items.length) return finish();
  var w = A.items[A.i], k = A.kind === "mix" ? A.seq[A.i] : A.kind;
  if (A.kind === "mix" && k === "cards") A.dir = "fn";
  ({cards:actCards, choose:actChoose, write:actWrite, gaps:actGaps, listen:actListen, repeat:actRepeat})[k](w);
}
function audioBtn(w){ var b = el("button", "lswt-no", "Écouter"); b.type = "button"; b.style.flex = "none"; if (!hasAudio(w)) b.style.display = "none"; b.onclick = function(){ playWord(w); }; return b; }
function actCards(w){
  var A = learn.act; actHead("Cartes");
  var dr = el("div", "lswt-dir"); dr.innerHTML = "<button type='button' data-d='nf'>Ma langue → français</button><button type='button' data-d='fn'>Français → ma langue</button>";
  dr.querySelectorAll("button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-d") === A.dir); b.onclick = function(){ A.dir = b.getAttribute("data-d"); runAct(); }; });
  body.appendChild(dr);
  var q = A.dir === "nf" ? meaning(w) : w.fr, a = A.dir === "nf" ? w.fr : meaning(w);
  var card = el("div", "lswt-card", "<div class='q' dir='auto'>" + esc(q) + "</div><div class='a' dir='auto' style='visibility:hidden'>" + esc(a) + "</div><div class='lswt-s'>Touchez pour voir la réponse</div>");
  body.appendChild(card);
  var row = el("div", "lswt-row"); row.style.visibility = "hidden";
  row.innerHTML = "<button type='button' class='lswt-no'>À revoir</button><button type='button' class='lswt-ok'>Je sais</button>"; body.appendChild(row);
  loadAudio();
  card.onclick = function(){ card.querySelector(".a").style.visibility = ""; card.querySelector(".lswt-s").style.display = "none"; row.style.visibility = ""; playWord(w); };
  row.querySelector(".lswt-ok").onclick = function(){ nextItem(true, w); };
  row.querySelector(".lswt-no").onclick = function(){ nextItem(false, w); };
}
function stripAcc(s){ return plain(s).replace(/[^a-z' -]/g, ""); }
function diffHtml(yours, right){
  var a = norm(yours).split(""), b = right.split(""), n = a.length, m = b.length, L = [];
  for (var i = 0; i <= n; i++){ L[i] = []; for (var j = 0; j <= m; j++) L[i][j] = 0; }
  for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j].toLowerCase() ? L[i+1][j+1] + 1 : Math.max(L[i+1][j], L[i][j+1]);
  var out = "", x = 0, y = 0;
  while (y < m){ if (x < n && a[x] === b[y].toLowerCase()){ out += esc(b[y]); x++; y++; } else if (x < n && L[x+1][y] >= L[x][y+1]) x++; else { out += "<mark>" + esc(b[y]) + "</mark>"; y++; } }
  return out;
}
var ACC = ["é","è","ê","à","â","ç","î","ï","ô","û","ù","ë","œ","'"];
function accentBar(inp){
  var bar = el("div", "lswt-kb");
  ACC.forEach(function(c){ var b = el("button", "", c); b.type = "button";
    b.onmousedown = function(e){ e.preventDefault(); };
    b.onclick = function(){ var s = inp.selectionStart != null ? inp.selectionStart : inp.value.length, e2 = inp.selectionEnd != null ? inp.selectionEnd : s;
      inp.value = inp.value.slice(0, s) + c + inp.value.slice(e2); inp.focus(); try { inp.setSelectionRange(s + 1, s + 1); } catch(_){} inp.dispatchEvent(new Event("input")); };
    bar.appendChild(b); });
  return bar;
}
function actWrite(w){
  actHead("Écrire le mot");
  body.appendChild(el("div", "lswt-card", "<div class='q' dir='auto'>" + esc(meaning(w)) + "</div>" + (w.type ? "<div class='lswt-s'>" + esc(w.type) + "</div>" : "")));
  var inp = el("input", "lswt-in"); inp.placeholder = "En français…"; inp.setAttribute("autocomplete", "off"); inp.setAttribute("autocapitalize", "off"); inp.setAttribute("spellcheck", "false");
  body.appendChild(inp); body.appendChild(accentBar(inp));
  var fb = el("div"), row = el("div", "lswt-row"); row.innerHTML = "<button type='button' class='lswt-no'>Je ne sais pas</button><button type='button' class='lswt-ok'>Vérifier</button>";
  body.appendChild(row); body.appendChild(fb);
  setTimeout(function(){ inp.focus(); }, 30); loadAudio();
  var done = false;
  function check(giveUp){
    if (done) return; var v = inp.value.trim(); if (!v && !giveUp) return; done = true;
    var right = norm(v) === norm(w.fr), almost = !right && stripAcc(v) === stripAcc(w.fr);
    fb.innerHTML = right ? "<p class='lswt-good'>Bravo ! <b>" + esc(w.fr) + "</b></p>"
      : "<p class='lswt-bad'>" + (almost ? "Presque : attention aux accents." : giveUp ? "La réponse :" : "Pas tout à fait.") + "</p><table class='lswt-cmp'><tr><td>Votre réponse</td><td>" + esc(v || "—") + "</td></tr><tr><td>Bonne réponse</td><td><b>" + diffHtml(v, w.fr) + "</b></td></tr></table><p class='lswt-s'>Les lettres en couleur sont à corriger. (Highlighted letters are the ones to fix.)</p>";
    playWord(w);
    row.innerHTML = "<button type='button' class='lswt-ok'>Suivant</button>"; row.querySelector("button").onclick = function(){ nextItem(right, w); };
  }
  row.querySelector(".lswt-ok").onclick = function(){ check(false); };
  row.querySelector(".lswt-no").onclick = function(){ check(true); };
  inp.onkeydown = function(e){ if (e.key === "Enter"){ if (done) row.querySelector("button").click(); else check(false); } };
}
function actGaps(w){
  actHead("Lettres manquantes");
  var fr = w.fr, idx = [];
  for (var i = 0; i < fr.length; i++) if (/[A-Za-zÀ-ÿœ]/.test(fr[i])) idx.push(i);
  var acc = idx.filter(function(i){ return /[À-ÿœ]/.test(fr[i]); }), vow = idx.filter(function(i){ return /[aeiouy]/i.test(fr[i]); });
  var want = Math.max(1, Math.round(idx.length * 0.4)), hide = {};
  acc.concat(vow.sort(function(){ return Math.random() - .5; }), idx.sort(function(){ return Math.random() - .5; })).forEach(function(i){ if (Object.keys(hide).length < want && i > 0) hide[i] = 1; });
  if (!Object.keys(hide).length && idx.length) hide[idx[idx.length - 1]] = 1;
  body.appendChild(el("div", "lswt-card", "<div class='q' dir='auto'>" + esc(meaning(w)) + "</div>"));
  var wrap = el("div", "lswt-gaps"), inputs = [];
  for (i = 0; i < fr.length; i++){
    if (hide[i]){ var x = el("input"); x.maxLength = 1; x.setAttribute("autocomplete", "off"); x.setAttribute("autocapitalize", "off"); x.dataset.i = i; inputs.push(x); wrap.appendChild(x); }
    else wrap.appendChild(el("span", null, esc(fr[i] === " " ? "\u00a0" : fr[i])));
  }
  body.appendChild(wrap);
  var last = inputs[0]; inputs.forEach(function(x, k){ x.onfocus = function(){ last = x; }; x.oninput = function(){ if (x.value && inputs[k+1]) inputs[k+1].focus(); }; x.onkeydown = function(e){ if (e.key === "Backspace" && !x.value && inputs[k-1]) inputs[k-1].focus(); if (e.key === "Enter") check(); }; });
  var proxy = {get selectionStart(){ return 0; }, get selectionEnd(){ return 1; }, set value(v){ if (last){ last.value = v.slice(0, 1); last.dispatchEvent(new Event("input")); } }, get value(){ return ""; }, focus:function(){}, setSelectionRange:function(){}, dispatchEvent:function(){}};
  body.appendChild(accentBar(proxy));
  var fb = el("div"), row = el("div", "lswt-row"); row.innerHTML = "<button type='button' class='lswt-ok'>Vérifier</button>"; body.appendChild(row); body.appendChild(fb);
  setTimeout(function(){ inputs[0] && inputs[0].focus(); }, 30); loadAudio();
  var done = false;
  function check(){
    if (done) return; done = true; var right = true;
    inputs.forEach(function(x){ var c = fr[+x.dataset.i], ok = x.value.toLowerCase() === c.toLowerCase(); if (!ok) right = false; x.className = ok ? "ok" : "ko"; if (!ok){ x.value = c; } x.disabled = true; });
    fb.innerHTML = right ? "<p class='lswt-good'>Bravo !</p>" : "<p class='lswt-bad'>Les lettres en rouge sont corrigées : <b>" + esc(fr) + "</b></p>";
    playWord(w); row.innerHTML = "<button type='button' class='lswt-ok'>Suivant</button>"; row.querySelector("button").onclick = function(){ nextItem(right, w); };
  }
  row.querySelector("button").onclick = check;
}
function distractors(w, n, key){
  var pool = learn.act.all.filter(function(x){ return x.fr !== w.fr && (key !== "audio" || true); });
  if (pool.length < n && dict) pool = pool.concat(dict.slice(0, 400).map(function(e){ return {fr:e[0], en:e[3], nat:(e[4]||{})[LANG] || ""}; }).filter(function(x){ return x.fr !== w.fr && !/'$/.test(x.fr); }));
  return pool.sort(function(){ return Math.random() - .5; }).slice(0, n);
}
function actListen(w){
  actHead("Écouter et choisir");
  var card = el("div", "lswt-card", "<div class='q'>&#9654; Écouter</div><div class='lswt-s'>Touchez pour réécouter</div>"); body.appendChild(card);
  card.onclick = function(){ playWord(w); }; setTimeout(function(){ playWord(w); }, 200);
  var opts = distractors(w, 3).concat([w]).sort(function(){ return Math.random() - .5; });
  var box = el("div", "lswt-opts"), done = false;
  opts.forEach(function(o){ var b = el("button", "", esc(o.fr)); b.type = "button"; b.onclick = function(){
    if (done) return; done = true; var right = o.fr === w.fr;
    box.querySelectorAll("button").forEach(function(x){ if (x.textContent === w.fr) x.className = "ok"; else if (x === b) x.className = "ko"; });
    var nx = el("div", "lswt-row", "<button type='button' class='lswt-ok'>Suivant</button>"); body.appendChild(el("p", "lswt-s", esc(w.fr) + " = " + esc(meaning(w)))); body.appendChild(nx);
    nx.querySelector("button").onclick = function(){ nextItem(right, w); };
  }; box.appendChild(b); });
  body.appendChild(box);
}
function actChoose(w){
  actHead("Choisir la traduction");
  var card = el("div", "lswt-card", "<div class='q'>" + esc(w.fr) + "</div>" + (w.type ? "<div class='lswt-s'>" + esc(w.type) + "</div>" : "")); body.appendChild(card);
  card.onclick = function(){ playWord(w); }; loadAudio().then(function(){ setTimeout(function(){ playWord(w); }, 150); });
  var opts = distractors(w, 3).filter(function(o){ return meaning(o) && meaning(o) !== meaning(w); }).concat([w]).sort(function(){ return Math.random() - .5; });
  var box = el("div", "lswt-opts"), done = false;
  opts.forEach(function(o){ var b = el("button", "", esc(meaning(o))); b.type = "button"; b.dir = "auto"; b.onclick = function(){
    if (done) return; done = true; var right = o.fr === w.fr;
    box.querySelectorAll("button").forEach(function(x){ if (x.textContent === meaning(w)) x.className = "ok"; else if (x === b) x.className = "ko"; });
    var nx = el("div", "lswt-row", "<button type='button' class='lswt-ok'>Suivant</button>"); body.appendChild(nx);
    nx.querySelector("button").onclick = function(){ nextItem(right, w); };
  }; box.appendChild(b); });
  body.appendChild(box);
}
function actRepeat(w){
  actHead("Écouter et répéter");
  body.appendChild(el("div", "lswt-card", "<div class='q'>" + esc(w.fr) + "</div><div class='a' dir='auto'>" + esc(meaning(w)) + "</div><div class='lswt-s'>Écoutez, puis répétez à voix haute 3 fois. (Listen, then say it out loud 3 times.)</div>"));
  var row = el("div", "lswt-row"); row.innerHTML = "<button type='button' class='lswt-no'>Réécouter</button><button type='button' class='lswt-ok'>Suivant</button>"; body.appendChild(row);
  setTimeout(function(){ playWord(w); }, 200);
  row.querySelector(".lswt-no").onclick = function(){ playWord(w); };
  row.querySelector(".lswt-ok").onclick = function(){ learn.act.ok++; learn.act.i++; runAct(); };
}
function actMatch(){
  var A = learn.act; actHead("Associer"); A.i = 0;
  var items = A.items, left = items.slice().sort(function(){ return Math.random() - .5; }), right = items.slice().sort(function(){ return Math.random() - .5; });
  var grid = el("div", "lswt-match"), L = el("div"), R = el("div"); grid.appendChild(L); grid.appendChild(R);
  var sel = null, found = 0, errors = {};
  function mk(col, w, text, side){ var b = el("button", "", esc(text)); b.type = "button"; b.dir = "auto"; b.dataset.fr = w.fr; b.dataset.side = side;
    b.onclick = function(){
      if (b.classList.contains("ok")) return;
      if (!sel || sel.dataset.side === side){ if (sel) sel.classList.remove("sel"); sel = b; b.classList.add("sel"); if (side === "l") playWord(w); return; }
      if (sel.dataset.fr === b.dataset.fr){ sel.className = "ok"; b.className = "ok"; found++; grade(w, !errors[w.fr]); if (!errors[w.fr]) A.ok++; sel = null; if (found === items.length) setTimeout(function(){ A.i = items.length; finish(); }, 600); }
      else { var s2 = sel; errors[s2.dataset.fr] = errors[b.dataset.fr] = 1; s2.classList.add("ko"); b.classList.add("ko"); setTimeout(function(){ s2.classList.remove("ko", "sel"); b.classList.remove("ko"); }, 600); sel = null; }
    }; col.appendChild(b); }
  left.forEach(function(w){ mk(L, w, w.fr, "l"); }); right.forEach(function(w){ mk(R, w, meaning(w), "r"); });
  body.appendChild(el("p", "lswt-s", "Touchez un mot français, puis sa traduction."));
  body.appendChild(grid); loadAudio();
}


/* ---------- verb conjugation ---------- */
var CICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>';
var TENSES = [["pres","Présent"],["pc","Passé composé"],["imp","Imparfait"],["fut","Futur simple"],["pqp","Plus-que-parfait"],["cond","Conditionnel présent"],["subj","Subjonctif présent"],["impe","Impératif"]];
var MAIN_T = 4;
var cbtn, cpanel, cbody, conj = null, conjP = null, cIdx = null, cForms = null, cState = {q:"", v:null, t:"pres", more:false};
function loadConj(){
  if (conjP) return conjP;
  conjP = fetch(C.conjUrl || (location.origin + "/?ls_conj=1"), {credentials:"same-origin"}).then(function(r){ return r.json(); }).then(function(d){
    conj = d.verbs || d; cIdx = {}; cForms = {};
    conj.forEach(function(v, i){
      cIdx[plain(v.i)] = i;
      ["pres","imp","fut","cond","subj","impe"].forEach(function(t){ (v[t]||[]).forEach(function(row){
        String(row).split(/, | \/ /).forEach(function(part){
          var w = plain(part).split(" ").pop().replace(/^[a-z]'/, "").replace(/\(e\)s?|\(es\)/g, "");
          w = w.replace(/-(toi|nous|vous)$/, "");
          if (w && w.length > 1){ var a = cForms[w] = cForms[w] || []; if (a.indexOf(i) < 0) a.push(i); }
        });
      }); });
    });
    return conj;
  }).catch(function(){ conj = []; cIdx = {}; cForms = {}; return conj; });
  return conjP;
}
function conjSearch(q){
  var p = plain(q).replace(/^(je|j'|tu|il|elle|on|nous|vous|ils|elles|que|qu')\s*/, "").replace(/^(se |s')/, ""), out = [];
  if (!p) return out;
  function push(i){ if (i != null && out.indexOf(i) < 0) out.push(i); }
  push(cIdx[plain(q)]); push(cIdx[p]); push(cIdx["se " + p]); push(cIdx["s'" + p]);
  (cForms[p] || []).forEach(push);
  conj.forEach(function(v, i){ var n = plain(v.i).replace(/^(se |s')/, ""); if (n.indexOf(p) === 0) push(i); });
  var pe = p.replace(/^to /, "");
  if (pe.length > 1) conj.forEach(function(v, i){ var en = " " + plain(v.en).replace(/[^a-z ]/g, " ").replace(/\bto /g, "") + " "; if (en.indexOf(" " + pe + " ") >= 0) push(i); });
  return out.slice(0, 10).map(function(i){ return conj[i]; });
}
function buildConj(){
  cbtn = el("button", "lswt-btn", CICON + "<span>Conjuguer</span>"); cbtn.type = "button"; cbtn.setAttribute("aria-label", "Conjuguer un verbe");
  cpanel = el("div", "lswt-panel"); cpanel.setAttribute("role", "dialog"); cpanel.setAttribute("aria-label", "Conjuguer");
  cpanel.innerHTML = "<div class='lswt-hd'>" + CICON.replace("<svg", "<svg width='22' height='22'") + "<b>Conjuguer</b><button class='lswt-x' type='button' aria-label='Fermer'>&times;</button></div>"
    + "<div class='lswt-body'></div><div class='lswt-ft' style='font-size:11px'>Conjugaisons : <a href='https://github.com/bretttolbert/verbecc' target='_blank' rel='noopener' style='color:inherit'>verbecc</a> (LGPL-3.0).</div>";
  dock.appendChild(cbtn); document.body.appendChild(cpanel);
  cbody = cpanel.querySelector(".lswt-body");
  cbtn.onclick = function(){ openConj(); };
  cpanel.querySelector(".lswt-x").onclick = function(){ closeConj(); dock.style.display = ""; };
}
function closeConj(){ if (cpanel) cpanel.classList.remove("open"); }
function openConj(verb){
  panel.classList.remove("open"); closeTrain(); cpanel.classList.add("open");
  if (window.matchMedia("(max-width:900px)").matches) dock.style.display = "none";
  if (verb) cState.q = verb;
  renderConj();
}
window.LinguaSolo.conjugate = function(v){ openConj(v); };
function renderConj(){
  cbody.innerHTML = "";
  var inp = el("input", "lswt-in"); inp.type = "search"; inp.value = cState.q; inp.placeholder = "Un verbe : aller, suis, to go…"; inp.setAttribute("autocomplete", "off"); inp.setAttribute("enterkeyhint", "search");
  var sug = el("div", "lswt-sug"), out = el("div");
  cbody.appendChild(inp); cbody.appendChild(sug); cbody.appendChild(out);
  var timer = null;
  function run(){
    var q = inp.value.trim(); cState.q = q; sug.innerHTML = ""; out.innerHTML = "";
    if (!q){ out.appendChild(el("p", "lswt-s", "Tapez un verbe à l'infinitif (aller), une forme conjuguée (je suis) ou un verbe anglais (to go). (Type a French verb, a conjugated form or an English verb.)")); return; }
    loadConj().then(function(){
      var hits = conjSearch(q);
      if (!hits.length){ out.appendChild(el("p", "lswt-s", "Verbe introuvable. Vérifiez l'orthographe. (Verb not found: check the spelling.)")); return; }
      var cur = cState.v && hits.filter(function(h){ return h.i === cState.v; })[0] || hits[0];
      if (hits.length > 1) hits.forEach(function(h){ var b = el("button", h === cur ? "on" : "", esc(h.i)); b.type = "button";
        b.onclick = function(){ cState.v = h.i; run(); }; sug.appendChild(b); });
      showVerb(out, cur);
    });
  }
  inp.oninput = function(){ cState.v = null; clearTimeout(timer); timer = setTimeout(run, 300); };
  inp.onkeydown = function(e){ if (e.key === "Enter"){ clearTimeout(timer); run(); } };
  run(); setTimeout(function(){ if (!window.matchMedia("(pointer:coarse)").matches) inp.focus(); }, 30);
}
function showVerb(out, v){
  var meaning = v.en || "", nat = "";
  if (dict){ var e = findFr(v.i)[0]; if (e){ nat = nativeOf(e); } }
  var aux = v.only3 ? "avoir" : (v.pc && v.pc[0] ? (/ suis /.test(" " + v.pc[0] + " ") ? "être" : "avoir") : "");
  var hd = el("div", "lswt-vh");
  hd.innerHTML = "<div><span class='lswt-fr' style='font-size:22px'>" + esc(v.i) + "</span></div>"
    + (nat ? "<div class='lswt-nat' dir='auto'>" + esc(nat) + "</div>" : "") + (meaning ? "<div class='lswt-en'>" + esc(meaning) + "</div>" : "")
    + "<div class='lswt-s' style='margin:4px 0 0'>" + (v.pp ? "Participe passé : <b>" + esc(v.pp) + "</b>" : "") + (aux ? " · <span class='lswt-aux'>Auxiliaire : <b>" + aux + "</b></span>" : "") + "</div>";
  var add = el("button", "lswt-add", has(v.i) ? "Ajouté" : "+ Ajouter"); add.type = "button"; add.disabled = has(v.i); add.style.marginTop = "8px";
  add.onclick = function(){ addWord({fr:v.i, type:"verbe", en:meaning, nat:nat}).then(function(){ add.textContent = "Ajouté"; add.disabled = true; }); };
  hd.appendChild(add); out.appendChild(hd);
  var tabs = el("div", "lswt-tch"), avail = TENSES.filter(function(t){ return v[t[0]]; });
  if (!v[cState.t]) cState.t = "pres";
  var idx = avail.map(function(t){ return t[0]; }).indexOf(cState.t);
  if (idx >= MAIN_T) cState.more = true;
  avail.forEach(function(t, k){
    if (k >= MAIN_T && !cState.more) return;
    var b = el("button", t[0] === cState.t ? "on" : "", esc(t[1])); b.type = "button";
    b.onclick = function(){ cState.t = t[0]; out.innerHTML = ""; showVerb(out, v); }; tabs.appendChild(b);
  });
  if (avail.length > MAIN_T && !cState.more){ var m = el("button", "more", "Autres temps +"); m.type = "button"; m.onclick = function(){ cState.more = true; out.innerHTML = ""; showVerb(out, v); }; tabs.appendChild(m); }
  out.appendChild(tabs);
  var rows = v[cState.t] || [], tb = el("table", "lswt-ct");
  var who = cState.t === "impe" ? ["(tu)", "(nous)", "(vous)"] : null;
  tb.innerHTML = rows.map(function(r, k){ return "<tr><td>" + (who ? "<span class='lswt-s' style='margin:0'>" + who[k] + "</span> " : "") + esc(r) + "</td></tr>"; }).join("");
  out.appendChild(tb);
  if (v.only3) out.appendChild(el("p", "lswt-s", "Ce verbe s'utilise seulement avec « il ». (This verb is only used with « il ».)"));
  if (v.note && (cState.t === "pc" || cState.t === "pqp")) out.appendChild(el("p", "lswt-s", esc(v.note)));
  if (cState.t === "pc" && aux === "être") out.appendChild(el("p", "lswt-s", "Avec être, le participe s'accorde : elle est allée, ils sont allés. (With être, add -e for a woman and -s for plural.)"));
}

/* ---------- S'entraîner: verb conjugation and numbers trainer ---------- */
var TICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>';
var tbtn, tpanel, tbody, TR = {mode:"verbs", scope:"lesson", nmax:20, run:null}, TKEY = "linguasolo:train";
function tStats(){ try { return JSON.parse(localStorage.getItem(TKEY)) || {}; } catch(e){ return {}; } }
function tMark(key, right){ var s = tStats(), x = s[key] = s[key] || {ok:0, ko:0}; if (right) x.ok++; else x.ko++; try { localStorage.setItem(TKEY, JSON.stringify(s)); } catch(e){} }
function tWeight(key, s){ var x = s[key]; return x ? 1 + 2 * x.ko - Math.min(x.ok, 3) * .3 : 1.5; }
function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function weightedPick(items, keyOf, n){
  var s = tStats(), pool = items.map(function(it){ return {it:it, w:Math.max(.2, tWeight(keyOf(it), s)) * (0.5 + Math.random())}; });
  return pool.sort(function(a, b){ return b.w - a.w; }).slice(0, n).map(function(x){ return x.it; });
}
function buildTrain(){
  tbtn = el("button", "lswt-btn", TICON + "<span>S'entraîner</span>"); tbtn.type = "button"; tbtn.setAttribute("aria-label", "S'entraîner : conjugaison et nombres");
  tpanel = el("div", "lswt-panel"); tpanel.setAttribute("role", "dialog"); tpanel.setAttribute("aria-label", "S'entraîner");
  tpanel.innerHTML = "<div class='lswt-hd'>" + TICON.replace("<svg", "<svg width='22' height='22'") + "<b>S'entraîner</b><button class='lswt-x' type='button' aria-label='Fermer'>&times;</button></div>"
    + "<div class='lswt-tabs'><button type='button' data-m='verbs' class='on'>Conjugaison</button><button type='button' data-m='nums'>Nombres</button><button type='button' data-m='words'>Mes mots</button></div><div class='lswt-body'></div>";
  dock.appendChild(tbtn); document.body.appendChild(tpanel);
  tbody = tpanel.querySelector(".lswt-body");
  tbtn.onclick = function(){ openTrain(); };
  tpanel.querySelector(".lswt-x").onclick = function(){ closeTrain(); dock.style.display = ""; };
  tpanel.querySelectorAll(".lswt-tabs button").forEach(function(b){ b.onclick = function(){
    var m = b.getAttribute("data-m"); if (m === "words"){ closeTrain(); learn.act = null; open("rev"); return; }
    TR.mode = m; TR.run = null; renderTrain(); }; });
}
function closeTrain(){ if (tpanel) tpanel.classList.remove("open"); }
function openTrain(mode){
  panel.classList.remove("open"); closeConj(); tpanel.classList.add("open");
  if (window.matchMedia("(max-width:900px)").matches) dock.style.display = "none";
  if (mode){ TR.mode = mode; TR.run = null; }
  if (!tourSeen("train") && !document.querySelector(".lswt-tour")){ TR.mode = "verbs"; TR.run = null; }
  renderTrain(); setTimeout(function(){ toolTour("train"); }, 250);
}
window.LinguaSolo.practice = function(m){ openTrain(m); };
function renderTrain(){
  tpanel.querySelectorAll(".lswt-tabs button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-m") === TR.mode); });
  tbody.innerHTML = "";
  if (TR.run) return runTrain();
  if (TR.mode === "verbs") trainVerbsHome(); else trainNumsHome();
}
/* verbs */
var PRON_RE = /^(que |qu')?(je |j'|tu |il\/elle\/on |nous |vous |ils\/elles |il )((?:me |te |se |nous |vous |m'|t'|s'))?(.+)$/;
function rowParts(row){
  var vars = String(row).split(/, | \/ /), out = null;
  vars.forEach(function(r){ var m = r.trim().match(PRON_RE); if (!m) return;
    if (!out) out = {subj:m[2], refl:m[3] || "", forms:[]};
    out.forms.push(m[4].trim()); });
  return out;
}
function subjShow(s){ s = s.trim(); if (s === "il/elle/on") return ["il", "elle", "on"][Math.floor(Math.random() * 3)]; if (s === "ils/elles") return Math.random() < .5 ? "ils" : "elles"; return s; }
function courseVerbs(){
  var seen = {}, out = [];
  (dict || []).forEach(function(e){ if (!/verbe/.test(e[2])) return;
    var l = String(e[1]).split(/\s*\/\s*/)[0].trim(), i = cIdx[plain(l)];
    if (i == null || seen[i] || conj[i].only3 || !conj[i].pres) return; seen[i] = 1; out.push(conj[i]); });
  return out;
}
function lessonVerbs(){
  var f = document.querySelector("#ls-lesson iframe, iframe[data-ls-lesson]"), txt = "";
  try { var d = f.contentDocument; txt = d.body.innerText || ""; d.querySelectorAll("script").forEach(function(sc){ var m, re = /class=\\?["']fr\\?["'][^>]*>([^<]+)</g, t = sc.textContent; while ((m = re.exec(t))) txt += " " + m[1]; }); } catch(e){}
  var seen = {}, out = [];
  (norm(txt).match(/[a-zà-ÿœ'-]+/g) || []).forEach(function(t){ t = t.replace(/^[a-z]'/, "");
    if (seen["w" + t]) return; seen["w" + t] = 1;
    findFr(t).forEach(function(e){ if (!/verbe/.test(e.type)) return; var i = cIdx[plain(String(e.lemma).split(/\s*\/\s*/)[0].trim())];
      if (i != null && !seen[i] && !conj[i].only3 && conj[i].pres){ seen[i] = 1; out.push(conj[i]); } }); });
  return out;
}
function trainVerbsHome(){
  tbody.innerHTML = "<p class='lswt-s'>Chargement…</p>";
  Promise.all([loadDict(), loadConj()]).then(function(){
    tbody.innerHTML = "";
    var here = lessonVerbs(), all = courseVerbs();
    if (!here.length && TR.scope === "lesson") TR.scope = "all";
    tbody.appendChild(el("div", "lswt-h", "Conjugaison : présent"));
    tbody.appendChild(el("p", "lswt-s", "Verbes du cours. D'abord vous choisissez la bonne forme, puis vous l'écrivez. Les formes difficiles reviennent plus souvent. (Course verbs: choose the right form, then type it. Hard forms come back more often.)"));
    var chips = el("div", "lswt-sug");
    [["lesson", "Cette leçon", here], ["all", "Toutes les leçons", all]].forEach(function(s){ if (!s[2].length) return;
      var b = el("button", TR.scope === s[0] ? "on" : "", esc(s[1]) + " (" + s[2].length + " verbes)"); b.type = "button";
      b.onclick = function(){ TR.scope = s[0]; renderTrain(); }; chips.appendChild(b); });
    tbody.appendChild(chips);
    var list = TR.scope === "lesson" ? here : all;
    var go = el("button", "lswt-cta", "<b>Commencer</b><span>10 questions</span>"); go.type = "button";
    go.onclick = function(){ startVerbs(list); }; tbody.appendChild(go);
    tbody.appendChild(el("div", "lswt-h", "Les verbes"));
    tbody.appendChild(el("p", "lswt-s", list.map(function(v){ return esc(v.i); }).join(" · ")));
  });
}
function startVerbs(list){
  var cells = [];
  list.forEach(function(v){ (v.pres || []).forEach(function(r, k){ var p = rowParts(r); if (p) cells.push({v:v, k:k, p:p}); }); });
  var pick = weightedPick(cells, function(c){ return "v|" + c.v.i + "|" + c.k; }, 10);
  pick.forEach(function(c, n){ c.kind = n < 4 ? "choose" : "type"; c.subj = subjShow(c.p.subj); });
  TR.run = {type:"verbs", items:pick, i:0, ok:0, again:[], list:list}; renderTrain();
}
function trainHead(title){
  var R = TR.run, h = el("div", "lswt-acth");
  h.innerHTML = "<button type='button' class='lswt-back'>← Retour</button><b>" + esc(title) + "</b><span class='lswt-s' style='margin:0'>" + Math.min(R.i + 1, R.items.length) + " / " + R.items.length + "</span>";
  h.querySelector("button").onclick = function(){ TR.run = null; renderTrain(); };
  tbody.appendChild(h);
}
function trainNext(right, key, item){
  var R = TR.run; tMark(key, right); if (right && !item.again) R.ok++;
  if (!right && !item.again){ var c = {}; for (var k in item) c[k] = item[k]; c.again = 1; c.kind = "type"; R.items.push(c); }
  R.i++; renderTrain();
}
function trainEnd(){
  var R = TR.run, first = R.items.filter(function(x){ return !x.again; }).length;
  tbody.appendChild(el("div", "lswt-card", "<div class='q'>" + R.ok + " / " + first + "</div><div class='lswt-s'>" + (R.ok === first ? "Parfait !" : "Bonnes réponses du premier coup. Les erreurs reviendront plus souvent.") + "</div>"));
  var row = el("div", "lswt-row"); row.innerHTML = "<button type='button' class='lswt-no'>Retour</button><button type='button' class='lswt-ok'>Encore</button>"; tbody.appendChild(row);
  row.querySelector(".lswt-no").onclick = function(){ TR.run = null; renderTrain(); };
  row.querySelector(".lswt-ok").onclick = function(){ var t = R.type, l = R.list; TR.run = null; if (t === "verbs") startVerbs(l); else startNums(); };
}
function runTrain(){
  var R = TR.run;
  if (R.i >= R.items.length){ trainHead(R.type === "verbs" ? "Conjugaison" : "Nombres"); return trainEnd(); }
  if (R.type === "verbs") verbItem(R.items[R.i]); else numItem(R.items[R.i]);
}
function verbItem(c){
  var R = TR.run, v = c.v, key = "v|" + v.i + "|" + c.k, ans = c.p.forms, nat = "";
  var e = findFr(v.i).filter(function(x){ return /verbe/.test(x.type); })[0]; if (e) nat = nativeOf(e);
  trainHead(c.again ? "À revoir" : c.kind === "choose" ? "Choisir la forme" : "Écrire la forme");
  var pre = c.subj + (/'$/.test(c.subj) ? "" : " ") + c.p.refl;
  pre = pre.replace(/^je (me |te |se )?(?=[aeiouyéèêàâîïôûh])/, function(m0, r){ return r ? m0 : "j'"; });
  if (/^j'$/.test(c.subj)) pre = "j'" + c.p.refl;
  tbody.appendChild(el("div", "lswt-card", "<div class='lswt-s' style='margin:0 0 6px'>" + esc(v.i) + " · présent" + (nat || v.en ? " · <span dir='auto'>" + esc(nat || v.en) + "</span>" : "") + "</div><div class='q'>" + esc(pre) + " <span style='border-bottom:2px solid #0c2048;padding:0 18px'>&nbsp;</span></div>"));
  var fb = el("div");
  function result(right, almost, yours){
    fb.innerHTML = right ? "<p class='lswt-good'>Bravo ! <b>" + esc(pre + ans[0]) + "</b></p>"
      : "<p class='lswt-bad'>" + (almost ? "Presque : attention aux accents." : "La bonne forme :") + " <b>" + esc(pre + ans[0]) + "</b></p>"
        + (yours ? "<table class='lswt-cmp'><tr><td>Votre réponse</td><td>" + esc(yours) + "</td></tr><tr><td>Bonne réponse</td><td><b>" + diffHtml(yours, ans[0]) + "</b></td></tr></table>" : "")
        + "<p class='lswt-s'>" + esc(v.i) + " au présent : " + esc((v.pres || []).join(", ")) + "</p>";
    var nx = el("div", "lswt-row", "<button type='button' class='lswt-ok'>Suivant</button>"); tbody.appendChild(nx);
    var b = nx.querySelector("button"); b.onclick = function(){ trainNext(right, key, c); }; setTimeout(function(){ b.focus(); }, 30);
    loadAudio().then(function(){ playWord({fr:ans[0]}); });
  }
  if (c.kind === "choose"){
    var opts = [], seen = {};
    (v.pres || []).forEach(function(r){ var p = rowParts(r); if (p && !seen[p.forms[0]]){ seen[p.forms[0]] = 1; opts.push(p.forms[0]); } });
    if (opts.indexOf(ans[0]) < 0) opts.push(ans[0]);
    opts = shuffle(opts.filter(function(o){ return o !== ans[0]; })).slice(0, 3).concat([ans[0]]); shuffle(opts);
    var box = el("div", "lswt-opts"), done = false;
    opts.forEach(function(o){ var b = el("button", "", esc(o)); b.type = "button"; b.onclick = function(){
      if (done) return; done = true; var right = ans.indexOf(o) >= 0;
      box.querySelectorAll("button").forEach(function(x){ if (ans.indexOf(x.textContent) >= 0) x.className = "ok"; else if (x === b) x.className = "ko"; });
      result(right, false, null); }; box.appendChild(b); });
    tbody.appendChild(box); tbody.appendChild(fb); return;
  }
  var inp = el("input", "lswt-in"); inp.placeholder = "La forme du verbe…"; inp.setAttribute("autocomplete", "off"); inp.setAttribute("autocapitalize", "off"); inp.setAttribute("spellcheck", "false");
  tbody.appendChild(inp); tbody.appendChild(accentBar(inp));
  var row = el("div", "lswt-row"); row.innerHTML = "<button type='button' class='lswt-no'>Je ne sais pas</button><button type='button' class='lswt-ok'>Vérifier</button>";
  tbody.appendChild(row); tbody.appendChild(fb);
  setTimeout(function(){ inp.focus(); }, 30);
  var done = false;
  function check(giveUp){
    if (done) return; var raw = inp.value.trim(); if (!raw && !giveUp) return; done = true; row.remove(); inp.disabled = true;
    var v2 = norm(raw), p = norm(pre); if (p && v2.indexOf(p) === 0) v2 = v2.slice(p.length).trim();
    v2 = v2.replace(/^(je |j'|tu |il |elle |on |nous |vous |ils |elles )((me |te |se |nous |vous |m'|t'|s'))?/, "");
    var right = ans.some(function(a){ return norm(a) === v2; }), almost = !right && v2 && ans.some(function(a){ return stripAcc(a) === stripAcc(v2); });
    result(right, almost, giveUp && !raw ? null : v2);
  }
  row.querySelector(".lswt-ok").onclick = function(){ check(false); };
  row.querySelector(".lswt-no").onclick = function(){ check(true); };
  inp.onkeydown = function(e){ if (e.key === "Enter") check(false); };
}
/* numbers */
var NU = ["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf"], NT = ["","","vingt","trente","quarante","cinquante","soixante"];
function numFr(n){
  if (n < 20) return NU[n];
  var d = Math.floor(n / 10), r = n % 10;
  if (d < 7) return NT[d] + (r === 0 ? "" : r === 1 ? " et un" : "-" + NU[r]);
  if (d === 7) return "soixante" + (r === 1 ? " et onze" : "-" + NU[10 + r]);
  if (d === 8) return r === 0 ? "quatre-vingts" : "quatre-vingt-" + NU[r];
  return "quatre-vingt-" + NU[10 + r];
}
var NUM_RANGES = [[20, "0 à 20"], [69, "0 à 69"]];
function trainNumsHome(){
  tbody.appendChild(el("div", "lswt-h", "Les nombres"));
  tbody.appendChild(el("p", "lswt-s", "Les nombres vus dans le cours. Écoutez et écrivez en chiffres, écrivez en lettres, ou choisissez ce que vous entendez. (Numbers from the course: listen and type the digits, write the word, or choose what you hear.)"));
  var chips = el("div", "lswt-sug");
  NUM_RANGES.forEach(function(r){ var b = el("button", TR.nmax === r[0] ? "on" : "", esc(r[1])); b.type = "button"; b.onclick = function(){ TR.nmax = r[0]; renderTrain(); }; chips.appendChild(b); });
  tbody.appendChild(chips);
  var go = el("button", "lswt-cta", "<b>Commencer</b><span>10 questions</span>"); go.type = "button";
  go.onclick = function(){ startNums(); }; tbody.appendChild(go);
}
function startNums(){
  tbody.innerHTML = "<p class='lswt-s'>Chargement de l'audio…</p>";
  loadAudio().then(function(){
    var all = []; for (var n = 0; n <= TR.nmax; n++) all.push(n);
    var withAudio = all.filter(function(n){ return AUD && AUD[numFr(n)]; });
    var kinds = ["hear", "write", "choose"], pick = weightedPick(all, function(n){ return "n|" + n; }, 10);
    var items = pick.map(function(n, i){ var k = kinds[i % 3]; if (k !== "write" && withAudio.indexOf(n) < 0) k = "write"; return {n:n, kind:k}; });
    TR.run = {type:"nums", items:shuffle(items), i:0, ok:0}; renderTrain();
  });
}
function numNear(n){
  var c = [n + 1, n - 1, n + 10, n - 10, (n % 10) * 10 + Math.floor(n / 10)];
  if (n >= 11 && n <= 16) c.push((n - 10) * 10); if (n % 10 === 0 && n >= 20 && n <= 60) c.push(n / 10 + 10);
  var out = {}; c.forEach(function(x){ if (x >= 0 && x <= Math.max(TR.nmax, 20) && x !== n) out[x] = 1; });
  return shuffle(Object.keys(out).map(Number)).slice(0, 3);
}
function numItem(it){
  var n = it.n, fr = numFr(n), key = "n|" + n, fb = el("div");
  var title = {hear:"Écouter et écrire en chiffres", write:"Écrire en lettres", choose:"Écouter et choisir"}[it.kind];
  trainHead(it.again ? "À revoir" : title);
  function say(){ playWord({fr:fr}); }
  function result(right, msg){
    fb.innerHTML = (right ? "<p class='lswt-good'>Bravo ! " : "<p class='lswt-bad'>" + (msg || "La réponse :") + " ") + "<b>" + n + " = " + esc(fr) + "</b></p>";
    var nx = el("div", "lswt-row", "<button type='button' class='lswt-ok'>Suivant</button>"); tbody.appendChild(nx);
    var b = nx.querySelector("button"); b.onclick = function(){ trainNext(right, key, it); }; setTimeout(function(){ b.focus(); }, 30);
    say();
  }
  if (it.kind === "write"){
    tbody.appendChild(el("div", "lswt-card", "<div class='q' style='font-size:40px'>" + n + "</div><div class='lswt-s'>Écrivez ce nombre en lettres. (Write this number in words.)</div>"));
  } else {
    var card = el("div", "lswt-card", "<div class='q'>&#9654; Écouter</div><div class='lswt-s'>Touchez pour réécouter</div>"); card.onclick = say; tbody.appendChild(card); setTimeout(say, 200);
  }
  if (it.kind === "choose"){
    var opts = shuffle(numNear(n).concat([n])), box = el("div", "lswt-opts"), done = false;
    opts.forEach(function(o){ var b = el("button", "", String(o)); b.type = "button"; b.onclick = function(){
      if (done) return; done = true; var right = o === n;
      box.querySelectorAll("button").forEach(function(x){ if (+x.textContent === n) x.className = "ok"; else if (x === b) x.className = "ko"; });
      result(right); }; box.appendChild(b); });
    tbody.appendChild(box); tbody.appendChild(fb); return;
  }
  var inp = el("input", "lswt-in"); inp.setAttribute("autocomplete", "off"); inp.setAttribute("autocapitalize", "off"); inp.setAttribute("spellcheck", "false");
  if (it.kind === "hear"){ inp.inputMode = "numeric"; inp.placeholder = "En chiffres : 23"; } else inp.placeholder = "En lettres : vingt-trois";
  tbody.appendChild(inp); if (it.kind === "write") tbody.appendChild(accentBar(inp));
  var row = el("div", "lswt-row"); row.innerHTML = "<button type='button' class='lswt-no'>Je ne sais pas</button><button type='button' class='lswt-ok'>Vérifier</button>";
  tbody.appendChild(row); tbody.appendChild(fb); setTimeout(function(){ inp.focus(); }, 30);
  var done = false;
  function check(giveUp){
    if (done) return; var raw = inp.value.trim(); if (!raw && !giveUp) return; done = true; row.remove(); inp.disabled = true;
    if (it.kind === "hear") return result(raw.replace(/\s/g, "") === String(n));
    var y = norm(raw).replace(/\s+/g, " "), a = norm(fr);
    if (y === a || y === a.replace(/ /g, "-")) return result(true);
    var loose = function(s){ return stripAcc(s).replace(/[- ]+/g, ""); };
    result(false, raw && loose(y) === loose(a) ? "Presque : vérifiez les traits d'union (-), « et » et les accents." : raw ? "Pas tout à fait :" : "La réponse :");
  }
  row.querySelector(".lswt-ok").onclick = function(){ check(false); };
  row.querySelector(".lswt-no").onclick = function(){ check(true); };
  inp.onkeydown = function(e){ if (e.key === "Enter") check(false); };
}

/* ---------- inside lessons: double-click / press and hold a French word ---------- */
var IFR_CSS = ".lswt-pop{position:absolute;z-index:9999;max-width:300px;min-width:230px;box-sizing:border-box;background:#fff;border:1px solid #cfd6e4;border-radius:12px;box-shadow:0 10px 30px rgba(12,32,72,.22);padding:10px 12px;font:15px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2433}"
+ ".lswt-pop .f{font-weight:700;color:#0c2048;font-size:17px}.lswt-pop .t{font-size:12px;color:#7a8396;margin-left:6px}.lswt-pop .l{font-size:13px;color:#5a6478}.lswt-pop .n{font-weight:600}.lswt-pop .row{display:flex;gap:6px;margin-top:8px}"
+ ".lswt-pop button{white-space:nowrap;border:0;border-radius:8px;padding:6px 10px;font:700 13px/1 inherit;font-family:inherit;cursor:pointer}.lswt-pop .a{background:#e63946;color:#fff}.lswt-pop .a[disabled]{background:#c9d0dd}.lswt-pop .c{background:#f1f3f8;color:#1d2433}"
+ ".lswt-pop .lswt-langs{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.lswt-pop .lswt-s{font-size:12px;color:#7a8396}"
+ "@media (pointer:coarse){.fr,.tl,button.opt,.model{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}} .fr{cursor:help}";
var WORD_RE = /[A-Za-zÀ-ÖØ-öø-ÿœŒæÆ'’-]/;
var SKIP = "span.ipa, button.play, textarea, input, select, .lswt-pop";
var FR_ZONES = ".fr, .tl, .model, button.opt, [lang=fr]";

function wordAt(doc, x, y, target){
  // Find the word under the point by measuring each word of the text nodes in the pressed element.
  // (Works even where text selection is turned off for phones.)
  var root = (target && target.nodeType === 1 ? target : doc.elementFromPoint(x, y));
  if (!root) return null;
  var tw = doc.createTreeWalker(root, 4, null), node, re = /[A-Za-zÀ-ÖØ-öø-ÿœŒæÆ0-9'’-]+/g, rg = doc.createRange();
  while ((node = tw.nextNode())){
    if (node.parentNode && node.parentNode.closest && node.parentNode.closest(SKIP)) continue;
    var t = node.data, m; re.lastIndex = 0;
    while ((m = re.exec(t))){
      rg.setStart(node, m.index); rg.setEnd(node, m.index + m[0].length);
      var rs = rg.getClientRects();
      for (var i = 0; i < rs.length; i++){ var b = rs[i];
        if (x >= b.left - 2 && x <= b.right + 2 && y >= b.top - 2 && y <= b.bottom + 2){
          var tok = m[0].replace(/’/g, "'").replace(/^[-']+|-+$/g, "");
          if (!tok || /^[0-9]+$/.test(tok)) return null;
          // which part of the word was pressed (for m'appelle)
          var rel = 0, w0 = b.width / Math.max(1, m[0].length); rel = Math.max(0, Math.floor((x - b.left) / (w0 || 1)));
          var full = (node.parentNode && node.parentNode.textContent) || t;
          var frEl = node.parentNode && node.parentNode.closest ? node.parentNode.closest(".fr") : null;
          return {tok:tok, rel:rel, rect:b, ctx:full.trim().slice(0, 160), el:frEl};
        }
      }
    }
  }
  return null;
}
function candidates(tok, rel){
  var lc = norm(tok), out = [lc];
  // elision: m'appelle -> "m'" or "appelle" depending on where the student pressed
  var ap = lc.indexOf("'");
  if (ap > 0 && ap < lc.length - 1){
    var a = lc.slice(0, ap + 1), b = lc.slice(ap + 1);
    if (rel <= ap) out.push(a, b); else out.push(b, a);
  }
  lc.split("-").forEach(function(p){ if (p && out.indexOf(p) < 0) out.push(p); });
  return out;
}
function lookupWord(tok, rel){
  return loadDict().then(function(){
    var c = candidates(tok, rel);
    for (var i = 0; i < c.length; i++){ var h = findFr(c[i]); if (h.length) return {word:c[i], hits:h}; }
    return {word:c[c.length > 1 && c[0].indexOf("'") > 0 ? 1 : 0], hits:[]};
  });
}
function popup(doc, info){
  var win = doc.defaultView; closePop(doc);
  var p = doc.createElement("div"); p.className = "lswt-pop"; p.innerHTML = "<div class='l'>…</div>";
  doc.body.appendChild(p);
  function place(){
    var r = info.rect, sx = win.scrollX || 0, sy = win.scrollY || 0, w = p.offsetWidth, h = p.offsetHeight;
    var left = Math.max(8, Math.min(r.left + sx, sx + doc.documentElement.clientWidth - w - 8));
    var top = r.bottom + sy + 8; if (r.bottom + h + 16 > win.innerHeight) top = r.top + sy - h - 8;
    p.style.left = left + "px"; p.style.top = Math.max(sy + 4, top) + "px";
  }
  place();
  if (!LANG_SET){ chooser(doc, p, function(){ popup(doc, info); }); p.querySelectorAll(".lswt-langs button").forEach(function(b){ b.className = "c"; }); place(); return; }
  (info.phrase ? lookupPhrase(info.tok) : lookupWord(info.tok, info.rel)).then(function(res){
    if (!p.parentNode) return;
    if (!res.hits.length && info.quiet && !(C.live && C.logged)){ closePop(doc); return; }
    if (res.parts){ renderParts(doc, p, res, info); place(); return; }
    var e = res.hits[0], html;
    if (e){
      var nat = nativeOf(e);
      html = "<div><span class='f'>" + esc(e.fr) + "</span><span class='t'>" + esc(e.type) + "</span></div>"
        + (e.lemma && norm(e.lemma) !== norm(e.fr) ? "<div class='l'>de : " + esc(e.lemma) + "</div>" : "")
        + (nat ? "<div class='n' dir='auto'>" + esc(nat) + "</div>" : "") + "<div>" + esc(e.en) + "</div>";
      if (res.hits.length > 1) html += res.hits.slice(1, 3).map(function(o){ return "<div class='l'>ou : " + esc(o.en) + "</div>"; }).join("");
    } else {
      html = "<div><span class='f'>" + esc(res.word) + "</span></div><div class='l nt'>" + (C.live && C.logged ? "Traduction automatique…" : "Ce mot n'est pas encore dans le dictionnaire du cours.") + "</div>";
    }
    var fr = e ? e.fr : res.word, added = has(fr);
    html += "<div class='row'><button type='button' class='a'" + (added ? " disabled" : "") + ">" + (added ? "Dans mes mots" : "+ Ajouter à mes mots") + "</button>" + "<button type='button' class='c l'>Écouter</button>" + "<button type='button' class='c x'>Fermer</button></div>";
    p.innerHTML = html; place();
    var data = e ? {fr:e.fr, type:e.type, en:e.en, nat:nativeOf(e), ex:info.ctx} : {fr:res.word, type:"", en:"", ex:info.ctx};
    p.querySelector(".c.x").onclick = function(ev){ ev.stopPropagation(); closePop(doc); };
    var lb = p.querySelector(".c.l"); if (lb) lb.onclick = function(ev){ ev.stopPropagation();
      loadAudio().then(function(){ if (playWord({fr:fr})) return; var t = info.el; if (t){ closePop(doc); t.dispatchEvent(new doc.defaultView.MouseEvent("click", {bubbles:true, cancelable:true})); } else lb.style.display = "none"; }); };
    p.querySelector(".a").onclick = function(ev){ ev.stopPropagation(); var b = this; b.disabled = true; addWord(data).then(function(){ closePop(doc); toast("Ajouté à mes mots"); }); };
    if (!e && C.live && C.logged){
      live(res.word, "fr", LANG).then(function(t){ var nt = p.querySelector(".nt"); if (!nt) return; nt.className = ""; nt.textContent = (t && norm(t) !== norm(res.word)) ? t : "Pas de traduction trouvée."; data.en = LANG === "en" ? t : ""; data.nat = LANG === "en" ? "" : t; place(); })
        .catch(function(){ var nt = p.querySelector(".nt"); if (nt) nt.textContent = "La traduction automatique ne répond pas."; });
    }
  });
}
function lookupPhrase(t){
  return loadDict().then(function(){
    var h = findFr(t); if (h.length) return {word:t, hits:h};
    var parts = [];
    (norm(t).match(/[a-zà-ÿœ'-]+/g) || []).forEach(function(w){
      var c = candidates(w, 99), e = null;
      for (var i = 0; i < c.length && !e; i++){ var x = findFr(c[i]); if (x.length) e = x[0]; }
      parts.push({w:w, e:e});
    });
    return {word:t, hits:[], parts:parts};
  });
}
function renderParts(doc, p, res, info){
  var rows = res.parts.map(function(x){ var e = x.e; return "<div><span class='f' style='font-size:15px'>" + esc(x.w) + "</span> " + (e ? (nativeOf(e) ? "<span class='n' dir='auto'>" + esc(nativeOf(e)) + "</span> · " : "") + "<span class='l'>" + esc(e.en) + "</span>" : "<span class='l'>?</span>") + "</div>"; }).join("");
  p.innerHTML = "<div class='l'>« " + esc(res.word) + " »</div>" + rows + (C.live && C.logged ? "<div class='nt l'>Traduction automatique…</div>" : "")
    + "<div class='row'><button type='button' class='a'>+ Ajouter à mes mots</button><button type='button' class='c x'>Fermer</button></div>";
  var data = {fr:res.word, type:"expression", en:"", ex:info.ctx};
  p.querySelector(".c.x").onclick = function(ev){ ev.stopPropagation(); closePop(doc); };
  p.querySelector(".a").onclick = function(ev){ ev.stopPropagation(); var b = this; b.disabled = true; addWord(data).then(function(){ closePop(doc); toast("Ajouté à mes mots"); }); };
  if (C.live && C.logged) live(res.word, "fr", LANG).then(function(t){ var nt = p.querySelector(".nt"); if (nt){ nt.className = "n"; nt.textContent = t; } if (LANG === "en") data.en = t; else data.nat = t; }).catch(function(){ var nt = p.querySelector(".nt"); if (nt) nt.remove(); });
}
function closePop(doc){ var o = doc.querySelector(".lswt-pop"); if (o) o.remove(); }

function hookFrame(f){
  if (f.__lswt) return;
  function attach(){
    var doc; try { doc = f.contentDocument; } catch(e){ return; }
    if (!doc || !doc.body || doc.__lswt) return; doc.__lswt = 1; f.__lswt = 1;
    var st = doc.createElement("style"); st.textContent = IFR_CSS; doc.head.appendChild(st);
    var win = doc.defaultView, coarse = win.matchMedia && win.matchMedia("(pointer:coarse)").matches;
    function allowed(t){ return t && t.closest && !t.closest(SKIP) && !!t.closest(FR_ZONES); }
    function at(x, y, target){ if (!allowed(target)) return null; return wordAt(doc, x, y, target); }
    // A click (or tap) on a French word shows its translation. The sound icon after the word
    // (and buttons such as Écouter) still play the audio, as Noussair asked.
    function onIcon(fr, x, y){
      var rs = fr.getClientRects(); if (!rs.length) return false; var r = rs[rs.length - 1];
      var fs = parseFloat(win.getComputedStyle(fr).fontSize) || 16;
      return x >= r.right - fs * 1.25 && x <= r.right + 4 && y >= r.top - 3 && y <= r.bottom + 3;
    }
    doc.addEventListener("click", function(e){
      if (e.target.closest && e.target.closest(".lswt-pop")) return;
      closePop(doc);
      if (!e.isTrusted || fired) return;
      var sel = ""; try { sel = String(win.getSelection() || "").trim(); } catch(_){}
      if (sel && !coarse) return; // a text selection is handled on mouseup
      var fr = e.target.closest && e.target.closest(".fr");
      if (!fr || e.target.closest("button, a, label")) return;
      if (onIcon(fr, e.clientX, e.clientY)) return; // let the lesson play the audio
      e.stopImmediatePropagation(); e.preventDefault();
      var w = wordAt(doc, e.clientX, e.clientY, e.target); if (w) popup(doc, w);
    }, true);
    // Double-click anywhere in the lesson (also titles and instructions): shown when the word is in the dictionary.
    doc.addEventListener("dblclick", function(e){
      if (!e.target.closest || e.target.closest(SKIP)) return;
      var w = wordAt(doc, e.clientX, e.clientY, e.target); if (!w) return;
      e.preventDefault(); try { win.getSelection().removeAllRanges(); } catch(_){}
      w.quiet = !allowed(e.target); popup(doc, w);
    }, true);
    // Select one or more words with the mouse: translation of the selection.
    doc.addEventListener("mouseup", function(e){
      if (coarse || e.button !== 0 || (e.target.closest && e.target.closest(".lswt-pop, " + SKIP))) return;
      setTimeout(function(){
        var s = win.getSelection(); if (!s || s.isCollapsed) return;
        var t = String(s).replace(/\s+/g, " ").trim(); if (!t || t.length > 80 || !/[A-Za-zÀ-ÿœ]/.test(t)) return;
        var r = s.getRangeAt(0), box = r.getBoundingClientRect();
        var anc = r.commonAncestorContainer; anc = anc.nodeType === 1 ? anc : anc.parentNode;
        if (anc.closest && anc.closest(SKIP)) return;
        var info = {tok:t.replace(/[.,;:!?«»"()]+$/g, "").replace(/^[«"(]+/, ""), rel:0, rect:box, ctx:(anc.textContent || "").trim().slice(0, 160), el:anc.closest ? anc.closest(".fr") : null, quiet:!allowed(anc), sel:true};
        if (/\s/.test(info.tok)) info.phrase = true;
        popup(doc, info);
      }, 10);
    }, true);
    // Phone: press and hold a word works too.
    var tt = null, sx = 0, sy = 0, fired = false;
    doc.addEventListener("touchstart", function(e){
      if (e.touches.length !== 1) return; var t = e.touches[0]; sx = t.clientX; sy = t.clientY; fired = false;
      var target = e.target; clearTimeout(tt);
      tt = setTimeout(function(){ if (!target.closest || target.closest(SKIP)) return; var w = wordAt(doc, sx, sy, target); if (w){ fired = true; w.quiet = !allowed(target); popup(doc, w); if (navigator.vibrate) try { navigator.vibrate(15); } catch(_){} } }, 480);
    }, {passive:true, capture:true});
    doc.addEventListener("touchmove", function(e){ var t = e.touches[0]; if (Math.abs(t.clientX - sx) > 10 || Math.abs(t.clientY - sy) > 10) clearTimeout(tt); }, {passive:true, capture:true});
    doc.addEventListener("touchend", function(e){ clearTimeout(tt); if (fired){ e.preventDefault(); setTimeout(function(){ fired = false; }, 400); } }, {passive:false, capture:true});
    doc.addEventListener("contextmenu", function(e){ if (fired || (coarse && allowed(e.target) && e.target.closest(".fr,.tl,button.opt,.model"))) e.preventDefault(); }, true);
    doc.addEventListener("scroll", function(){ closePop(doc); }, true);
  }
  f.addEventListener("load", attach);
  if (f.contentDocument && f.contentDocument.readyState === "complete") attach();
  else { var n = 0, iv = setInterval(function(){ try { if (f.contentDocument && f.contentDocument.readyState === "complete"){ attach(); clearInterval(iv); } } catch(e){ clearInterval(iv); } if (++n > 60) clearInterval(iv); }, 250); }
}
function scanFrames(){ document.querySelectorAll("#ls-lesson iframe, iframe[data-ls-lesson]").forEach(hookFrame); }

function bubble(html, actions){
  var old = document.querySelector(".lswt-tip"); if (old) old.remove();
  var b = el("div", "lswt-tip", html); var row = el("div", "lswt-row");
  actions.forEach(function(a){ var x = el("button", a[2] || "lswt-no", esc(a[0])); x.type = "button"; x.onclick = function(){ b.remove(); a[1] && a[1](); }; row.appendChild(x); });
  b.appendChild(row); document.body.appendChild(b); return b;
}
var TOUR_TX = {
en:{n:"Step", next:"Next", skip:"Skip", done:"Finish", s:[
 ["Translate a word", "{clk} a French word to see its translation in your language, then press « + Ajouter » to keep it in « Mes mots »."],
 ["Listen", "The sound icon at the end of a sentence plays the pronunciation."],
 ["Traduire", "Look up a word in your language or in French, find your saved words, and use « Apprendre mes mots » to practise them: cards, matching, listening, writing."],
 ["Conjuguer", "Every tense of any verb. Type aller, suis or to go."],
 ["Avoir or être?", "Each verb shows its auxiliary: avoir or être. You will need it for the past tense (passé composé): j'ai mangé, je suis allé."],
 ["Tenses for the TCF and TEF", "These 4 tenses are the ones you need most for the TCF and the TEF. « Autres temps + » shows the tenses of higher levels. Don't worry: the lessons teach them step by step."],
 ["S'entraîner", "Practise the course verbs and the numbers whenever you want."]], tap:"Tap", click:"Click", x:{"next": ["Next lesson", "The next lesson opens when you pass this one: answer at least 80% of the lesson questions."], "tr": [["Look up a word", "Type a word in your language or in French."], ["Mes mots", "The words you keep with « + Ajouter » are saved here."], ["Apprendre mes mots", "Practise your saved words a little every day: cards, matching, listening and writing."]], "tp": [["Conjugaison or Nombres", "Choose what you want to practise: verbs or numbers."], ["Which verbs?", "« Cette leçon » uses the verbs of this lesson, « Toutes les leçons » all the verbs you have seen."], ["Commencer", "First you choose the right form, then you type it, and your mistakes come back at the end as « À revoir »."]]}},
ar:{n:"الخطوة", next:"التالي", skip:"تخطٍّ", done:"إنهاء", s:[
 ["ترجمة كلمة", "{clk} على كلمة فرنسية لترى ترجمتها بلغتك، ثم اضغط « + Ajouter » لحفظها في « Mes mots »."],
 ["الاستماع", "أيقونة الصوت في آخر الجملة تُسمعك النطق."],
 ["Traduire", "ابحث عن كلمة بلغتك أو بالفرنسية، وجد كلماتك المحفوظة، واستعمل « Apprendre mes mots » للتدرّب عليها: بطاقات، مطابقة، استماع، كتابة."],
 ["Conjuguer", "كل أزمنة أي فعل. اكتب aller أو suis أو to go."],
 ["Avoir أم être؟", "كل فعل يبيّن فعله المساعد: avoir أو être. ستحتاجه لزمن الماضي (passé composé): j'ai mangé، je suis allé."],
 ["الأزمنة المطلوبة في TCF و TEF", "هذه الأزمنة الأربعة هي الأكثر حاجة في TCF و TEF. « Autres temps + » يعرض أزمنة المستويات الأعلى. لا تقلق: الدروس تعلّمها لك خطوة بخطوة."],
 ["S'entraîner", "تدرّب على أفعال الدروس وعلى الأعداد متى شئت."]], tap:"المس", click:"انقر", x:{"next": ["الدرس التالي", "يُفتح الدرس التالي عندما تنجح في هذا الدرس: أجب عن 80% على الأقل من أسئلة الدرس."], "tr": [["ابحث عن كلمة", "اكتب كلمة بلغتك أو بالفرنسية."], ["Mes mots", "الكلمات التي تحفظها بـ « + Ajouter » تجدها هنا."], ["Apprendre mes mots", "راجع كلماتك المحفوظة قليلاً كل يوم: بطاقات، مطابقة، استماع وكتابة."]], "tp": [["Conjugaison أو Nombres", "اختر ما تريد التدرّب عليه: الأفعال أو الأعداد."], ["أيّ أفعال؟", "« Cette leçon » أفعال هذا الدرس، و« Toutes les leçons » كل الأفعال التي رأيتها."], ["Commencer", "تختار أولاً الصيغة الصحيحة ثم تكتبها، وتعود أخطاؤك في النهاية تحت « À revoir »."]]}},
es:{n:"Paso", next:"Siguiente", skip:"Saltar", done:"Terminar", s:[
 ["Traducir una palabra", "{clk} una palabra francesa para ver su traducción en tu idioma y pulsa « + Ajouter » para guardarla en « Mes mots »."],
 ["Escuchar", "El icono de sonido al final de la frase reproduce la pronunciación."],
 ["Traduire", "Busca una palabra en tu idioma o en francés, encuentra tus palabras guardadas y usa « Apprendre mes mots » para practicarlas: tarjetas, emparejar, escuchar, escribir."],
 ["Conjuguer", "Todos los tiempos de cualquier verbo. Escribe aller, suis o to go."],
 ["¿Avoir o être?", "Cada verbo indica su auxiliar: avoir o être. Lo necesitarás para el pasado (passé composé): j'ai mangé, je suis allé."],
 ["Tiempos para el TCF y el TEF", "Estos 4 tiempos son los que más necesitas para el TCF y el TEF. « Autres temps + » muestra los tiempos de niveles más altos. Tranquilo: las lecciones te los enseñan paso a paso."],
 ["S'entraîner", "Practica los verbos del curso y los números cuando quieras."]], tap:"Toca", click:"Haz clic en", x:{"next": ["Siguiente lección", "La siguiente lección se abre cuando apruebas esta: responde al menos el 80% de las preguntas de la lección."], "tr": [["Buscar una palabra", "Escribe una palabra en tu idioma o en francés."], ["Mes mots", "Las palabras que guardas con « + Ajouter » están aquí."], ["Apprendre mes mots", "Practica tus palabras guardadas un poco cada día: tarjetas, emparejar, escuchar y escribir."]], "tp": [["Conjugaison o Nombres", "Elige qué quieres practicar: verbos o números."], ["¿Qué verbos?", "« Cette leçon » usa los verbos de esta lección, « Toutes les leçons » todos los verbos que has visto."], ["Commencer", "Primero eliges la forma correcta, luego la escribes, y tus errores vuelven al final como « À revoir »."]]}},
fa:{n:"مرحله", next:"بعدی", skip:"رد شدن", done:"پایان", s:[
 ["ترجمه یک کلمه", "روی یک کلمه فرانسوی {clk} تا ترجمه‌اش را به زبان خودتان ببینید، سپس « + Ajouter » را بزنید تا در « Mes mots » ذخیره شود."],
 ["گوش دادن", "آیکون صدا در پایان جمله تلفظ را پخش می‌کند."],
 ["Traduire", "یک کلمه را به زبان خودتان یا به فرانسوی جستجو کنید، کلمات ذخیره‌شده را ببینید و با « Apprendre mes mots » تمرین کنید: کارت، جفت کردن، گوش دادن، نوشتن."],
 ["Conjuguer", "همه زمان‌های هر فعل. بنویسید aller یا suis یا to go."],
 ["Avoir یا être؟", "هر فعل فعل کمکی‌اش را نشان می‌دهد: avoir یا être. برای زمان گذشته (passé composé) به آن نیاز دارید: j'ai mangé، je suis allé."],
 ["زمان‌های لازم برای TCF و TEF", "این ۴ زمان بیشترین کاربرد را در TCF و TEF دارند. « Autres temps + » زمان‌های سطوح بالاتر را نشان می‌دهد. نگران نباشید: درس‌ها آن‌ها را قدم به قدم آموزش می‌دهند."],
 ["S'entraîner", "هر وقت خواستید، فعل‌های دوره و اعداد را تمرین کنید."]], tap:"ضربه بزنید", click:"کلیک کنید", x:{"next": ["درس بعدی", "درس بعدی وقتی باز می‌شود که این درس را قبول شوید: دست‌کم به ۸۰٪ پرسش‌های درس پاسخ دهید."], "tr": [["جستجوی کلمه", "یک کلمه به زبان خودتان یا به فرانسوی بنویسید."], ["Mes mots", "کلماتی که با « + Ajouter » نگه می‌دارید اینجا ذخیره می‌شوند."], ["Apprendre mes mots", "هر روز کمی کلمات ذخیره‌شده را تمرین کنید: کارت، جفت کردن، گوش دادن و نوشتن."]], "tp": [["Conjugaison یا Nombres", "انتخاب کنید چه چیزی را تمرین کنید: فعل‌ها یا اعداد."], ["کدام فعل‌ها؟", "« Cette leçon » فعل‌های همین درس است و « Toutes les leçons » همه فعل‌هایی که دیده‌اید."], ["Commencer", "اول شکل درست را انتخاب می‌کنید، بعد آن را می‌نویسید، و اشتباه‌هایتان در پایان با « À revoir » برمی‌گردند."]]}},
ru:{n:"Шаг", next:"Далее", skip:"Пропустить", done:"Готово", s:[
 ["Перевод слова", "{clk} на французское слово, чтобы увидеть перевод на вашем языке, затем нажмите « + Ajouter », чтобы сохранить его в « Mes mots »."],
 ["Слушать", "Значок звука в конце фразы включает произношение."],
 ["Traduire", "Ищите слово на своём языке или по-французски, находите сохранённые слова и тренируйте их в « Apprendre mes mots »: карточки, пары, аудирование, письмо."],
 ["Conjuguer", "Все времена любого глагола. Введите aller, suis или to go."],
 ["Avoir или être?", "Для каждого глагола указан вспомогательный глагол: avoir или être. Он понадобится для прошедшего времени (passé composé): j'ai mangé, je suis allé."],
 ["Времена для TCF и TEF", "Эти 4 времени нужнее всего на TCF и TEF. « Autres temps + » показывает времена более высоких уровней. Не волнуйтесь: уроки объясняют их постепенно."],
 ["S'entraîner", "Тренируйте глаголы курса и числа, когда захотите."]], tap:"Нажмите", click:"Нажмите", x:{"next": ["Следующий урок", "Следующий урок откроется, когда вы сдадите этот: ответьте хотя бы на 80% вопросов урока."], "tr": [["Найти слово", "Напишите слово на своём языке или по-французски."], ["Mes mots", "Слова, которые вы сохранили кнопкой « + Ajouter », находятся здесь."], ["Apprendre mes mots", "Повторяйте сохранённые слова понемногу каждый день: карточки, пары, аудирование и письмо."]], "tp": [["Conjugaison или Nombres", "Выберите, что тренировать: глаголы или числа."], ["Какие глаголы?", "« Cette leçon » — глаголы этого урока, « Toutes les leçons » — все глаголы, которые вы уже видели."], ["Commencer", "Сначала вы выбираете правильную форму, потом пишете её, а ошибки возвращаются в конце как « À revoir »."]]}},
pt:{n:"Passo", next:"Próximo", skip:"Pular", done:"Concluir", s:[
 ["Traduzir uma palavra", "{clk} uma palavra em francês para ver a tradução no seu idioma e toque em « + Ajouter » para guardá-la em « Mes mots »."],
 ["Ouvir", "O ícone de som no fim da frase toca a pronúncia."],
 ["Traduire", "Procure uma palavra no seu idioma ou em francês, encontre suas palavras salvas e use « Apprendre mes mots » para praticar: cartões, associar, ouvir, escrever."],
 ["Conjuguer", "Todos os tempos de qualquer verbo. Digite aller, suis ou to go."],
 ["Avoir ou être?", "Cada verbo mostra seu auxiliar: avoir ou être. Você vai precisar dele para o passado (passé composé): j'ai mangé, je suis allé."],
 ["Tempos para o TCF e o TEF", "Estes 4 tempos são os que você mais precisa no TCF e no TEF. « Autres temps + » mostra os tempos de níveis mais avançados. Calma: as lições ensinam passo a passo."],
 ["S'entraîner", "Pratique os verbos do curso e os números quando quiser."]], tap:"Toque em", click:"Clique em", x:{"next": ["Próxima lição", "A próxima lição abre quando você passa nesta: responda a pelo menos 80% das perguntas da lição."], "tr": [["Procurar uma palavra", "Escreva uma palavra no seu idioma ou em francês."], ["Mes mots", "As palavras que você guarda com « + Ajouter » ficam aqui."], ["Apprendre mes mots", "Pratique suas palavras guardadas um pouco todos os dias: cartões, associar, ouvir e escrever."]], "tp": [["Conjugaison ou Nombres", "Escolha o que quer praticar: verbos ou números."], ["Quais verbos?", "« Cette leçon » usa os verbos desta lição, « Toutes les leçons » todos os verbos que você já viu."], ["Commencer", "Primeiro você escolhe a forma certa, depois a escreve, e seus erros voltam no fim como « À revoir »."]]}},
zh:{n:"第", next:"下一步", skip:"跳过", done:"完成", s:[
 ["翻译单词", "{clk}一个法语单词，即可看到你的语言的翻译，再点 « + Ajouter » 把它保存到 « Mes mots »。"],
 ["听发音", "句子末尾的声音图标会播放发音。"],
 ["Traduire", "用你的语言或法语查词，查看已保存的单词，并用 « Apprendre mes mots » 练习：卡片、配对、听力、拼写。"],
 ["Conjuguer", "任何动词的所有时态。输入 aller、suis 或 to go。"],
 ["Avoir 还是 être？", "每个动词都会显示它的助动词：avoir 或 être。学习过去时（passé composé）时会用到：j'ai mangé，je suis allé。"],
 ["TCF 和 TEF 需要的时态", "这 4 个时态是 TCF 和 TEF 最需要的。« Autres temps + » 显示更高级别的时态。别担心：课程会一步一步地教你。"],
 ["S'entraîner", "随时练习课程中的动词和数字。"]], tap:"点击", click:"点击", x:{"next": ["下一课", "通过本课后，下一课才会打开：至少答对本课 80% 的题目。"], "tr": [["查单词", "用你的语言或法语输入一个词。"], ["Mes mots", "用 « + Ajouter » 保存的单词都在这里。"], ["Apprendre mes mots", "每天练习一点保存的单词：卡片、配对、听力和书写。"]], "tp": [["Conjugaison 或 Nombres", "选择要练习的内容：动词或数字。"], ["练哪些动词？", "« Cette leçon » 练本课的动词，« Toutes les leçons » 练你学过的所有动词。"], ["Commencer", "先选出正确的形式，再把它写出来；做错的题最后会在 « À revoir » 中再次出现。"]]}}
};
var TOUR_COL = {
en:["The colours in the lessons","Each coloured box has a meaning:",["Règle: the rule to learn","Attention: a common mistake","Examen TCF/TEF: what counts in the exam","Astuce: a tip","Info: information about the lesson"]],
ar:["ألوان الدروس","لكل إطار ملوّن معنى:",["Règle: القاعدة التي تتعلّمها","Attention: خطأ شائع","Examen TCF/TEF: ما يهمّ في الامتحان","Astuce: نصيحة","Info: معلومات عن الدرس"]],
es:["Los colores de las lecciones","Cada recuadro de color tiene un significado:",["Règle: la regla que aprender","Attention: un error frecuente","Examen TCF/TEF: lo que cuenta en el examen","Astuce: un consejo","Info: información sobre la lección"]],
fa:["رنگ‌های درس‌ها","هر کادر رنگی معنایی دارد:",["Règle: قاعده‌ای که یاد می‌گیرید","Attention: یک اشتباه رایج","Examen TCF/TEF: آنچه در آزمون مهم است","Astuce: یک نکته","Info: اطلاعاتی درباره درس"]],
ru:["Цвета в уроках","У каждой цветной рамки своё значение:",["Règle: правило","Attention: частая ошибка","Examen TCF/TEF: что важно на экзамене","Astuce: совет","Info: информация об уроке"]],
pt:["As cores das lições","Cada caixa colorida tem um significado:",["Règle: a regra a aprender","Attention: um erro comum","Examen TCF/TEF: o que conta no exame","Astuce: uma dica","Info: informações sobre a lição"]],
zh:["课程中的颜色","每种颜色的框都有含义：",["Règle：要学的规则","Attention：常见错误","Examen TCF/TEF：考试中的要点","Astuce：小技巧","Info：关于本课的信息"]]
};
var TOUR_KEY = "linguasolo:tour", TOURS = C.tours || (C.tourDone ? ["lesson"] : []);
function tkey(k){ return k === "lesson" ? TOUR_KEY : TOUR_KEY + "-" + k; }
function tourSeen(k){ if (TOURS.indexOf(k) >= 0) return true; try { return !!localStorage.getItem(tkey(k)); } catch(e){ return true; } }
function tourDone(k){ try { localStorage.setItem(tkey(k), "1"); } catch(e){} if (TOURS.indexOf(k) < 0) TOURS.push(k); if (C.logged) req("POST", "/prefs", {tour:k}).catch(function(){}); }
function lessonFrame(){ return document.querySelector("#ls-lesson iframe, iframe[data-ls-lesson]"); }
function tourWord(){
  var f = lessonFrame(), d; try { d = f && f.contentDocument; } catch(e){ return null; }
  if (!d) return null;
  var list = d.querySelectorAll(".fr"), fr = f.getBoundingClientRect();
  for (var i = 0; i < list.length; i++){ var r = list[i].getBoundingClientRect();
    if (r.width > 20 && r.height && r.top >= 0 && fr.top + r.bottom < window.innerHeight - 140 && fr.top + r.top > 40) return {el:list[i], frame:f}; }
  for (i = 0; i < list.length; i++) if (list[i].getClientRects().length) return {el:list[i], frame:f};
  return null;
}
function colourBox(){
  var f = lessonFrame(), d; try { d = f.contentDocument; } catch(e){ return null; }
  var h = [].slice.call(d.querySelectorAll("h2,h3")).filter(function(x){ return /couleurs/i.test(x.textContent); })[0];
  var root = h && h.parentElement && h.parentElement.querySelector(".rule") ? h.parentElement : d.body;
  var all = [].slice.call(root.querySelectorAll(".rule,.mistake,.tcf,.tip,.info")).filter(function(x){ return x.getClientRects().length && !x.parentElement.closest(".rule,.mistake,.tcf,.tip,.info"); });
  if (!all.length) return null;
  var first = all[0], out = [first];
  for (var i = 1; i < all.length && out.length < 5; i++) if (all[i].parentElement === first.parentElement) out.push(all[i]);
  return out;
}
function topCover(d){ // height of sticky/fixed bars at the top of the lesson (they hide what is scrolled under them)
  var h = 0, w = d.defaultView;
  [].slice.call(d.querySelectorAll("body *")).slice(0, 400).forEach(function(e){ var p = w.getComputedStyle(e).position; if (p !== "sticky" && p !== "fixed") return; var r = e.getBoundingClientRect(); if (r.top <= 4 && r.height < w.innerHeight / 2 && r.width > w.innerWidth / 2) h = Math.max(h, r.bottom); });
  return h;
}
function firstHint(){
  if (tourSeen("lesson") || document.querySelector(".lswt-tour")) return;
  var touch = window.matchMedia("(pointer:coarse)").matches, phone = window.matchMedia("(max-width:900px)").matches;
  var L = TOUR_TX[LANG] || TOUR_TX.en, S = L.s, LC = TOUR_COL[LANG] || TOUR_COL.en, rtl = LANG === "ar" || LANG === "fa";
  var W = tourWord(), clk = touch ? L.tap : L.click, steps = [];
  function txt(k){ return esc(S[k][1]).replace("{clk}", esc(clk)); }
  if (W){
    steps.push({word:"text", t:S[0][0], h:txt(0)});
    steps.push({word:"icon", t:S[1][0], h:txt(1)});
    var CB = colourBox();
    if (CB){ var sw = [["#fff8e1","#e0a500"],["#ffe8ea","#c62f3b"],["#e3f3fd","#2b9bd8"],["#f1ecfb","#7c5cc4"],["#eaf7ee","#2e9e5b"]];
      steps.push({box:CB, t:LC[0], h:esc(LC[1]) + "<div style='margin-top:6px'>" + LC[2].map(function(x, k){ return "<div style='display:flex;align-items:center;gap:8px;margin:3px 0'><span style='flex:none;width:22px;height:16px;border-radius:4px;background:" + sw[k][0] + ";border-left:4px solid " + sw[k][1] + "'></span><span dir='auto'>" + esc(x) + "</span></div>"; }).join("") + "</div>"}); }
  }
  steps.push({btn:btn, t:S[2][0], h:txt(2)});
  steps.push({btn:cbtn, t:S[3][0], h:txt(3)});
  steps.push({pre:function(){ cState.q = "aller"; cState.v = null; cState.t = "pres"; cState.more = false; openConj(); return loadConj().then(function(){ return new Promise(function(r){ setTimeout(r, 120); }); }); },
    find:function(){ return cpanel.querySelector(".lswt-aux"); }, inPanel:1, t:S[4][0], h:txt(4)});
  steps.push({find:function(){ return cpanel.querySelector(".lswt-tch"); }, inPanel:1, t:S[5][0], h:txt(5)});
  steps.push({pre:function(){ closeConj(); dock.style.display = ""; }, btn:tbtn, t:S[6][0], h:txt(6)});
  steps.push({find:nextLessonEl, scroll:1, hideDock:1, t:L.x.next[0], h:esc(L.x.next[1])});
  runTour(steps, {L:L, W:W, delay:W ? 350 : 0, end:function(){ if (cpanel && cpanel.classList.contains("open")){ closeConj(); dock.style.display = ""; } tourDone("lesson"); }});
}
function nextLessonEl(){
  var vis = function(e){ var r = e && e.getBoundingClientRect(); return r && r.width > 0 && r.height > 0; };
  var items = [].slice.call(document.querySelectorAll("a.tutor-learning-nav-item")), here = location.pathname.replace(/\/$/, "");
  for (var i = 0; i < items.length - 1; i++){ var hp = (items[i].getAttribute("href") || "").replace(/^https?:\/\/[^\/]+/, "").replace(/\/?(\?.*)?$/, ""); if (hp === here && vis(items[i + 1])) return items[i + 1]; }
  var nb = [].slice.call(document.querySelectorAll("a.tutor-btn, a[rel=next]")).filter(function(a){ return /^\s*(Next|Suivant)/i.test(a.textContent) && vis(a); })[0];
  return nb || null;
}
function toolTour(kind){
  if (tourSeen(kind) || document.querySelector(".lswt-tour") || !LANG_SET) return;
  var L = TOUR_TX[LANG] || TOUR_TX.en, X = L.x, steps = [], pnl = kind === "tr" ? panel : tpanel;
  if (kind === "tr"){
    show("find");
    steps.push({find:function(){ return panel.querySelector(".lswt-in"); }, inPanel:1, panel:panel, t:X.tr[0][0], h:esc(X.tr[0][1])});
    steps.push({find:function(){ return panel.querySelector(".lswt-tabs [data-t=list]"); }, inPanel:1, panel:panel, t:X.tr[1][0], h:esc(X.tr[1][1])});
    steps.push({find:function(){ return panel.querySelector(".lswt-cta") || panel.querySelector(".lswt-tabs [data-t=rev]"); }, inPanel:1, panel:panel, t:X.tr[2][0], h:esc(X.tr[2][1])});
  } else {
    steps.push({find:function(){ return tpanel.querySelector(".lswt-tabs"); }, inPanel:1, panel:tpanel, t:X.tp[0][0], h:esc(X.tp[0][1])});
    steps.push({find:function(){ return tpanel.querySelector(".lswt-sug"); }, inPanel:1, panel:tpanel, t:X.tp[1][0], h:esc(X.tp[1][1])});
    steps.push({find:function(){ return tpanel.querySelector(".lswt-cta"); }, inPanel:1, panel:tpanel, t:X.tp[2][0], h:esc(X.tp[2][1])});
  }
  var n = 0, w = setInterval(function(){ n++;
    if (!pnl.classList.contains("open")){ clearInterval(w); return; }
    if (steps.every(function(st){ return st.find(); }) || n > 20){ clearInterval(w);
      if (n > 20) steps = steps.filter(function(st){ return st.find(); }); if (!steps.length) return;
      runTour(steps, {L:L, end:function(){ tourDone(kind); }}); } }, 150);
}
function runTour(steps, opt){
  var L = opt.L, phone = window.matchMedia("(max-width:900px)").matches, W = opt.W, rtl = LANG === "ar" || LANG === "fa";
  var i = 0, ring = el("div", "lswt-ring"), box = el("div", "lswt-tour"), shade = el("div", "lswt-shade");
  box.dir = rtl ? "rtl" : "ltr"; document.body.appendChild(shade); document.body.appendChild(ring); document.body.appendChild(box);
  function end(){ ring.remove(); box.remove(); shade.remove(); window.removeEventListener("resize", draw); window.removeEventListener("scroll", redraw, true); try { W && W.frame.contentWindow.removeEventListener("scroll", redraw); } catch(e){} dock.style.visibility = ""; if (opt.end) opt.end(); }
  function go(k){ i = k; var s = steps[i]; dock.style.visibility = phone && s.hideDock ? "hidden" : ""; if (s.scroll){ var se = s.find && s.find(); if (se) se.scrollIntoView({block:"center"}); } if (s.box){ s.box[0].scrollIntoView({block:"start"}); var fwin = W.frame.contentWindow, fr0 = W.frame.getBoundingClientRect();
      if (fr0.top < 0) window.scrollBy(0, fr0.top - 8);
      try { fwin.scrollBy(0, -(topCover(W.frame.contentDocument) + 18)); } catch(e){}
      return setTimeout(draw, 350); } if (s.word){ W.el.scrollIntoView({block:"center"}); } var p = s.pre && s.pre(); if (p && p.then) p.then(draw); else draw(); }
  var rq = 0; function redraw(){ if (rq) return; rq = requestAnimationFrame(function(){ rq = 0; if (box.isConnected) draw(); }); }
  function rectOf(s){
    if (s.btn) return s.btn.getBoundingClientRect();
    if (s.box){ var f0 = W.frame.getBoundingClientRect(), lim = s.lim || 1e9, u = null;
      s.box.forEach(function(e){ var q = e.getBoundingClientRect(); if (u && f0.top + q.bottom > lim) return; if (!u) u = {left:q.left, top:q.top, right:q.right, bottom:q.bottom}; else { u.left = Math.min(u.left, q.left); u.right = Math.max(u.right, q.right); u.bottom = Math.max(u.bottom, q.bottom); } });
      return {left:f0.left + u.left, top:f0.top + u.top, right:f0.left + u.right, bottom:f0.top + u.bottom, width:u.right - u.left, height:u.bottom - u.top}; }
    if (s.find){ var t = s.find(); return t ? t.getBoundingClientRect() : {left:0, top:0, right:0, bottom:0, width:0, height:0}; }
    var fr = W.frame.getBoundingClientRect(), rs = W.el.getClientRects(), r = rs[0], last = rs[rs.length - 1];
    if (s.word === "icon"){ var em = parseFloat(W.el.ownerDocument.defaultView.getComputedStyle(W.el).fontSize) || 16; return {left:fr.left + last.right - em * 1.3, top:fr.top + last.top, right:fr.left + last.right + 2, bottom:fr.top + last.bottom, width:em * 1.3, height:last.height}; }
    return {left:fr.left + r.left, top:fr.top + r.top, right:fr.left + r.right, bottom:fr.top + r.bottom, width:r.width, height:r.height};
  }
  function draw(){
    var s = steps[i], r = rectOf(s), pad = 6; ring.style.display = "";
    if (r.width || r.height){ var cl = function(v){ return Math.max(pad + 2, Math.min(window.innerWidth - pad - 2, v)); }; r = {left:cl(r.left), right:cl(r.right), top:r.top, bottom:r.bottom, width:r.width, height:r.height}; }
    ring.style.cssText = "left:" + (r.left - pad) + "px;top:" + (r.top - pad) + "px;width:" + (r.right - r.left + pad * 2) + "px;height:" + (r.bottom - r.top + pad * 2) + "px";
    box.innerHTML = "<div class='lswt-s' style='margin:0 0 4px'><span dir='ltr'>" + (i + 1) + " / " + steps.length + "</span></div><div class='tt'>" + esc(s.t) + "</div><div>" + s.h + "</div>";
    var row = el("div", "lswt-row"); row.innerHTML = "<button type='button' class='lswt-no'>" + esc(L.skip) + "</button><button type='button' class='lswt-ok'>" + esc(i === steps.length - 1 ? L.done : L.next) + "</button>";
    box.appendChild(row);
    row.querySelector(".lswt-no").onclick = end;
    row.querySelector(".lswt-ok").onclick = function(){ if (i + 1 >= steps.length) end(); else go(i + 1); };
    var bw = Math.min(300, window.innerWidth - 24), bh = box.offsetHeight, vw = window.innerWidth, vh = window.innerHeight, x, y;
    if (s.box){ var fL = W.frame.getBoundingClientRect(), sideL = r.left - 18, sideR = vw - r.right - 18 - (phone ? 0 : 110), side = Math.max(sideL, sideR);
      if (!phone && side >= 250){ bw = Math.min(300, side - 12); box.style.width = bw + "px"; bh = box.offsetHeight; s.lim = vh - 10; r = rectOf(s);
        x = sideL >= sideR ? r.left - bw - 18 : r.right + 18; y = Math.max(12, Math.min(vh - bh - 12, r.top)); }
      else if (phone){ box.style.width = bw + "px"; bh = box.offsetHeight; y = 12; var want = y + bh + 22;
        if (!s.adj){ s.adj = 1; try { W.frame.contentWindow.scrollBy(0, r.top - want); } catch(e){} }
        var dr = dock.getBoundingClientRect(); s.lim = (dr.height && dr.top > vh / 2 ? dr.top : vh) - 12; r = rectOf(s); x = Math.max(12, (vw - bw) / 2); }
      else { y = vh - bh - 12; s.lim = y - 14; r = rectOf(s); x = Math.max(12, Math.min(vw - bw - 12, r.left + (r.right - r.left) / 2 - bw / 2)); }
      ring.style.cssText = "left:" + (r.left - pad) + "px;top:" + (r.top - pad) + "px;width:" + (r.right - r.left + pad * 2) + "px;height:" + (r.bottom - r.top + pad * 2) + "px"; }
    else if (!r.width && !r.height){ ring.style.display = "none"; x = (vw - bw) / 2; y = (vh - bh) / 2; }
    else if (s.inPanel && !phone){ var pr = (s.panel || cpanel).getBoundingClientRect(); x = pr.left - bw - 18; y = Math.max(12, Math.min(vh - bh - 12, r.top + r.height / 2 - bh / 2)); }
    else if (s.inPanel){ x = Math.max(12, (vw - bw) / 2); y = r.top - bh - 14; if (y < 12) y = Math.min(vh - bh - 12, r.bottom + 14); }
    else if (s.btn && !phone){ x = r.left - bw - 18; y = Math.max(12, Math.min(vh - bh - 12, r.top + r.height / 2 - bh / 2)); }
    else if (s.btn){ x = Math.max(12, Math.min(vw - bw - 12, r.left + r.width / 2 - bw / 2)); y = r.top - bh - 16; }
    else { x = Math.max(12, Math.min(vw - bw - 12, r.left)); y = r.bottom + 14; if (y + bh > vh - 12) y = Math.max(12, r.top - bh - 14); }
    box.style.left = x + "px"; box.style.top = y + "px"; box.style.width = bw + "px";
  }
  if (W) W.el.scrollIntoView({block:"center"});
  setTimeout(function(){ go(0); window.addEventListener("resize", draw); window.addEventListener("scroll", redraw, true); try { W && W.frame.contentWindow.addEventListener("scroll", redraw); } catch(e){} }, opt.delay || 0);
}
function lessonDone(){
  var here = lessonName(), n = words.filter(function(w){ return w.src === here; }).length;
  if (n) bubble("<b>Leçon terminée !</b><div>Vous avez gardé " + n + " mot" + (n > 1 ? "s" : "") + " dans cette leçon. Révisez-les maintenant pour bien les retenir.</div>", [["Plus tard"], ["Réviser mes mots", function(){ window.LinguaSolo.review(true); }, "lswt-ok"]]);
  else bubble("<b>Leçon terminée !</b><div>La prochaine fois, " + (window.matchMedia("(pointer:coarse)").matches ? "touchez" : "cliquez sur") + " les mots que vous ne connaissez pas pour les garder et les réviser.</div>", [["Compris"]]);
}
function start(){
  build(); loadWords().then(refreshCount);
  if (/[?&]ls_tour=1/.test(location.search)){ TOURS = []; try { ["lesson", "tr", "train"].forEach(function(k){ localStorage.removeItem(tkey(k)); }); } catch(e){} }
  if (document.querySelector("#ls-lesson") && !tourSeen("lesson")){ var tries = 0, tw = setInterval(function(){ tries++; if (tourWord() || tries > 12){ clearInterval(tw); firstHint(); } }, 800); }
  window.addEventListener("message", function(e){ if (e.data && e.data.type === "linguasolo:lesson-complete" && !window.__lswtDone){ window.__lswtDone = 1; setTimeout(lessonDone, 1200); } });
  scanFrames();
  new MutationObserver(scanFrames).observe(document.body, {childList:true, subtree:true});
  setTimeout(loadDict, 1500);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

LSJS;
	echo "\n</script>\n";
}, 50 );
