/*
 * LinguaSolo Students (admin only)
 * - wp-admin > Students: dropdown "Live students" (1:1 classes) / "Solo students" (self-study only).
 * - Online classes = bought the 1:1 class product (53) or added by hand (user meta ls_online = 1).
 * - Self-learners = enrolled in a self-study course, not an online-class student.
 * - Online-class students get the self-study course (45) automatically.
 */
if ( ! defined( 'ABSPATH' ) ) { return; }

if ( ! defined( 'LS_ST_CLASS_PRODUCT' ) ) { define( 'LS_ST_CLASS_PRODUCT', 53 ); }
if ( ! defined( 'LS_ST_COURSE' ) ) { define( 'LS_ST_COURSE', 45 ); }

function ls_st_enroll( $uid ) {
	$uid = (int) $uid;
	if ( ! $uid || ! function_exists( 'tutor_utils' ) ) { return false; }
	$tu = tutor_utils();
	if ( ! method_exists( $tu, 'do_enroll' ) ) { return false; }
	if ( $tu->is_enrolled( LS_ST_COURSE, $uid ) ) { return false; }
	$tu->do_enroll( LS_ST_COURSE, 0, $uid );
	update_user_meta( $uid, 'ls_course_from_classes', current_time( 'mysql' ) );
	return true;
}

/* Online-class students from orders: [uid => ['packs'=>[], 'first'=>ts, 'last'=>ts]] */
function ls_st_online_from_orders() {
	$out = array();
	if ( ! function_exists( 'wc_get_orders' ) ) { return $out; }
	$orders = wc_get_orders( array( 'limit' => -1, 'status' => array( 'completed', 'processing' ) ) );
	foreach ( $orders as $o ) {
		$uid = (int) $o->get_user_id();
		if ( ! $uid ) { continue; }
		foreach ( $o->get_items() as $it ) {
			if ( (int) $it->get_product_id() !== LS_ST_CLASS_PRODUCT ) { continue; }
			$ts = $o->get_date_paid() ? $o->get_date_paid()->getTimestamp() : $o->get_date_created()->getTimestamp();
			if ( ! isset( $out[ $uid ] ) ) { $out[ $uid ] = array( 'packs' => array(), 'first' => $ts, 'last' => $ts ); }
			$name = $it->get_name();
			$name = trim( preg_replace( '/^.*?\(60 min\)\s*[-–]?\s*/u', '', $name ) );
			if ( $name === '' ) { $name = $it->get_name(); }
			$out[ $uid ]['packs'][] = ( $it->get_quantity() > 1 ? $it->get_quantity() . ' × ' : '' ) . $name . ' (' . wp_date( 'M j, Y', $ts ) . ')';
			$out[ $uid ]['first'] = min( $out[ $uid ]['first'], $ts );
			$out[ $uid ]['last']  = max( $out[ $uid ]['last'], $ts );
		}
	}
	return $out;
}

/* Paid order with a class pack: give the self-study course */
function ls_st_order_paid( $order_id ) {
	$o = wc_get_order( $order_id );
	if ( ! $o || ! $o->get_user_id() ) { return; }
	foreach ( $o->get_items() as $it ) {
		if ( (int) $it->get_product_id() === LS_ST_CLASS_PRODUCT ) { ls_st_enroll( $o->get_user_id() ); return; }
	}
}
add_action( 'woocommerce_order_status_completed', 'ls_st_order_paid', 20 );
add_action( 'woocommerce_order_status_processing', 'ls_st_order_paid', 20 );

add_action( 'admin_menu', function () {
	add_menu_page( 'Students', 'Students', 'manage_options', 'ls-students', 'ls_st_page', 'dashicons-groups', 3 );
} );

function ls_st_is_admin_user( $u ) { return $u && user_can( $u, 'manage_options' ); }

