add_action('wp_head', function () {
  echo '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>';
  echo '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap">';
  echo '<style id="ls-design">' . '/* LinguaSolo site-wide design (calm navy, soft blue, muted red) */
:root{--ls-navy:#1b2a55;--ls-ink:#1f2a48;--ls-soft:#56617f;--ls-red:#d9545a;--ls-red2:#c4454b;--ls-sky:#eef3fa;--ls-line:#dde4ef;--ls-paper:#fbfcfe;
  --tutor-color-primary:#d9545a;--tutor-color-primary-rgb:217,84,90;--tutor-color-primary-hover:#c4454b}

/* theme + Tutor brand colours */
:root,[data-tutor-theme]{--wp--preset--color--primary:#1b2a55;
  --tutor-brand-100:#f4f7fc;--tutor-brand-200:#e9eff9;--tutor-brand-300:#dbe6f7;--tutor-brand-400:#b3c5e6;--tutor-brand-500:#6f88bf;--tutor-brand-600:#2f4a8a;--tutor-brand-700:#253c73;--tutor-brand-800:#1f3263;--tutor-brand-900:#1b2a55;--tutor-brand-950:#141f40;
  --tutor-button-primary:#d9545a;--tutor-button-primary-hover:#c4454b;--tutor-button-primary-focused:#d9545a;--tutor-button-primary-disabled:#ecb3b6;--tutor-text-primary:#1f2a48}
body{background:var(--ls-paper);color:var(--ls-ink);font-family:Inter,system-ui,sans-serif}
h1,h2,h3,h4,.wp-block-post-title,.tutor-course-details-title,.tutor-fs-4,.tutor-fs-5{font-family:"Plus Jakarta Sans",Inter,sans-serif;color:var(--ls-ink);letter-spacing:-.015em}
h1,h2{font-weight:800}
a{color:var(--ls-navy)}
a:hover{color:var(--ls-red)}

/* header */
header.wp-block-template-part>.wp-block-group{background:#fff;border-bottom:1px solid #e3e8f1;padding-top:12px;padding-bottom:12px}
header.wp-block-template-part .wp-block-navigation a{color:var(--ls-ink);font-weight:500;font-size:15px;text-decoration:none}
header.wp-block-template-part .wp-block-navigation a:hover{color:var(--ls-red)}
header.wp-block-template-part .wp-block-navigation a[href*="student-registration"]{background:var(--ls-red);color:#fff!important;padding:9px 16px;border-radius:10px;font-weight:700}
header.wp-block-template-part .wp-block-navigation a[href*="student-registration"]:hover{background:var(--ls-red2)}
header.wp-block-template-part .wp-block-site-logo img{max-height:44px;width:auto}

/* footer */
footer.wp-block-template-part>.wp-block-group{background:var(--ls-navy);color:#c3cce4;padding-top:40px;padding-bottom:40px}
footer.wp-block-template-part a{color:#e6ebf7;text-decoration:none}
footer.wp-block-template-part a:hover{color:#fff;text-decoration:underline}
footer.wp-block-template-part .wp-block-site-logo img{background:#fff;border-radius:8px;padding:4px 8px}
footer.wp-block-template-part svg{fill:#e6ebf7;color:#e6ebf7}
footer.wp-block-template-part .wp-social-link,footer.wp-block-template-part .wp-social-link a{color:#e6ebf7!important;opacity:1}

/* page title band (About, FAQ, shop pages) */
.wp-block-group.has-background:where(:not(.ls-home)) h1{color:var(--ls-ink)}

/* buttons */
.wp-element-button,.wp-block-button__link,.woocommerce a.button,.woocommerce button.button,.woocommerce input.button,.wc-block-components-button:not(.is-link),.single_add_to_cart_button{background:var(--ls-red)!important;color:#fff!important;border:0!important;border-radius:12px!important;font-family:"Plus Jakarta Sans",Inter,sans-serif;font-weight:700!important;text-decoration:none!important;box-shadow:0 8px 18px -12px rgba(217,84,90,.8)}
.wp-element-button:hover,.wp-block-button__link:hover,.woocommerce a.button:hover,.woocommerce button.button:hover,.wc-block-components-button:not(.is-link):hover,.single_add_to_cart_button:hover{background:var(--ls-red2)!important;color:#fff!important}
.tutor-btn{border-radius:10px}
.tutor-btn-primary{background:var(--ls-red)!important;border-color:var(--ls-red)!important}
.tutor-btn-primary:hover{background:var(--ls-red2)!important;border-color:var(--ls-red2)!important}

/* forms */
input[type=text],input[type=email],input[type=password],input[type=tel],input[type=number],textarea,select,.tutor-form-control{border:1px solid #cfd8e8!important;border-radius:10px!important;background:#fff}
input:focus,textarea:focus,select:focus,.tutor-form-control:focus{outline:3px solid #c9d8f5;outline-offset:1px;border-color:var(--ls-navy)!important}

/* cards: Tutor dashboard, course pages, Woo */
.tutor-card,.tutor-dashboard-content-inner .tutor-card,.tutor-course-card,.tutor-single-course-sidebar .tutor-card,.woocommerce-MyAccount-content,.wc-block-checkout__main,.wc-block-components-sidebar{border-radius:18px}
.tutor-card,.tutor-course-card{border:1px solid var(--ls-line)!important;box-shadow:0 18px 40px -32px rgba(27,42,85,.45)}
.tutor-dashboard .tutor-dashboard-left-menu .tutor-dashboard-menu-item.active a,.tutor-dashboard-menu-item.active a{background:var(--ls-sky)!important;color:var(--ls-navy)!important}
.tutor-progress-bar-fill{background:var(--ls-red)!important}
' . '</style>';
}, 99);
