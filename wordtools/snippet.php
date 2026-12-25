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
	echo '<script id="ls-wt">' . "\n" . '__LS_WORDS_JS__' . "\n</script>\n";
}, 50 );