function ls_st_body( $base, $front = false ) {
	if ( ! current_user_can( 'manage_options' ) ) { return; }
	$msg = '';
	if ( isset( $_POST['ls_st_action'] ) && check_admin_referer( 'ls_st' ) ) {
		$act = sanitize_key( $_POST['ls_st_action'] );
		if ( $act === 'add' ) {
			$who = sanitize_text_field( wp_unslash( $_POST['ls_st_who'] ?? '' ) );
			$u   = is_email( $who ) ? get_user_by( 'email', $who ) : get_user_by( 'login', $who );
			if ( $u ) {
				update_user_meta( $u->ID, 'ls_online', 1 );
				ls_st_enroll( $u->ID );
				$msg = esc_html( $u->display_name ) . ' is now a Live student (1:1 classes) and has the self-study course.';
			} else {
				$msg = 'No student found with that email or username. They need to sign up on the site first.';
			}
		} elseif ( $act === 'remove' ) {
			$uid = (int) ( $_POST['ls_st_uid'] ?? 0 );
			delete_user_meta( $uid, 'ls_online' );
			$msg = 'Removed from Live students (added by hand). The self-study course was not taken away.';
		}
	}

	$view   = ( isset( $_GET['view'] ) && $_GET['view'] === 'self' ) ? 'self' : 'online';
	$orders = ls_st_online_from_orders();
	$manual = get_users( array( 'meta_key' => 'ls_online', 'meta_value' => '1', 'fields' => 'ID' ) );
	$online = array_unique( array_merge( array_keys( $orders ), array_map( 'intval', $manual ) ) );
	$online = array_values( array_filter( $online, function ( $id ) { return ! ls_st_is_admin_user( get_userdata( $id ) ); } ) );

	// Make sure every online-class student has the self-study course.
	$added = 0;
	foreach ( $online as $uid ) { if ( ls_st_enroll( $uid ) ) { $added++; } }
	if ( $added ) { $msg .= ( $msg ? ' ' : '' ) . $added . ' Live student(s) just got the self-study course.'; }

	global $wpdb;
	$enrolled = $wpdb->get_results( $wpdb->prepare(
		"SELECT post_author AS uid, post_parent AS course, post_date AS d FROM {$wpdb->posts} WHERE post_type = 'tutor_enrolled' AND post_status = 'completed' AND post_parent = %d ORDER BY post_date DESC",
		LS_ST_COURSE
	) );
	$self = array();
	foreach ( $enrolled as $e ) {
		$uid = (int) $e->uid;
		if ( in_array( $uid, $online, true ) || isset( $self[ $uid ] ) ) { continue; }
		if ( ls_st_is_admin_user( get_userdata( $uid ) ) ) { continue; }
		$self[ $uid ] = $e->d;
	}
	$tu = function_exists( 'tutor_utils' ) ? tutor_utils() : null;
	$progress = function ( $uid ) use ( $tu ) {
		if ( ! $tu || ! $tu->is_enrolled( LS_ST_COURSE, $uid ) ) { return '–'; }
		return (int) $tu->get_course_completed_percent( LS_ST_COURSE, $uid ) . '%';
	};
	$exam = function ( $uid ) { $x = get_user_meta( $uid, 'ls_exam', true ); return $x ? strtoupper( $x ) : '–'; };
	$ago = function ( $uid ) {
		$t = (int) get_user_meta( $uid, 'ls_last_active', true );
		if ( ! $t ) { return '–'; }
		return human_time_diff( $t, time() ) . ' ago';
	};
	?>
	<div class="ls-st<?php echo $front ? ' ls-st-front' : ''; ?>">
		<style>
			.ls-st h1{font-size:26px;margin-bottom:6px}.ls-st .sub{color:#56617f;margin:0 0 18px}
			.ls-st .bar{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin:16px 0}
			.ls-st select{min-width:220px;font-size:15px;padding:4px 10px}
			.ls-st .count{background:#eef3fa;color:#1b2a55;border-radius:999px;padding:3px 12px;font-weight:600}
			.ls-st table{max-width:1100px}.ls-st td,.ls-st th{vertical-align:top}
			.ls-st .tag{display:inline-block;font-size:12px;border-radius:999px;padding:1px 8px;background:#eef3fa;color:#1b2a55;margin-left:6px}
			.ls-st .add{background:#fff;border:1px solid #dde4ef;border-radius:10px;padding:14px 16px;max-width:1068px;margin-top:22px}
			.ls-st-front{font-size:15px;width:min(1180px,calc(100vw - 32px));max-width:none!important;margin-left:calc(50% - min(590px, 50vw - 16px))!important}.ls-st-front .tw{overflow-x:auto;background:#fff;border:1px solid #dde4ef;border-radius:16px}
			.ls-st-front table{width:100%;border-collapse:collapse;max-width:none}.ls-st-front th,.ls-st-front td{padding:12px 14px;text-align:left;border-bottom:1px solid #eef1f7;font-size:14px}
			.ls-st-front th{background:#f4f7fc;color:#1b2a55;font-weight:700;white-space:nowrap}.ls-st-front tr:last-child td{border-bottom:0}
			.ls-st-front h1{display:none}.ls-st-front select{min-height:44px;border-radius:10px}
			.ls-st-front .add input{min-height:44px;width:min(100%,340px)}.ls-st-front .add .button{min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#d9545a;color:#fff;font-weight:700;cursor:pointer}
			.ls-st-front .button-link-delete{background:none;border:0;color:#b42318;cursor:pointer;text-decoration:underline}.ls-st-front .notice{background:#e3f5ec;border-radius:10px;padding:2px 14px;margin:10px 0}
		</style>
		<h1>Students</h1>
		<p class="sub"><b>Live students</b> have 1:1 classes with you and also get the self-study course. <b>Solo students</b> learn on their own with the self-study course only.</p>
		<?php if ( $msg ) : ?><div class="notice notice-success"><p><?php echo esc_html( $msg ); ?></p></div><?php endif; ?>
		<div class="bar">
			<label for="ls-st-view"><strong>Show</strong></label>
			<select id="ls-st-view" onchange="location.href=this.value">
				<option value="<?php echo esc_url( add_query_arg( 'view', 'online', $base ) ); ?>" <?php selected( $view, 'online' ); ?>>Live students</option>
				<option value="<?php echo esc_url( add_query_arg( 'view', 'self', $base ) ); ?>" <?php selected( $view, 'self' ); ?>>Solo students</option>
			</select>
			<span class="count"><?php $c = $view === 'online' ? count( $online ) : count( $self ); echo (int) $c . ( $c === 1 ? ' student' : ' students' ); ?></span>
		</div>

		<?php if ( $view === 'online' ) : ?>
			<div class="tw"><table class="widefat striped">
				<thead><tr><th>Student</th><th>Email</th><th>Class packs bought</th><th>Last purchase</th><th>Classes valid until</th><th>Self-study progress</th><th>Exam</th><th>Last active</th><th></th></tr></thead>
				<tbody>
				<?php if ( ! $online ) : ?><tr><td colspan="9">No Live students yet.</td></tr><?php endif; ?>
				<?php foreach ( $online as $uid ) : $u = get_userdata( $uid ); if ( ! $u ) { continue; } $o = $orders[ $uid ] ?? null; $hand = get_user_meta( $uid, 'ls_online', true ); ?>
					<tr>
						<td><a href="<?php echo esc_url( get_edit_user_link( $uid ) ); ?>"><?php echo esc_html( $u->display_name ); ?></a><?php if ( $hand ) : ?><span class="tag">added by you</span><?php endif; ?></td>
						<td><?php echo esc_html( $u->user_email ); ?></td>
						<td><?php echo $o ? esc_html( implode( ', ', $o['packs'] ) ) : '–'; ?></td>
						<td><?php echo $o ? esc_html( wp_date( 'M j, Y', $o['last'] ) ) : '–'; ?></td>
						<td><?php echo $o ? esc_html( wp_date( 'M j, Y', strtotime( '+6 months', $o['last'] ) ) ) : '–'; ?></td>
						<td><?php echo esc_html( $progress( $uid ) ); ?></td>
						<td><?php echo esc_html( $exam( $uid ) ); ?></td>
						<td><?php echo esc_html( $ago( $uid ) ); ?></td>
						<td><?php if ( $hand ) : ?>
							<form method="post"><?php wp_nonce_field( 'ls_st' ); ?><input type="hidden" name="ls_st_action" value="remove"><input type="hidden" name="ls_st_uid" value="<?php echo (int) $uid; ?>"><button class="button-link-delete" type="submit">Remove</button></form>
						<?php endif; ?></td>
					</tr>
				<?php endforeach; ?>
				</tbody>
			</table></div>
			<form method="post" class="add">
				<?php wp_nonce_field( 'ls_st' ); ?>
				<input type="hidden" name="ls_st_action" value="add">
				<label for="ls-st-who"><strong>Make a student a Live student by hand</strong> (for example someone who paid you another way)</label><br>
				<input id="ls-st-who" name="ls_st_who" type="text" class="regular-text" placeholder="Student email or username" style="margin-top:8px">
				<button class="button button-primary" type="submit" style="margin-top:8px">Add</button>
				<p class="description">They also get the self-study course automatically.</p>
			</form>
		<?php else : ?>
			<div class="tw"><table class="widefat striped">
				<thead><tr><th>Student</th><th>Email</th><th>Enrolled on</th><th>Progress</th><th>Exam</th><th>Last active</th></tr></thead>
				<tbody>
				<?php if ( ! $self ) : ?><tr><td colspan="6">No Solo students yet.</td></tr><?php endif; ?>
				<?php foreach ( $self as $uid => $d ) : $u = get_userdata( $uid ); if ( ! $u ) { continue; } ?>
					<tr>
						<td><a href="<?php echo esc_url( get_edit_user_link( $uid ) ); ?>"><?php echo esc_html( $u->display_name ); ?></a></td>
						<td><?php echo esc_html( $u->user_email ); ?></td>
						<td><?php echo esc_html( mysql2date( 'M j, Y', $d ) ); ?></td>
						<td><?php echo esc_html( $progress( $uid ) ); ?></td>
						<td><?php echo esc_html( $exam( $uid ) ); ?></td>
						<td><?php echo esc_html( $ago( $uid ) ); ?></td>
					</tr>
				<?php endforeach; ?>
				</tbody>
			</table></div>
		<?php endif; ?>
		<p class="description" style="margin-top:14px">"Last active" is the last time the student opened any page of the site while logged in. Detailed answers and time per lesson are in wp-admin, Tools &gt; LinguaSolo stats.</p>
	</div>
	<?php
}

function ls_st_page() {
	echo '<div class="wrap">';
	ls_st_body( admin_url( 'admin.php?page=ls-students' ) );
	echo '</div>';
}

/* Front-end page: [ls_students] (page /students/), only for you (administrators); everyone else gets a 404 */
add_shortcode( 'ls_students', function () {
	if ( ! current_user_can( 'manage_options' ) ) { return ''; }
	ob_start();
	ls_st_body( get_permalink(), true );
	return ob_get_clean();
} );
add_action( 'template_redirect', function () {
	if ( is_page( 'students' ) && ! current_user_can( 'manage_options' ) ) {
		global $wp_query; $wp_query->set_404(); status_header( 404 ); nocache_headers();
	}
} );
add_filter( 'wp_robots', function ( $r ) { if ( is_page( 'students' ) ) { $r['noindex'] = true; $r['nofollow'] = true; } return $r; } );

/* Menu item "Students" only for you */
add_filter( 'body_class', function ( $c ) { if ( current_user_can( 'manage_options' ) ) { $c[] = 'ls-owner'; } return $c; } );
add_action( 'wp_head', function () {
	echo '<style>body:not(.ls-owner) .wp-block-navigation-item:has(a[href$="/students/"]){display:none!important}</style>';
} );

/* Last active: remember when each logged-in student last opened a page (at most every 15 minutes) */
add_action( 'init', function () {
	if ( ! is_user_logged_in() || wp_doing_cron() ) { return; }
	$uid = get_current_user_id();
	$t   = (int) get_user_meta( $uid, 'ls_last_active', true );
	if ( time() - $t > 900 ) { update_user_meta( $uid, 'ls_last_active', time() ); }
} );

/* My account: quick links to the student's course and lessons (the Tutor dashboard is no longer in the menu) */
add_action( 'woocommerce_account_dashboard', function () {
	$uid    = get_current_user_id();
	$tu     = function_exists( 'tutor_utils' ) ? tutor_utils() : null;
	$in     = $tu && $tu->is_enrolled( LS_ST_COURSE, $uid );
	$course = get_permalink( LS_ST_COURSE );
	$pct    = $in ? (int) $tu->get_course_completed_percent( LS_ST_COURSE, $uid ) : 0;
	?>
	<div class="ls-acct">
		<div class="ls-acct-card">
			<h3><?php echo esc_html( get_the_title( LS_ST_COURSE ) ); ?></h3>
			<?php if ( $in ) : ?>
				<div class="ls-acct-bar"><i style="width:<?php echo (int) $pct; ?>%"></i></div>
				<p><?php echo (int) $pct; ?>% done</p>
				<a class="wp-element-button" href="<?php echo esc_url( $course ); ?>">Continue my course</a>
			<?php else : ?>
				<p>You are not enrolled yet. One payment gives you 12 months of full access.</p>
				<a class="wp-element-button" href="<?php echo esc_url( home_url( '/self-study-courses/' ) ); ?>">See the course</a>
			<?php endif; ?>
		</div>
		<div class="ls-acct-card">
			<h3>Book a lesson</h3>
			<p>A 60-minute online class, one to one with me.</p>
			<a class="wp-element-button" href="<?php echo esc_url( home_url( '/product/private-class/' ) ); ?>">Book a lesson</a>
		</div>
	</div>
	<style>
		.ls-acct{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0 0 24px}
		.ls-acct-card{background:#fff;border:1px solid #dde4ef;border-radius:18px;padding:22px}
		.ls-acct-card h3{margin:0 0 10px;font-size:19px}
		.ls-acct-card p{color:#56617f;margin:0 0 14px;font-size:15px}
		.ls-acct-bar{height:8px;border-radius:9px;background:#e7ebf6;overflow:hidden;margin-bottom:8px}
		.ls-acct-bar i{display:block;height:100%;background:#d9545a}
		@media(max-width:700px){.ls-acct{grid-template-columns:minmax(0,1fr)}}
	</style>
	<?php
}, 5 );

add_filter( 'woocommerce_account_menu_items', function ( $items ) {
	unset( $items['downloads'] );
	return $items;
} );

/* Book a lesson page: show every class pack as a card (price per lesson + saving) instead of the dropdown */
add_action( 'woocommerce_before_variations_form', function () {
	global $product;
	if ( ! $product || (int) $product->get_id() !== LS_ST_CLASS_PRODUCT ) { return; }
	$packs = array();
	foreach ( $product->get_available_variations( 'objects' ) as $v ) {
		$opt = $v->get_attribute( 'Package' );
		$n   = max( 1, (int) $opt );
		$packs[] = array( 'opt' => $opt, 'n' => $n, 'total' => (float) $v->get_price() );
	}
	usort( $packs, function ( $a, $b ) { return $a['n'] <=> $b['n']; } );
	if ( ! $packs ) { return; }
	$single = $packs[0]['total'] / $packs[0]['n'];
	$fmt = function ( $x ) { return ( floor( $x ) == $x ? number_format( $x, 0 ) : number_format( $x, 2 ) ); };
	echo '<div class="ls-packs" role="radiogroup" aria-label="Choose your package">';
	foreach ( $packs as $i => $p ) {
		$per  = $p['total'] / $p['n'];
		$save = $single * $p['n'] - $p['total'];
		printf(
			'<button type="button" class="ls-pack" role="radio" aria-checked="false" data-opt="%1$s"><span class="ls-n">%2$s</span><span class="ls-per"><b>%3$s CAD</b> per lesson</span><span class="ls-tot">%4$s CAD total</span>%5$s</button>',
			esc_attr( $p['opt'] ),
			esc_html( $p['n'] === 1 ? '1 lesson' : $p['n'] . ' lessons' ),
			esc_html( $fmt( $per ) ),
			esc_html( $fmt( $p['total'] ) ),
			$save > 0.5 ? '<span class="ls-save">You save ' . esc_html( $fmt( $save ) ) . ' CAD</span>' : '<span class="ls-save ls-none">Try one lesson</span>'
		);
	}
	echo '</div><p class="ls-packs-note">Each lesson is 60 minutes, online, one to one. Packs are valid for 6 months.</p>';
	?>
	<style>
		.postid-53 table.variations,.postid-53 .reset_variations{display:none!important}
		.postid-53 .wp-block-woocommerce-product-price:not(.woocommerce-variation-price *){display:none}
		.ls-packs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:6px 0 10px}
		.ls-pack{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:4px;background:#fff;border:2px solid #dde4ef;border-radius:16px;padding:16px;font-family:Inter,sans-serif;color:#1f2a48;transition:border-color .15s,box-shadow .15s}
		.ls-pack:hover{border-color:#b9c6ea}
		.ls-pack:focus-visible{outline:3px solid #c9d8f5;outline-offset:2px}
		.ls-pack[aria-checked="true"]{border-color:#d9545a;box-shadow:0 14px 30px -22px rgba(217,84,90,.9)}
		.ls-n{font:700 15px "Plus Jakarta Sans",sans-serif;color:#56617f}
		.ls-per{font-size:14px;color:#56617f}
		.ls-per b{display:block;font:800 30px/1.1 "Plus Jakarta Sans",sans-serif;color:#1f2a48;letter-spacing:-.02em}
		.ls-pack[aria-checked="true"] .ls-per b{color:#d9545a}
		.ls-tot{font-size:14px;color:#1f2a48;font-weight:600}
		.ls-save{margin-top:6px;align-self:flex-start;font-size:13px;font-weight:700;color:#1c7a4f;background:#e3f5ec;border-radius:999px;padding:3px 10px}
		.ls-save.ls-none{color:#56617f;background:#eef3fa}
		.ls-packs-note{font-size:14px;color:#56617f;margin:0 0 14px}
	</style>
	<script>
	(function(){
		function init(){
			var box=document.querySelector('.ls-packs'); if(!box||box.dataset.ready) return; box.dataset.ready='1';
			var form=box.closest('form'); var sel=form&&form.querySelector('select[name="attribute_package"]');
			if(!sel) return;
			function pick(btn){
				box.querySelectorAll('.ls-pack').forEach(function(b){b.setAttribute('aria-checked',b===btn?'true':'false')});
				sel.value=btn.dataset.opt;
				if(window.jQuery){jQuery(sel).trigger('change')}else{sel.dispatchEvent(new Event('change',{bubbles:true}))}
			}
			box.addEventListener('click',function(e){var b=e.target.closest('.ls-pack'); if(b){e.preventDefault(); pick(b)}});
			var cur=box.querySelector('.ls-pack[data-opt="'+(sel.value||'')+'"]')||box.querySelector('.ls-pack');
			if(cur) setTimeout(function(){pick(cur)},300);
		}
		if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}
		window.addEventListener('load',init);
	})();
	</script>
	<?php
} );
