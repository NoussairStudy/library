"""Make the WordPress synced-pattern HTML for a lesson.
Usage: python3 wp_block.py lesson.html audio_url out.txt [prev_lesson_url prev_lesson_title]
The lesson page is base64-encoded in a text/plain script (WordPress mangles inline JS),
and the wrapper script is loaded from a data: URL."""
import sys, base64, json
html = open(sys.argv[1], "rb").read()
audio_url = sys.argv[2]; out = sys.argv[3]
prev = {"url": sys.argv[4], "title": sys.argv[5]} if len(sys.argv) > 5 else None
js = r"""(function(){
function LS_BOOT(){
window.LS_AUDIO_URL=%(audio)s;
try{var cu=window._tutorobject&&_tutorobject.current_user&&_tutorobject.current_user.data; if(cu) window.LS_USER={name:cu.display_name||"",email:cu.user_email||""};}catch(e){}
window.LS_SEND=function(text,L,who,subject){
  var fd=new FormData(); fd.append("your-name",who.name); fd.append("your-email",who.email);
  fd.append("your-subject",subject||("Lesson summary: "+L.course+", lesson "+L.number)); fd.append("your-message",text);
  fd.append("_wpcf7","42"); fd.append("_wpcf7_unit_tag","wpcf7-f42-o1"); fd.append("_wpcf7_locale","en_US"); fd.append("_wpcf7_container_post","0");
  return fetch("/wp-json/contact-form-7/v1/contact-forms/42/feedback",{method:"POST",body:fd,credentials:"omit"}).then(function(r){return r.json();}).then(function(j){return {ok:j.status==="mail_sent",message:j.message};});
};
var css=document.createElement("style"); css.textContent=".tutor-mark-as-complete-button{display:none!important}.ls-lock{max-width:640px;margin:40px auto;padding:28px 24px;border-radius:14px;background:#fff;border:1px solid #dfe4ee;text-align:center;font:17px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1d2433}.ls-lock h2{color:#0c2048;margin:8px 0}.ls-lock a.b{display:inline-block;margin-top:14px;background:#e63946;color:#fff;border-radius:10px;padding:10px 18px;text-decoration:none;font-weight:700}.ls-lock .ic{font-size:40px;color:#0c2048}"; document.head.appendChild(css);
var root=document.getElementById("ls-lesson");
function mount(){
  var d=document.getElementById("ls-lesson-data").textContent.trim(),s=atob(d),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
  var f=document.createElement("iframe");f.srcdoc=new TextDecoder().decode(u);f.setAttribute("allow","microphone; autoplay; fullscreen; clipboard-write");f.title="Interactive lesson";
  f.style.cssText="display:block;width:100%%;height:calc(100vh - 80px);min-height:620px;border:0;border-radius:12px;background:#f5f7fb";
  root.innerHTML=""; root.appendChild(f);
  window.addEventListener("message",function(e){ if(e.source!==f.contentWindow||!e.data||e.data.type!=="linguasolo:lesson-complete"||window.__lsDone) return; window.__lsDone=1;
    var inp=document.querySelector('input[name="tutor_action"][value="tutor_complete_lesson"]'); var form=inp&&inp.form;
    if(!form){ var bt=document.querySelector('[name="complete_lesson_btn"]'); form=bt&&bt.form; }
    if(!form) return; var fd=new FormData(form); fetch(form.getAttribute("action")||location.href,{method:"POST",body:fd,credentials:"same-origin"});
  });
}
var PREV=%(prev)s;
function locked(msg){
  root.innerHTML='<div class="ls-lock"><div class="ic">&#128274;</div><h2>This lesson is locked</h2><p>'+msg+'</p><a class="b" href="'+PREV.url+'">Go to '+PREV.title.replace(/[<>&]/g,"")+'</a></div>';
}
var admin=false; try{ var ro=(_tutorobject.current_user||{}).roles||[]; admin=ro.indexOf("administrator")>=0; }catch(e){}
if(!PREV||admin||window.LS_LESSON_OPEN===true){ mount(); return; }
root.innerHTML='<div class="ls-lock"><p>Loading your lesson…</p></div>';
fetch(PREV.url,{credentials:"same-origin",cache:"no-store"}).then(function(r){return r.text();}).then(function(h){
  if(/class="tutor-mark-as-complete-button[^"]*\bcompleted\b/.test(h)) mount();
  else locked("Lessons open one after the other. Finish <b>"+PREV.title.replace(/[<>&]/g,"")+"</b> first: go to its Results page at the end, and this lesson opens automatically.");
}).catch(function(){ locked("We could not check your progress. Check your internet connection and reload this page."); });
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",LS_BOOT); else LS_BOOT();
})();""" % {"audio": json.dumps(audio_url), "prev": json.dumps(prev)}
block = '<div id="ls-lesson"></div>\n<script type="text/plain" id="ls-lesson-data">' + base64.b64encode(html).decode() + '</script>\n<script src="data:text/javascript;base64,' + base64.b64encode(js.encode()).decode() + '"></script>'
open(out, "w").write(block)
print(len(block))
