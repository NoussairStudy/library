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

/* keep footer at the bottom on short pages */
.wp-site-blocks{display:flex;flex-direction:column;min-height:100vh}
.wp-site-blocks>main{flex:1 0 auto;padding-bottom:clamp(32px,5vw,64px)}
.wp-site-blocks>footer{margin-top:0}
.home .wp-site-blocks>main{padding-bottom:0}

/* header */
header.wp-block-template-part>.wp-block-group{background:#fff;border-bottom:1px solid #e3e8f1;padding-top:12px;padding-bottom:12px}
header.wp-block-template-part .wp-block-navigation a{color:var(--ls-ink);font-weight:500;font-size:15px;text-decoration:none}
header.wp-block-template-part .wp-block-navigation a:hover{color:var(--ls-red)}
.wp-block-navigation a[href*="student-registration"],.wp-block-navigation a[href*="student-registration"]:hover,.wp-block-navigation a[href*="student-registration"]:focus{background:var(--ls-red)!important;color:#fff!important;padding:9px 16px!important;border-radius:10px;font-weight:700;text-decoration:none!important;display:inline-block}
.wp-block-navigation a[href*="student-registration"]:hover{background:var(--ls-red2)!important}
.wp-block-navigation .ls-nav-signin a,.wp-block-navigation .ls-nav-signin a:hover,.wp-block-navigation .ls-nav-signin a:focus{background:var(--ls-navy,#1b2a55)!important;color:#fff!important;padding:9px 16px!important;border-radius:10px;font-weight:700;text-decoration:none!important;display:inline-block}
.wp-block-navigation .ls-nav-signin a:hover{background:#13265c!important}
body.logged-in .wp-block-navigation-item.ls-nav-signin{display:none!important}
body:not(.logged-in) .wp-block-navigation-item.ls-nav-account{display:none!important}
header.wp-block-template-part .wp-block-site-logo img{max-height:44px;width:auto}

/* footer */
footer.wp-block-template-part>.wp-block-group{background:var(--ls-navy);color:#c3cce4;padding-top:40px;padding-bottom:40px}
footer.wp-block-template-part a{color:#e6ebf7;text-decoration:none}
footer.wp-block-template-part a:hover{color:#fff;text-decoration:underline}
footer.wp-block-template-part .wp-block-site-logo img{background:#fff;border-radius:8px;padding:4px 8px}
footer.wp-block-template-part svg{fill:#e6ebf7;color:#e6ebf7}
footer.wp-block-template-part .wp-social-link,footer.wp-block-template-part .wp-social-link a{color:#e6ebf7!important;opacity:1}

/* page title band (About, FAQ, policy pages) */
:root{--wp--preset--color--tertiary:#eef3fa}
.wp-block-group.alignfull.has-tertiary-background-color{background:linear-gradient(180deg,#e9f0fa,#f4f7fc)!important;padding-top:clamp(40px,6vw,80px)!important;padding-bottom:clamp(32px,5vw,64px)!important;border-bottom:1px solid var(--ls-line)}
.wp-block-group.has-tertiary-background-color h1{font-size:clamp(34px,4.6vw,52px)!important;line-height:1.08;color:var(--ls-ink)}
.entry-content>h2{font-size:clamp(26px,3vw,34px);margin-top:2.2em}
.entry-content{line-height:1.7}

/* FAQ accordions */
.wp-block-details{background:#fff;border:1px solid var(--ls-line);border-radius:14px;padding:0;margin-top:12px!important;transition:box-shadow .15s}
.wp-block-details summary{cursor:pointer;list-style:none;padding:16px 52px 16px 20px;font-weight:600;color:var(--ls-ink);position:relative}
.wp-block-details summary::-webkit-details-marker{display:none}
.wp-block-details summary::after{content:"";position:absolute;right:20px;top:50%;width:10px;height:10px;border-right:2.5px solid var(--ls-red);border-bottom:2.5px solid var(--ls-red);transform:translateY(-70%) rotate(45deg);transition:transform .2s}
.wp-block-details[open] summary::after{transform:translateY(-30%) rotate(-135deg)}
.wp-block-details[open]{box-shadow:0 18px 36px -30px rgba(27,42,85,.5)}
.wp-block-details>*:not(summary){padding:0 20px;color:var(--ls-soft)}
.wp-block-details>*:last-child:not(summary){padding-bottom:18px}
.wp-block-details summary:hover{color:var(--ls-red)}
.wp-block-details summary,.wp-block-details summary *{text-decoration:none!important}
.wp-block-group.has-tertiary-background-color+.entry-content,main>.wp-block-group.has-tertiary-background-color~*{margin-top:clamp(28px,4vw,48px)}

/* shop */
.woocommerce-product-gallery img,.wp-block-woocommerce-product-image-gallery img,.wc-block-components-product-image img{border-radius:22px}
.woocommerce div.product .price,.wp-block-woocommerce-product-price{color:var(--ls-ink)!important;font-weight:700;font-size:22px}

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

@media(prefers-reduced-motion:reduce){*{transition:none!important}}

/* account login / register boxes */
html{background:var(--ls-paper)}
.woocommerce form.login,.woocommerce form.register,.woocommerce-form-login,.woocommerce-form-register{background:#fff!important;border:1px solid var(--ls-line)!important;border-radius:18px!important;box-shadow:0 22px 44px -36px rgba(27,42,85,.5)}
.tutor-form-control,.tutor-registration-form input{background:#fff!important}

/* cookie banner in brand colours */
.cookieadmin_btn{border-radius:10px!important;font-weight:600!important}
.cookieadmin_accept_btn{background:var(--ls-navy)!important;border-color:var(--ls-navy)!important;color:#fff!important}
.cookieadmin_accept_btn:hover{background:#26386c!important}
.cookieadmin_customize_btn,.cookieadmin_reject_btn{border-color:#cfd8e8!important;color:var(--ls-ink)!important}
[id*="cookieadmin"][id*="re_consent"],[class*="cookieadmin_re_consent"]{background:var(--ls-navy)!important}

/* header font */
header.wp-block-template-part .wp-block-navigation{font-family:"Plus Jakarta Sans",Inter,sans-serif}
header.wp-block-template-part .wp-block-navigation a{font-weight:600!important;font-size:15.5px!important;letter-spacing:-.005em}
header.wp-block-template-part .wp-block-navigation .current-menu-item>a,header.wp-block-template-part .wp-block-navigation a[aria-current="page"]{color:var(--ls-red)}

/* Tutor course cards */
.tutor-course-card,.tutor-card.tutor-course-card{border-radius:20px!important;overflow:hidden;background:#fff}
.tutor-course-card .tutor-course-name a,.tutor-course-card .tutor-course-name{font-family:"Plus Jakarta Sans",Inter,sans-serif;font-weight:700;font-size:20px;line-height:1.3;color:var(--ls-ink)!important;text-decoration:none!important}
.tutor-course-card .tutor-course-name a:hover{color:var(--ls-red)!important}
.tutor-course-card .tutor-ratings{display:none}
.tutor-course-card .tutor-card-footer .tutor-btn{width:100%;justify-content:center;border-radius:10px!important}
.tutor-course-card .tutor-btn-outline-primary{background:var(--ls-red)!important;border-color:var(--ls-red)!important;color:#fff!important}
.tutor-course-card .tutor-btn-outline-primary:hover{background:var(--ls-red2)!important}
.tutor-course-card .tutor-btn .tutor-icon-cart-line{display:none}
.lsc .tutor-course-list,.lsc .tutor-wrap{margin:0!important;padding:0!important}
.lsc .tutor-course-list{row-gap:24px}
.ls-home>.lsc{margin-block:0!important}
.lsc .tutor-course-filter,.lsc .tutor-course-sorting{display:none!important}
.tutor-course-card .tutor-meta,.tutor-course-card .tutor-course-listing-item-meta{display:none!important}
.tutor-course-card .tutor-course-name{margin-bottom:6px}

/* contact form */
.wpcf7{background:#fff;border:1px solid var(--ls-line);border-radius:20px;padding:clamp(20px,3vw,32px);box-shadow:0 22px 44px -38px rgba(27,42,85,.5);margin-top:24px}
.wpcf7 form p{margin:0 0 16px}
.wpcf7 label{font-weight:600;color:var(--ls-ink);display:block}
.wpcf7 input:not([type=submit]):not([type=checkbox]):not([type=radio]),.wpcf7 textarea,.wpcf7 select{width:100%;margin-top:6px;padding:12px 14px;font-size:16px}
.wpcf7 input[type=submit]{background:var(--ls-red);color:#fff;border:0;border-radius:12px;padding:14px 28px;font:700 16px "Plus Jakarta Sans",Inter,sans-serif;cursor:pointer}
.wpcf7 input[type=submit]:hover{background:var(--ls-red2)}

/* course page */
.tutor-course-details-title{font-size:clamp(30px,4vw,44px)!important;font-weight:800!important;line-height:1.1!important}
.tutor-ratings,.tutor-course-details-ratings{display:none!important}
.tutor-course-details-page .tutor-course-thumbnail img,.tutor-course-thumbnail img{border-radius:22px}
.tutor-course-details-tab .tutor-nav-link.is-active{color:var(--ls-red)!important;border-color:var(--ls-red)!important}

/* no "Sign up" for students who are already logged in */
body.logged-in header .wp-block-navigation-item:has(a[href*="student-registration"]){display:none}
@media(max-width:700px){footer.wp-block-template-part .wp-block-group.alignwide{flex-wrap:wrap!important;flex-direction:column;align-items:flex-start!important;gap:18px!important}footer.wp-block-template-part .wp-block-group.alignwide>*{flex-wrap:wrap}}
/* Header: keep the menu on one line; below 1180px use the menu button */
@media (max-width:1440px){header.wp-block-template-part .wp-block-navigation__container{gap:22px!important}header.wp-block-template-part .wp-block-navigation a{font-size:15px!important}}
@media (max-width:1180px){
header .wp-block-navigation__responsive-container-open:not(.always-shown){display:flex!important}
header .wp-block-navigation__responsive-container:not(.hidden-by-default):not(.is-menu-open){display:none!important}
}
header .wp-block-navigation__responsive-container.is-menu-open .wp-block-navigation-item a{font-size:20px!important}
header .wp-block-navigation__responsive-container.is-menu-open .ls-nav-signin a,header .wp-block-navigation__responsive-container.is-menu-open a[href*="student-registration"]{padding:10px 20px!important;margin-top:6px}
' . '</style>';
}, 99);
