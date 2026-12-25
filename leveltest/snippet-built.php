const LS_LT_MODAL_CSS = <<<'LSLT_END'
.lslt-m{position:fixed;inset:0;z-index:100000;background:rgba(19,30,62,.55);display:flex;align-items:center;justify-content:center;padding:16px}
.lslt-mbox{background:#fff;border-radius:20px;max-width:560px;width:100%;max-height:92vh;overflow:auto;padding:26px 24px;font-family:Inter,sans-serif;color:#1f2a48;box-shadow:0 30px 60px -20px rgba(11,26,69,.5)}
.lslt-mbox h2{font:800 1.5rem "Plus Jakarta Sans",sans-serif;margin:0 0 10px}
.lslt-mbox p{margin:0 0 14px;line-height:1.55;color:#56617f}
.lslt-mbtn{display:block;text-align:center;background:#d9545a;color:#fff!important;text-decoration:none!important;border-radius:12px;padding:13px 18px;font:700 16px "Plus Jakarta Sans",sans-serif;margin-bottom:18px}
.lslt-mbox .lslt-mlab{font-weight:700;color:#1f2a48;margin-bottom:8px}
.lslt-mlv{display:grid;gap:8px}
.lslt-mlvb{display:flex;gap:12px;align-items:center;text-align:left;background:#fbfcfe;border:1.5px solid #d6e0f0;border-radius:12px;padding:10px 14px;cursor:pointer;font:500 15px Inter,sans-serif;color:#1f2a48}
.lslt-mlvb:hover{border-color:#1b2a55}
.lslt-mlvb.on{border-color:#1b2a55;background:#eef3fa}
.lslt-mlvb b{font:800 18px "Plus Jakarta Sans",sans-serif;color:#1b2a55;min-width:34px}
.lslt-mlvb:disabled{opacity:.6;cursor:default}
.lslt-mmsg{min-height:1em;margin-top:8px!important}
.lslt-mclose{background:none;border:0;color:#56617f;text-decoration:underline;cursor:pointer;font:500 14px Inter,sans-serif;padding:6px 0}
LSLT_END;
const LS_LT_MODAL_JS = <<<'LSLT_END'
/* "Votre niveau" box on the course page: take the test, or choose the level (window.LS_LT_M from the snippet). */
(function () {
  var M = window.LS_LT_M; if (!M) return;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var wrap = null;
  function open(force) {
    if (wrap) return;
    wrap = el('div', 'lslt-m'); wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true');
    var box = el('div', 'lslt-mbox');
    box.appendChild(el('h2', '', 'Votre niveau'));
    var p = el('p', '', M.tx); p.setAttribute('dir', 'auto'); if (M.rtl) p.style.textAlign = 'right'; box.appendChild(p);
    var t = el('a', 'lslt-mbtn', 'Passer le test de niveau'); t.href = M.test; box.appendChild(t);
    box.appendChild(el('p', 'lslt-mlab', 'Je connais mon niveau :'));
    var g = el('div', 'lslt-mlv'), msg = el('p', 'lslt-mmsg', '');
    M.levels.forEach(function (L) {
      var b = el('button', 'lslt-mlvb' + (L.n === M.now ? ' on' : '')); b.type = 'button';
      b.appendChild(el('b', '', L.cefr)); b.appendChild(el('span', '', L.title));
      b.onclick = function () {
        [].forEach.call(g.children, function (x) { x.disabled = true; });
        msg.textContent = '…';
        fetch(M.api, {method: 'POST', credentials: 'same-origin', headers: {'Content-Type': 'application/json', 'X-WP-Nonce': M.nonce}, body: JSON.stringify({level: L.n, source: 'choice'})})
          .then(function (r) { if (!r.ok) throw 0; return r.json(); })
          .then(function (j) { if (j.url) location.href = j.url; else location.reload(); })
          .catch(function () { [].forEach.call(g.children, function (x) { x.disabled = false; }); msg.textContent = 'Erreur. Réessayez.'; });
      };
      g.appendChild(b);
    });
    box.appendChild(g); box.appendChild(msg);
    if (!force) {
      var c = el('button', 'lslt-mclose', 'Fermer'); c.type = 'button';
      c.onclick = function () { wrap.remove(); wrap = null; };
      box.appendChild(c);
      wrap.addEventListener('click', function (e) { if (e.target === wrap) c.onclick(); });
    }
    wrap.appendChild(box); document.body.appendChild(wrap);
  }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.lslt-open')) open(false); });
  if (M.force) open(true);
})();

LSLT_END;
const LS_LT_CSS = <<<'LSLT_END'
.lslt{max-width:720px;margin:0 auto;font-family:Inter,sans-serif;color:#1f2a48}
.lslt-card{background:#fff;border:1px solid #dfe6f2;border-radius:18px;padding:26px 24px;box-shadow:0 6px 24px rgba(27,42,85,.06)}
.lslt h2{font-family:"Plus Jakarta Sans",sans-serif;font-weight:800;font-size:1.6rem;margin:0 0 14px}
.lslt p{line-height:1.6;margin:0 0 12px}
.lslt-rtl [dir=auto]{text-align:right}
.lslt-btn{display:inline-block;background:#d9545a;color:#fff!important;border:0;border-radius:999px;padding:12px 24px;font:600 1rem Inter,sans-serif;cursor:pointer;text-decoration:none;margin:8px 10px 4px 0}
.lslt-btn:disabled{opacity:.45;cursor:default}
.lslt-btn2{background:#1b2a55}
.lslt-beg{margin:18px 0 6px;padding:14px 16px;background:#eef3fa;border-radius:12px}
.lslt-beg span{display:block;color:#56617f;font-size:.93rem;margin-top:4px}
.lslt-disc{color:#56617f;font-size:.85rem;margin-top:18px!important}
.lslt-prev{font-weight:600}
.lslt-prog{font-size:.85rem;color:#56617f;margin-bottom:16px}
.lslt-bar{height:6px;background:#eef3fa;border-radius:6px;margin-top:6px;overflow:hidden}
.lslt-bar i{display:block;height:100%;background:#1b2a55;border-radius:6px}
.lslt-inst{color:#56617f;font-size:.95rem}
.lslt-text{background:#fbf6ea;border-radius:12px;padding:14px 16px;margin:0 0 14px}
.lslt-text p{margin:0 0 6px}
.lslt-q{font-size:1.15rem;font-weight:600;margin:6px 0 12px}
.lslt-q p{margin:0 0 4px}
.lslt-gap{display:inline-block;min-width:70px;border-bottom:2px solid #1b2a55;text-align:center;color:#8a93ab}
.lslt-opts{display:grid;gap:10px;margin:0 0 16px}
.lslt-opt{text-align:left;background:#fbfcfe;border:1.5px solid #d6e0f0;border-radius:12px;padding:12px 14px;font:500 1rem Inter,sans-serif;color:#1f2a48;cursor:pointer}
.lslt-opt:hover{border-color:#8fa3c8}
.lslt-opt.on{border-color:#1b2a55;background:#eef3fa;box-shadow:inset 0 0 0 1px #1b2a55}
.lslt-dk{color:#56617f;font-style:italic}
.lslt-play{background:#1b2a55;margin-bottom:14px}
.lslt-level{font-family:"Plus Jakarta Sans",sans-serif;font-weight:800;font-size:1.35rem;color:#d9545a}
.lslt-saved{color:#56617f;font-size:.92rem}
@media(max-width:600px){.lslt-card{padding:20px 16px}.lslt-btn{width:100%;text-align:center;margin-right:0}}
.lslt-crs{display:grid;gap:14px;margin:18px 0 8px}
.lslt-crsc{position:relative;display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid #d3def0;border-radius:18px;padding:20px;text-decoration:none!important;color:#1f2a48!important}
a.lslt-crsc:hover{border-color:#b9c6ea;box-shadow:0 14px 32px -20px rgba(11,26,69,.45)}
.lslt-crsc.rec{background:#eef3fa;border:2px solid #1b2a55;padding-top:30px}
.lslt-rec{position:absolute;top:-12px;left:18px;font-style:normal;background:#1b2a55;color:#fff;border-radius:999px;padding:3px 12px;font:700 12px "Plus Jakarta Sans",sans-serif;letter-spacing:.03em}
.lslt-crsc small{color:#d9545a;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.lslt-crsc b{font:800 19px/1.25 "Plus Jakarta Sans",sans-serif}
.lslt-crsc span{color:#56617f;font-size:15px;line-height:1.5}
.lslt-crsc em{font-style:normal;margin-top:8px;display:flex;justify-content:center;align-items:center;min-height:44px;border-radius:12px;background:#d9545a;color:#fff;font:700 15px "Plus Jakarta Sans",sans-serif}
.lslt-crsc.soon em{background:#dfe5f0;color:#56617f}
.lslt-why{background:#fbfcfe;border:1px solid #dfe6f2;border-radius:14px;padding:14px 16px;margin:4px 0 16px}
.lslt-parts{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.lslt-part{display:flex;flex-direction:column;align-items:center;min-width:84px;border-radius:10px;padding:8px 10px;background:#eef3fa}
.lslt-part b{font:800 16px "Plus Jakarta Sans",sans-serif}
.lslt-part span{font-weight:600}
.lslt-part em{font-style:normal;font-size:12px;color:#56617f}
.lslt-part.ok{background:#e3f4ec}.lslt-part.mid{background:#fdf3dc}.lslt-part.low{background:#fbe5e6}
.lslt-skills{font-size:.92rem;color:#1f2a48;margin-bottom:6px!important}
.lslt-whytx{font-size:.88rem;color:#56617f;margin:0!important}
LSLT_END;
const LS_LT_JS = <<<'LSLT_END'
// Interface text of the level test in the student's language (English if none). Button names stay in French.
var LT_TX = {
en: {why: "Each part has 10 questions (grammar, vocabulary, reading, listening). With 7 or more right, you pass the part. With 5 or 6, you still get the next part as a second chance. You start at the highest level you passed.", intro1: "This free test finds the right level for you in the course.", intro2: "It takes 5 to 30 minutes. The questions get harder part by part, and the test stops when they become too hard for you. You will not see the answers.", intro3: "If you do not know an answer, click « Je ne sais pas » instead of guessing. It gives a more accurate result.", beg: "I am a complete beginner: start at Level 1 without the test.", gap: "Choose the word that completes the sentence.", mc: "Choose the right answer.", read: "Read the text and answer the question.", listen: "Click « Écouter » and answer the question. You can listen 2 times.", res1: "You start the course at this level, with its Lesson 1.", resLow: "The lessons of the lower levels stay open, so you can review them.", saveGuest: "Your result is saved in this browser. Create your account or log in on this browser to keep it.", saveAcc: "Your result is saved in your account.", disc: "This is a LinguaSolo placement test. It is not an official TCF, TEF or NCLC result.", err: "The result could not be saved. Please check your connection and try again."},
ar: {why: "كل جزء فيه 10 أسئلة (قواعد، مفردات، قراءة، استماع). إذا أجبت عن 7 أو أكثر بشكل صحيح تنجح في الجزء. وإذا أجبت عن 5 أو 6 تحصل على الجزء التالي كفرصة ثانية. تبدأ من أعلى مستوى نجحت فيه.", intro1: "هذا الاختبار المجاني يحدد المستوى المناسب لك في الدورة.", intro2: "يستغرق من 5 إلى 30 دقيقة. تصبح الأسئلة أصعب جزءًا بعد جزء، ويتوقف الاختبار عندما تصبح صعبة جدًا عليك. لن ترى الإجابات.", intro3: "إذا كنت لا تعرف الإجابة، اضغط « Je ne sais pas » بدلًا من التخمين. هكذا تكون النتيجة أدق.", beg: "أنا مبتدئ تمامًا: أبدأ من المستوى 1 بدون اختبار.", gap: "اختر الكلمة التي تكمل الجملة.", mc: "اختر الإجابة الصحيحة.", read: "اقرأ النص وأجب عن السؤال.", listen: "اضغط « Écouter » ثم أجب عن السؤال. يمكنك الاستماع مرتين.", res1: "ستبدأ الدورة في هذا المستوى، من الدرس 1.", resLow: "دروس المستويات الأدنى تبقى مفتوحة لتراجعها.", saveGuest: "نتيجتك محفوظة في هذا المتصفح. أنشئ حسابك أو سجّل الدخول من هذا المتصفح للاحتفاظ بها.", saveAcc: "نتيجتك محفوظة في حسابك.", disc: "هذا اختبار تحديد مستوى من LinguaSolo، وليس نتيجة رسمية لـ TCF أو TEF أو NCLC.", err: "تعذّر حفظ النتيجة. تحقق من اتصالك وحاول مرة أخرى."},
es: {why: "Cada parte tiene 10 preguntas (gramática, vocabulario, lectura, comprensión oral). Con 7 o más correctas, apruebas la parte. Con 5 o 6, haces igualmente la parte siguiente como segunda oportunidad. Empiezas en el nivel más alto que aprobaste.", intro1: "Esta prueba gratuita encuentra el nivel adecuado para ti en el curso.", intro2: "Dura de 5 a 30 minutos. Las preguntas son más difíciles en cada parte y la prueba se detiene cuando son demasiado difíciles para ti. No verás las respuestas.", intro3: "Si no sabes una respuesta, haz clic en « Je ne sais pas » en lugar de adivinar. Así el resultado es más preciso.", beg: "Soy principiante total: empiezo en el Nivel 1 sin la prueba.", gap: "Elige la palabra que completa la frase.", mc: "Elige la respuesta correcta.", read: "Lee el texto y responde a la pregunta.", listen: "Haz clic en « Écouter » y responde a la pregunta. Puedes escuchar 2 veces.", res1: "Empiezas el curso en este nivel, con su Lección 1.", resLow: "Las lecciones de los niveles inferiores siguen abiertas para que puedas repasarlas.", saveGuest: "Tu resultado está guardado en este navegador. Crea tu cuenta o inicia sesión en este navegador para conservarlo.", saveAcc: "Tu resultado está guardado en tu cuenta.", disc: "Es una prueba de nivel de LinguaSolo. No es un resultado oficial de TCF, TEF ni NCLC.", err: "No se pudo guardar el resultado. Revisa tu conexión e inténtalo de nuevo."},
fa: {why: "هر بخش ۱۰ سؤال دارد (دستور زبان، واژگان، خواندن، شنیدن). با ۷ پاسخ درست یا بیشتر، آن بخش را قبول می‌شوید. با ۵ یا ۶، بخش بعدی را به عنوان فرصت دوم می‌گیرید. از بالاترین سطحی که قبول شده‌اید شروع می‌کنید.", intro1: "این آزمون رایگان سطح مناسب شما را در دوره پیدا می‌کند.", intro2: "۵ تا ۳۰ دقیقه طول می‌کشد. سؤال‌ها بخش به بخش سخت‌تر می‌شوند و وقتی برای شما خیلی سخت شوند، آزمون متوقف می‌شود. پاسخ‌ها را نمی‌بینید.", intro3: "اگر پاسخی را نمی‌دانید، به جای حدس زدن روی « Je ne sais pas » کلیک کنید. نتیجه دقیق‌تر می‌شود.", beg: "کاملاً مبتدی هستم: بدون آزمون از سطح ۱ شروع می‌کنم.", gap: "کلمه‌ای را انتخاب کنید که جمله را کامل می‌کند.", mc: "پاسخ درست را انتخاب کنید.", read: "متن را بخوانید و به سؤال پاسخ دهید.", listen: "روی « Écouter » کلیک کنید و به سؤال پاسخ دهید. می‌توانید ۲ بار گوش دهید.", res1: "دوره را از این سطح و از درس ۱ آن شروع می‌کنید.", resLow: "درس‌های سطح‌های پایین‌تر باز می‌مانند تا بتوانید مرور کنید.", saveGuest: "نتیجه شما در این مرورگر ذخیره شد. برای نگه داشتن آن، در همین مرورگر حساب بسازید یا وارد شوید.", saveAcc: "نتیجه شما در حسابتان ذخیره شد.", disc: "این آزمون تعیین سطح LinguaSolo است و نتیجه رسمی TCF، TEF یا NCLC نیست.", err: "ذخیره نتیجه ممکن نشد. اتصال خود را بررسی کنید و دوباره امتحان کنید."},
ru: {why: "В каждой части 10 вопросов (грамматика, лексика, чтение, аудирование). 7 и больше правильных ответов — часть пройдена. При 5 или 6 вы всё равно получаете следующую часть как второй шанс. Вы начинаете с самого высокого пройденного уровня.", intro1: "Этот бесплатный тест определяет подходящий для вас уровень курса.", intro2: "Он занимает от 5 до 30 минут. Вопросы становятся сложнее с каждой частью, и тест останавливается, когда они становятся для вас слишком трудными. Ответы не показываются.", intro3: "Если вы не знаете ответа, нажмите « Je ne sais pas », а не угадывайте. Так результат будет точнее.", beg: "Я совсем начинающий: начать с уровня 1 без теста.", gap: "Выберите слово, которое дополняет предложение.", mc: "Выберите правильный ответ.", read: "Прочитайте текст и ответьте на вопрос.", listen: "Нажмите « Écouter » и ответьте на вопрос. Слушать можно 2 раза.", res1: "Вы начинаете курс с этого уровня, с его урока 1.", resLow: "Уроки более низких уровней остаются открытыми, чтобы вы могли их повторить.", saveGuest: "Результат сохранён в этом браузере. Создайте аккаунт или войдите в этом браузере, чтобы его сохранить.", saveAcc: "Результат сохранён в вашем аккаунте.", disc: "Это тест на определение уровня LinguaSolo. Это не официальный результат TCF, TEF или NCLC.", err: "Не удалось сохранить результат. Проверьте подключение и попробуйте ещё раз."},
pt: {why: "Cada parte tem 10 perguntas (gramática, vocabulário, leitura, compreensão oral). Com 7 ou mais certas, você passa na parte. Com 5 ou 6, você faz a parte seguinte como segunda chance. Você começa no nível mais alto em que passou.", intro1: "Este teste gratuito encontra o nível certo para você no curso.", intro2: "Leva de 5 a 30 minutos. As perguntas ficam mais difíceis a cada parte, e o teste para quando ficam difíceis demais para você. Você não verá as respostas.", intro3: "Se não souber uma resposta, clique em « Je ne sais pas » em vez de adivinhar. Assim o resultado fica mais preciso.", beg: "Sou iniciante total: começo no Nível 1 sem o teste.", gap: "Escolha a palavra que completa a frase.", mc: "Escolha a resposta certa.", read: "Leia o texto e responda à pergunta.", listen: "Clique em « Écouter » e responda à pergunta. Você pode ouvir 2 vezes.", res1: "Você começa o curso neste nível, com a Lição 1.", resLow: "As lições dos níveis abaixo continuam abertas para você revisar.", saveGuest: "Seu resultado está salvo neste navegador. Crie sua conta ou entre neste navegador para mantê-lo.", saveAcc: "Seu resultado está salvo na sua conta.", disc: "Este é um teste de nível da LinguaSolo. Não é um resultado oficial de TCF, TEF ou NCLC.", err: "Não foi possível salvar o resultado. Verifique sua conexão e tente de novo."},
zh: {why: "每部分有 10 道题（语法、词汇、阅读、听力）。答对 7 道或以上即通过该部分。答对 5 或 6 道，仍可做下一部分作为第二次机会。你将从通过的最高级别开始。", intro1: "这个免费测试帮你找到课程中适合你的级别。", intro2: "需要 5 到 30 分钟。题目一部分比一部分难，题目对你太难时测试就会结束。你不会看到答案。", intro3: "如果不知道答案，请点击 « Je ne sais pas »，不要猜。这样结果更准确。", beg: "我是零基础：不做测试，直接从第 1 级开始。", gap: "选择能补全句子的词。", mc: "选择正确答案。", read: "阅读短文并回答问题。", listen: "点击 « Écouter » 然后回答问题。可以听 2 遍。", res1: "你将从这个级别的第 1 课开始学习。", resLow: "较低级别的课程仍然开放，你可以复习。", saveGuest: "你的结果已保存在这个浏览器中。请在这个浏览器中注册或登录以保留结果。", saveAcc: "你的结果已保存到你的账户。", disc: "这是 LinguaSolo 的分级测试，不是 TCF、TEF 或 NCLC 的官方成绩。", err: "无法保存结果。请检查网络后重试。"}
};

var LT_ITEMS={"A1": [{"s": "g", "t": "gap", "q": "— Tu ___ d'où ?\n— Je suis du Ghana.", "o": ["es", "est", "suis", "êtes"], "a": 0}, {"s": "g", "t": "gap", "q": "Je ___ étudiante.", "o": ["suis", "es", "est", "ai"], "a": 0}, {"s": "g", "t": "gap", "q": "Nous ___ deux enfants.", "o": ["avons", "sommes", "avez", "ont"], "a": 0}, {"s": "g", "t": "gap", "q": "Elle habite ___ Canada.", "o": ["au", "en", "à", "aux"], "a": 0}, {"s": "v", "t": "mc", "q": "— Vous vous appelez comment ?\n— ___", "o": ["Je m'appelle Priya.", "J'ai vingt-cinq ans.", "Je vais bien, merci.", "C'est lundi."], "a": 0}, {"s": "v", "t": "mc", "q": "Le contraire de « grand », c'est…", "o": ["petit", "gros", "jeune", "long"], "a": 0}, {"s": "r", "t": "read", "txt": "Boulangerie Kofi\nOuverte du lundi au samedi, de 7 h à 19 h.\nFermée le dimanche.", "q": "Quel jour la boulangerie est-elle fermée ?", "o": ["le dimanche", "le lundi", "le samedi", "le mercredi"], "a": 0}, {"s": "r", "t": "read", "txt": "Salut Marco,\nJe suis à la bibliothèque avec Sofia. Ce soir, on mange ensemble à la maison ?\nAna", "q": "Où est Ana maintenant ?", "o": ["à la bibliothèque", "à la maison", "au restaurant", "au travail"], "a": 0}, {"s": "l", "t": "listen", "q": "Quel est le métier de Karim ?", "o": ["ingénieur", "professeur", "médecin", "étudiant"], "ans": 0}, {"s": "l", "t": "listen", "q": "Où est la pharmacie ?", "o": ["à côté de la banque", "en face de la gare", "loin d'ici", "dans le parc"], "ans": 0}], "A2": [{"s": "g", "t": "gap", "q": "Hier, nous ___ au cinéma.", "o": ["sommes allés", "avons allé", "allons", "irons"], "a": 0}, {"s": "g", "t": "gap", "q": "— Tu connais Léa ?\n— Oui, je ___ connais bien.", "o": ["la", "lui", "le", "leur"], "a": 0}, {"s": "g", "t": "gap", "q": "Quand j'étais petit, je ___ souvent chez ma grand-mère.", "o": ["allais", "suis allé", "irai", "vais"], "a": 0}, {"s": "g", "t": "gap", "q": "Dans deux ans, nous ___ en Ontario.", "o": ["habiterons", "habitions", "avons habité", "habitiez"], "a": 0}, {"s": "v", "t": "mc", "q": "Pour envoyer une lettre, je vais…", "o": ["à la poste", "à la pharmacie", "à la boulangerie", "à la piscine"], "a": 0}, {"s": "v", "t": "gap", "q": "Il fait très froid aujourd'hui. Mets ton ___ !", "o": ["manteau", "maillot de bain", "short", "sandales"], "a": 0}, {"s": "r", "t": "read", "txt": "Bonjour à tous,\nLa réunion des parents d'élèves aura lieu mardi à 18 h dans la salle 12, et non à la bibliothèque comme prévu. Merci de prévenir les autres parents.\nMme Okafor", "q": "Qu'est-ce qui a changé ?", "o": ["le lieu de la réunion", "le jour de la réunion", "l'heure de la réunion", "la personne qui organise la réunion"], "a": 0}, {"s": "r", "t": "read", "txt": "Piscine municipale\nFermeture exceptionnelle du 3 au 10 juillet pour travaux.\nPendant cette période, les abonnés peuvent utiliser gratuitement la piscine du quartier Saint-Roch.", "q": "Que peuvent faire les abonnés pendant la fermeture ?", "o": ["aller gratuitement dans une autre piscine", "demander un remboursement", "nager seulement le soir", "acheter un nouvel abonnement"], "a": 0}, {"s": "l", "t": "listen", "q": "Pourquoi le cabinet appelle-t-il ?", "o": ["pour changer le jour du rendez-vous", "pour annuler le rendez-vous", "pour demander un document", "pour changer l'heure du rendez-vous"], "ans": 0}, {"s": "l", "t": "listen", "q": "Quel est l'avantage de l'appartement ?", "o": ["Il est près de son travail.", "Il est très grand.", "Il n'est pas cher.", "Il est près d'un arrêt de bus."], "ans": 0}], "B1": [{"s": "g", "t": "gap", "q": "Je cherche un collègue ___ parle espagnol.", "o": ["qui", "que", "dont", "où"], "a": 0}, {"s": "g", "t": "gap", "q": "Si j'avais plus de temps, j'___ le piano.", "o": ["apprendrais", "apprendrai", "apprenais", "aurai appris"], "a": 0}, {"s": "g", "t": "gap", "q": "Il faut que tu ___ ce formulaire avant lundi.", "o": ["remplisses", "remplis", "rempliras", "remplissais"], "a": 0}, {"s": "g", "t": "gap", "q": "C'est le livre ___ je t'ai parlé.", "o": ["dont", "que", "qui", "où"], "a": 0}, {"s": "v", "t": "gap", "q": "Mon contrat se termine en juin et je ne sais pas encore s'il sera ___.", "o": ["renouvelé", "remboursé", "retraité", "réservé"], "a": 0}, {"s": "v", "t": "gap", "q": "Le magasin était fermé, ___ nous sommes rentrés sans rien acheter.", "o": ["donc", "pourtant", "car", "sauf"], "a": 0}, {"s": "r", "t": "read", "txt": "L'association Bon Voisinage cherche des bénévoles pour aider des personnes âgées à faire leurs courses, deux heures par semaine. Aucune expérience n'est demandée. Une voiture n'est pas obligatoire : beaucoup de nos bénévoles se déplacent à pied.", "q": "Que faut-il pour devenir bénévole ?", "o": ["donner deux heures par semaine", "avoir une voiture", "avoir déjà de l'expérience", "être une personne âgée"], "a": 0}, {"s": "r", "t": "read", "txt": "Depuis l'an dernier, notre entreprise permet aux employés de travailler de chez eux deux jours par semaine. Selon une enquête interne, 80 % d'entre eux se disent plus satisfaits. Cependant, certains regrettent le manque de contact avec leurs collègues.", "q": "Quel inconvénient le texte mentionne-t-il ?", "o": ["moins de contacts entre collègues", "des employés moins satisfaits", "plus d'heures de travail", "des salaires plus bas"], "a": 0}, {"s": "l", "t": "listen", "q": "Quel est l'objectif du maire ?", "o": ["réduire la circulation des voitures dans le centre", "organiser une course cycliste", "construire de nouveaux parkings", "rénover les routes de la ville"], "ans": 0}, {"s": "l", "t": "listen", "q": "Qu'est-ce qui pose problème à cet homme ?", "o": ["le temps de trajet", "le salaire", "ses collègues", "le travail, qui est ennuyeux"], "ans": 0}], "B2": [{"s": "g", "t": "gap", "q": "Bien qu'il ___ beaucoup travaillé, il n'a pas réussi l'examen.", "o": ["ait", "a", "avait", "aurait"], "a": 0}, {"s": "g", "t": "gap", "q": "Si tu m'avais prévenu, je ___ venu te chercher.", "o": ["serais", "serai", "étais", "aurais"], "a": 0}, {"s": "g", "t": "gap", "q": "La réunion a été reportée ___ l'absence de la directrice.", "o": ["en raison de", "grâce à", "afin de", "au lieu de"], "a": 0}, {"s": "g", "t": "gap", "q": "Les candidats ___ dossier est incomplet seront contactés par courriel.", "o": ["dont le", "dont", "que le", "auxquels le"], "a": 0}, {"s": "v", "t": "mc", "q": "Malgré les critiques, la directrice n'a pas « baissé les bras ». Cela veut dire qu'elle…", "o": ["n'a pas abandonné", "a démissionné", "s'est excusée", "a perdu patience"], "a": 0}, {"s": "v", "t": "mc", "q": "Le gouvernement a décidé de « revoir à la hausse » le budget de la santé. Cela veut dire qu'il va…", "o": ["l'augmenter", "le diminuer", "le supprimer", "le garder tel quel"], "a": 0}, {"s": "r", "t": "read", "txt": "Longtemps considérée comme un loisir de retraités, la randonnée attire désormais un public beaucoup plus jeune. Les professionnels du tourisme y voient une aubaine, mais les gestionnaires des parcs s'inquiètent : certains sentiers, trop fréquentés, se dégradent plus vite qu'on ne peut les entretenir.", "q": "Quel problème le texte soulève-t-il ?", "o": ["l'usure des sentiers due au nombre de randonneurs", "le manque de jeunes randonneurs", "la baisse du tourisme", "le prix d'entrée des parcs"], "a": 0}, {"s": "r", "t": "read", "txt": "Certains voient dans le télétravail une révolution qui libère les salariés des contraintes du bureau. Pourtant, cette liberté a un prix : la frontière entre vie professionnelle et vie privée devient floue, et beaucoup finissent par travailler davantage qu'avant.", "q": "Quelle est la position de l'auteur ?", "o": ["Il nuance les avantages du télétravail.", "Il est entièrement favorable au télétravail.", "Il demande l'interdiction du télétravail.", "Il ne donne aucun avis."], "a": 0}, {"s": "l", "t": "listen", "q": "Que montre l'étude ?", "o": ["Les jeunes lisent autant, mais sur d'autres supports.", "Les jeunes lisent beaucoup moins qu'avant.", "Les livres sur papier progressent.", "La lecture sur écran est plus concentrée."], "ans": 0}, {"s": "l", "t": "listen", "q": "Que pense cet homme de son choix ?", "o": ["Il est satisfait malgré un revenu plus bas.", "Il regrette son ancien poste.", "Il gagne plus qu'avant.", "Il veut retrouver un poste stable."], "ans": 0}], "C1": [{"s": "g", "t": "gap", "q": "Pour peu qu'on lui ___ le temps, il trouvera une solution.", "o": ["laisse", "laissera", "laissait", "a laissé"], "a": 0}, {"s": "g", "t": "gap", "q": "Quoi qu'il ___, je maintiendrai ma décision.", "o": ["arrive", "arrivera", "arrivait", "est arrivé"], "a": 0}, {"s": "g", "t": "gap", "q": "Il aurait fallu qu'elle ___ plus tôt pour éviter les embouteillages.", "o": ["parte", "partait", "partira", "est partie"], "a": 0}, {"s": "g", "t": "gap", "q": "Ce projet, ___ l'utilité reste à démontrer, coûtera plusieurs millions.", "o": ["dont", "duquel", "auquel", "que"], "a": 0}, {"s": "v", "t": "gap", "q": "Le ministre a tenu des propos pour le moins ___ : personne n'a compris sa position.", "o": ["ambigus", "explicites", "limpides", "cohérents"], "a": 0}, {"s": "v", "t": "mc", "q": "« Il ne faut pas jeter le bébé avec l'eau du bain. » Cette expression signifie…", "o": ["qu'il ne faut pas tout rejeter à cause d'un seul défaut", "qu'il faut bien surveiller les enfants", "qu'il faut tout recommencer depuis le début", "qu'il faut économiser l'eau"], "a": 0}, {"s": "r", "t": "read", "txt": "Qu'on ne s'y trompe pas : si l'entreprise affiche aujourd'hui des ambitions écologiques, c'est moins par conviction que parce que ses clients l'exigent. Faut-il pour autant s'en plaindre ? Peu importe le motif, pourvu que les pratiques changent réellement.", "q": "Quelle est la position de l'auteur ?", "o": ["Les motivations comptent peu si les pratiques changent vraiment.", "L'entreprise agit par conviction sincère.", "Les clients ont tort d'exiger des changements.", "Il faut condamner l'entreprise pour son hypocrisie."], "a": 0}, {"s": "r", "t": "read", "txt": "À force de vouloir tout mesurer, nos institutions finissent par ne valoriser que ce qui se mesure. L'enseignant qui éveille la curiosité d'un élève ne figure dans aucun tableau de bord ; celui qui fait progresser les résultats aux tests, si. Le risque n'est pas tant l'évaluation elle-même que l'oubli de ce qu'elle laisse dans l'ombre.", "q": "Selon l'auteur, quel est le principal danger ?", "o": ["oublier ce que les mesures ne montrent pas", "évaluer le travail des enseignants", "supprimer les tests scolaires", "trop améliorer les résultats aux tests"], "a": 0}, {"s": "l", "t": "listen", "q": "Selon cet intervenant…", "o": ["l'effet principal concerne la circulation plus que le pouvoir d'achat", "la gratuité améliore surtout le pouvoir d'achat", "la gratuité n'a eu aucun effet", "les centres-villes sont plus encombrés qu'avant"], "ans": 0}, {"s": "l", "t": "listen", "q": "Quelle est l'attitude de cette femme ?", "o": ["Elle reconnaît l'intérêt du rapport tout en regrettant son retard.", "Elle rejette totalement le rapport.", "Elle pense que le rapport arrive au bon moment.", "Elle refuse de donner son avis."], "ans": 0}]};
/* LinguaSolo free level test. Needs window.LS_LT (printed by the snippet), LT_TX (ui-strings.js), LT_ITEMS (built from items.py). */
(function () {
  var C = window.LS_LT || {}, root = document.getElementById('ls-level-test');
  if (!root) return;
  var PER = 10, PASS = 7, SECOND = 5, BANDS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  var SK = {g: 'Grammaire', v: 'Vocabulaire', r: 'Lecture', l: 'Écoute'};
  var lang = (window.LS_WT && window.LS_WT.lang) || C.lang || '';
  try { lang = lang || localStorage.getItem('linguasolo:lang') || ''; } catch (e) {}
  var T = LT_TX[lang] || LT_TX.en;
  if (lang === 'ar' || lang === 'fa') root.classList.add('lslt-rtl');
  var audio = null, audioP = null;
  function loadAudio() {
    if (!audioP) audioP = fetch(C.audioUrl, {credentials: 'omit'}).then(function (r) { return r.text(); }).then(function (t) { var j = {}; t.split('\n').forEach(function (l) { var i = l.indexOf(' '); if (i > 0 && l.indexOf('LinguaSolo') !== 0) j[l.slice(0, i)] = 'data:audio/mpeg;base64,' + l.slice(i + 1).trim(); }); audio = j; return j; });
    return audioP;
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function tx(tag, cls, s) { var e = el(tag, cls, s); e.setAttribute('dir', 'auto'); return e; } // student-language text
  function shuffle(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function levelInfo(n) { var L = (C.levels || [])[n - 1] || {}; return {title: L.title || ('Level ' + n), url: L.url || ''}; }
  function clear() { root.innerHTML = ''; window.scrollTo({top: Math.max(0, root.getBoundingClientRect().top + window.scrollY - 90)}); }

  var S;
  function intro() {
    clear();
    var c = el('div', 'lslt-card');
    if (!document.querySelector('h1')) c.appendChild(el('h2', '', 'Test de niveau gratuit')); // the page title already says it
    c.appendChild(tx('p', '', T.intro1));
    c.appendChild(tx('p', '', T.intro2));
    c.appendChild(tx('p', '', T.intro3));
    if (C.level) c.appendChild(el('p', 'lslt-prev', 'Votre niveau actuel : ' + levelInfo(C.level).title));
    var b = el('button', 'lslt-btn', 'Commencer le test'); b.type = 'button';
    b.onclick = function () { S = {band: 0, i: 0, score: [0, 0, 0, 0, 0], sk: {}, ans: [], start: Date.now()}; loadAudio(); question(); };
    c.appendChild(b);
    var beg = el('div', 'lslt-beg');
    var bb = el('button', 'lslt-btn lslt-btn2', 'Je débute en français'); bb.type = 'button';
    bb.onclick = function () { S = {band: 0, i: 0, score: [0, 0, 0, 0, 0], sk: {}, ans: [], start: Date.now(), beginner: true}; finish(1); };
    beg.appendChild(bb); beg.appendChild(tx('span', '', T.beg));
    c.appendChild(beg);
    c.appendChild(tx('p', 'lslt-disc', T.disc));
    root.appendChild(c);
  }

  function question() {
    clear();
    var band = BANDS[S.band], it = LT_ITEMS[band][S.i], key = band + '-' + S.i;
    var c = el('div', 'lslt-card');
    var pr = el('div', 'lslt-prog');
    pr.appendChild(el('span', '', 'Partie ' + (S.band + 1) + ' sur 5 · Question ' + (S.i + 1) + ' sur ' + PER));
    var bar = el('div', 'lslt-bar'), fill = el('i'); fill.style.width = ((S.band * PER + S.i) / (5 * PER) * 100) + '%'; bar.appendChild(fill); pr.appendChild(bar);
    c.appendChild(pr);
    c.appendChild(tx('p', 'lslt-inst', T[it.t]));
    if (it.t === 'read') { var r = el('div', 'lslt-text'); it.txt.split('\n').forEach(function (l) { r.appendChild(el('p', '', l)); }); c.appendChild(r); }
    if (it.t === 'listen') {
      var left = 2, lb = el('button', 'lslt-btn lslt-play', 'Écouter (2)'); lb.type = 'button';
      var player = null;
      lb.onclick = function () {
        if (left <= 0 || (player && !player.paused)) return;
        lb.disabled = true; lb.textContent = '…';
        loadAudio().then(function () {
          player = new Audio(audio[key]); left--;
          lb.textContent = 'Écoute en cours';
          player.onended = function () { lb.textContent = 'Écouter (' + left + ')'; lb.disabled = left <= 0; };
          player.play().catch(function () { left++; lb.disabled = false; lb.textContent = 'Écouter (' + left + ')'; });
        }).catch(function () { lb.disabled = false; lb.textContent = 'Écouter (' + left + ')'; });
      };
      c.appendChild(lb);
      S.stop = function () { if (player) player.pause(); };
    } else S.stop = null;
    var q = el('div', 'lslt-q');
    it.q.split('\n').forEach(function (l) {
      var p = el('p');
      var parts = l.split('___');
      p.appendChild(document.createTextNode(parts[0]));
      if (parts.length > 1) { p.appendChild(el('span', 'lslt-gap', '…')); p.appendChild(document.createTextNode(parts[1])); }
      q.appendChild(p);
    });
    c.appendChild(q);
    var right = it.t === 'listen' ? it.ans : it.a, pick = null, opts = el('div', 'lslt-opts'), next;
    shuffle(it.o.length).forEach(function (k) {
      var o = el('button', 'lslt-opt', it.o[k]); o.type = 'button';
      o.onclick = function () { pick = k; [].forEach.call(opts.children, function (x) { x.classList.remove('on'); }); o.classList.add('on'); next.disabled = false; };
      opts.appendChild(o);
    });
    var dk = el('button', 'lslt-opt lslt-dk', 'Je ne sais pas'); dk.type = 'button';
    dk.onclick = function () { pick = -1; [].forEach.call(opts.children, function (x) { x.classList.remove('on'); }); dk.classList.add('on'); next.disabled = false; };
    opts.appendChild(dk);
    c.appendChild(opts);
    next = el('button', 'lslt-btn', 'Suivant'); next.type = 'button'; next.disabled = true;
    next.onclick = function () {
      if (S.stop) S.stop();
      var ok = pick === right; if (ok) S.score[S.band]++;
      var k = S.sk[it.s] || (S.sk[it.s] = [0, 0]); k[1]++; if (ok) k[0]++;
      S.ans.push(key + ':' + (pick === -1 ? 'x' : ok ? '1' : '0'));
      S.i++;
      if (S.i < PER) return question();
      var sc = S.score[S.band], prev = S.band ? S.score[S.band - 1] : PER;
      // next part if passed, or as a second chance with 5-6 (but not after two weak parts in a row)
      var goOn = sc >= PASS || (sc >= SECOND && prev >= PASS);
      if (goOn && S.band < 4) { S.band++; S.i = 0; return question(); }
      finish(placement());
    };
    c.appendChild(next);
    root.appendChild(c);
  }

  // The three courses, as on the homepage cards. French & Exam is recommended for levels 1 to 3 (A1 to B1); TCF and TEF training
  // for B2+ (levels 4 and 5, Noussair 2026-12-25), which get French & Exam until the TCF and TEF training courses are live. No prices here.
  function courses(level, L) {
    var live = C.trialLive || [1], tc = C.trialCourses || {}, examLive = !!(tc.tcf || tc.tef);
    var recFrench = level <= 3 || !examLive;
    var box = el('div', 'lslt-crs');
    function card(o) {
      var a = el(o.href ? 'a' : 'div', 'lslt-crsc' + (o.rec ? ' rec' : '') + (o.href ? '' : ' soon'));
      if (o.href) a.href = o.href;
      if (o.rec) a.appendChild(el('i', 'lslt-rec', o.recTx || 'Recommended for you'));
      a.appendChild(el('small', '', o.tag)); a.appendChild(el('b', '', o.title)); a.appendChild(el('span', '', o.text));
      a.appendChild(el('em', '', o.href ? o.btn : 'Coming soon'));
      box.appendChild(a);
    }
    var fHref = C.enrolled && L.url ? L.url : (live.indexOf(level) >= 0 ? (C.home || '/') + '?ls_trial=' + level : '');
    card({rec: recFrench, tag: 'Full course · 5 levels', title: 'French & Exam TCF Canada / TEF Canada', text: 'Learn French from your first word up to C2, all four skills, with TCF and TEF practice in every lesson. You start at ' + L.title + ', Lesson 1.', btn: C.enrolled ? 'Start course' : 'Start the 1st lesson for free', href: fHref});
    var ex = 'For students who already speak French. Each lesson trains one exam task in four parts: about the task, the vocabulary you need, the strategy with model answers, and a simulation with several exercises.';
    card({rec: !recFrench && tc.tcf, recTx: 'Recommended for B2+', tag: 'Exam training only', title: 'TCF Canada training', text: ex, btn: 'Start the 1st training test for free', href: tc.tcf ? (C.home || '/') + '?ls_trial=tcf' : ''});
    card({rec: !recFrench && tc.tef, recTx: 'Recommended for B2+', tag: 'Exam training only', title: 'TEF Canada training', text: ex, btn: 'Start the 1st training test for free', href: tc.tef ? (C.home || '/') + '?ls_trial=tef' : ''});
    return box;
  }

  // level = number of the highest part passed (7+/10); every part before it was at least 5/10
  function why() {
    var w = el('div', 'lslt-why');
    var t = el('div', 'lslt-parts');
    for (var b = 0; b <= S.band; b++) {
      var sc = S.score[b], r = el('div', 'lslt-part ' + (sc >= PASS ? 'ok' : sc >= SECOND ? 'mid' : 'low'));
      r.appendChild(el('b', '', BANDS[b])); r.appendChild(el('span', '', sc + '/' + PER));
      r.appendChild(el('em', '', sc >= PASS ? 'réussi' : sc >= SECOND ? 'presque' : 'à travailler'));
      t.appendChild(r);
    }
    w.appendChild(t);
    var k = el('p', 'lslt-skills');
    k.textContent = ['g', 'v', 'r', 'l'].filter(function (x) { return S.sk[x]; }).map(function (x) { return SK[x] + ' ' + S.sk[x][0] + '/' + S.sk[x][1]; }).join(' · ');
    w.appendChild(k);
    w.appendChild(tx('p', 'lslt-whytx', T.why));
    return w;
  }

  function placement() { var top = 0; for (var b = 0; b <= S.band; b++) if (S.score[b] >= PASS) top = b + 1; return Math.max(1, top); }

  function finish(level) {
    var detail = {level: level, beginner: !!S.beginner, scores: S.score.slice(0, S.beginner ? 0 : S.band + 1), skills: S.sk, answers: S.ans, minutes: Math.round((Date.now() - S.start) / 6000) / 10, at: Math.floor(Date.now() / 1000)};
    try { localStorage.setItem('linguasolo:level', JSON.stringify(detail)); } catch (e) {}
    clear();
    var c = el('div', 'lslt-card'), L = levelInfo(level);
    c.appendChild(el('h2', '', 'Votre niveau'));
    c.appendChild(el('p', 'lslt-level', L.title));
    if (!S.beginner) c.appendChild(why());
    c.appendChild(tx('p', '', T.res1));
    if (level > 1) c.appendChild(tx('p', '', T.resLow));
    var msg = tx('p', 'lslt-saved', '');
    c.appendChild(msg);
    c.appendChild(courses(level, L));
    var again = el('button', 'lslt-btn lslt-btn2', 'Refaire le test'); again.type = 'button'; again.onclick = function () { C.level = level; intro(); };
    c.appendChild(again);
    c.appendChild(tx('p', 'lslt-disc', T.disc));
    root.appendChild(c);
    if (C.logged && C.api) {
      fetch(C.api, {method: 'POST', credentials: 'same-origin', headers: {'Content-Type': 'application/json', 'X-WP-Nonce': C.nonce}, body: JSON.stringify(detail)})
        .then(function (r) { if (!r.ok) throw 0; msg.textContent = T.saveAcc; C.level = level; })
        .catch(function () { msg.textContent = T.err; });
    } else msg.textContent = T.saveGuest;
  }
  intro();
})();

LSLT_END;

/**
 * LinguaSolo free level test (Code Snippets, run everywhere).
 *
 * Shortcode [ls_level_test] (page /test-de-niveau/) = placement test, 5 parts (A1, A2, B1, B2, C1), 8 questions
 * each; a part with at least 6 right opens the next one. Result = course level 1 to 5 (topics of course 45).
 * Saved in user meta ls_level (read by the lesson locks, Code Snippets 12) and ls_level_test (details).
 * Guests: localStorage "linguasolo:level", copied to the account the first time they are logged in.
 * Entry points: a box above "Add to cart" on product 67, at the top of course 45, and on the order received page.
 * Listening audio: base64 JSON in WP media, URL in option ls_lt_audio_url (default: media 374, level-test-audio-v2.txt). Not an official TCF/TEF/NCLC result.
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
	// the owner can read any student's last result (?user=ID); students read their own
	register_rest_route( 'linguasolo/v1', '/level', array(
		'methods'             => 'GET',
		'permission_callback' => function () { return is_user_logged_in(); },
		'callback'            => function ( WP_REST_Request $r ) {
			$uid = ( current_user_can( 'manage_options' ) && $r->get_param( 'user' ) ) ? (int) $r->get_param( 'user' ) : get_current_user_id();
			return array( 'level' => ls_lt_user_level( $uid ), 'now' => (int) get_user_meta( $uid, 'ls_level_now', true ), 'test' => json_decode( (string) get_user_meta( $uid, 'ls_level_test', true ) ) );
		},
	) );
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
			// ls_level (read by the lesson locks) only goes up, so lessons already open stay open when a student
			// moves down; ls_level_now is the level they chose last (where "start" takes them).
			update_user_meta( $uid, 'ls_level', max( $level, ls_lt_user_level( $uid ) ) );
			update_user_meta( $uid, 'ls_level_now', $level );
			$d['source'] = $r->get_param( 'source' ) === 'choice' ? 'choice' : 'test';
			update_user_meta( $uid, 'ls_level_test', wp_json_encode( $d ) );
			return array( 'ok' => true, 'level' => $level, 'url' => ls_lt_levels()[ $level - 1 ]['url'] );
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

function ls_lt_level_now( $uid = 0 ) {
	$uid = $uid ? $uid : get_current_user_id();
	$n = (int) get_user_meta( $uid, 'ls_level_now', true );
	return ( $n >= 1 && $n <= 5 ) ? $n : ls_lt_user_level( $uid );
}
function ls_lt_box_html( $on_course = false ) {
	$lvl = ls_lt_level_now();
	$levels = ls_lt_levels();
	$css = '.lslt-box{border:1px solid #d6e0f0;background:#eef3fa;border-radius:14px;padding:16px 18px;margin:0 0 18px;color:#1f2a48;font-family:Inter,sans-serif}.lslt-box strong{display:block;font-family:"Plus Jakarta Sans",sans-serif;font-size:1.05rem;margin-bottom:4px}.lslt-box p{margin:0 0 10px;color:#56617f;font-size:.95rem}.lslt-box a,.lslt-box button{display:inline-block;background:#d9545a;color:#fff!important;text-decoration:none;border:0;border-radius:999px;padding:9px 18px;font:600 15px Inter,sans-serif;cursor:pointer}';
	if ( $on_course && ls_lt_enrolled() ) {
		// enrolled students on the course page: their level and the "Change my level" box (lslt-modal in the footer)
		$body = $lvl ? '<strong>Votre niveau : ' . esc_html( $levels[ $lvl - 1 ]['title'] ) . '</strong>' : '<strong>Votre niveau</strong>';
		$body .= '<button type="button" class="lslt-open">Changer de niveau</button>';
	} elseif ( $lvl ) {
		$body = '<strong>Votre niveau : ' . esc_html( $levels[ $lvl - 1 ]['title'] ) . '</strong><p>Résultat de votre test de niveau. Vous commencez à la Leçon 1 de ce niveau.</p><a href="' . esc_url( ls_lt_page_url() ) . '">Refaire le test</a>';
	} else {
		$body = '<strong>Test de niveau gratuit</strong><p>Faites le test avant de commencer : il vous place directement au bon niveau du cours.</p><a href="' . esc_url( ls_lt_page_url() ) . '">Passer le test de niveau</a>';
	}
	return '<style>' . $css . '</style><div class="lslt-box">' . $body . '</div>';
}

// "Take the test" or "I know my level": opens by itself (and must be answered) the first time an enrolled
// student opens course 45 with no level saved; the "Changer de niveau" button opens it later. Admins are never forced.
add_action( 'wp_footer', function () {
	if ( ! is_singular( 'courses' ) || get_queried_object_id() !== LS_LT_COURSE || ! ls_lt_enrolled() ) { return; }
	$tx = array(
		'en' => 'Take the free test to find your level, or choose your level yourself if you know it. The lessons you have already opened stay open.',
		'ar' => 'قم بالاختبار المجاني لمعرفة مستواك، أو اختر مستواك بنفسك إذا كنت تعرفه. الدروس التي فتحتها من قبل تبقى مفتوحة.',
		'es' => 'Haz la prueba gratuita para saber tu nivel, o elige tu nivel si ya lo conoces. Las lecciones que ya abriste siguen abiertas.',
		'fa' => 'آزمون رایگان را بدهید تا سطح خود را پیدا کنید، یا اگر سطح خود را می‌دانید، خودتان آن را انتخاب کنید. درس‌هایی که قبلاً باز کرده‌اید باز می‌مانند.',
		'ru' => 'Пройдите бесплатный тест, чтобы узнать свой уровень, или выберите уровень сами, если вы его знаете. Уроки, которые вы уже открыли, остаются открытыми.',
		'pt' => 'Faça o teste gratuito para saber seu nível, ou escolha seu nível se já o conhece. As lições que você já abriu continuam abertas.',
		'zh' => '参加免费测试找到你的级别，如果你知道自己的级别，也可以自己选择。你已经打开的课程会保持开放。',
	);
	$lang = (string) get_user_meta( get_current_user_id(), 'ls_lang', true );
	$cefr = array( 'A1', 'A2', 'B1', 'B2', 'C1' );
	$cfg = array(
		// not forced on admins, nor on students who already finished a lesson (e.g. the Level 1 free trial)
		'force'  => ! ls_lt_user_level() && ! current_user_can( 'manage_options' )
			&& ! ( method_exists( tutor_utils(), 'get_completed_lesson_count_by_course' ) && tutor_utils()->get_completed_lesson_count_by_course( LS_LT_COURSE, get_current_user_id() ) ),
		'tx'     => isset( $tx[ $lang ] ) ? $tx[ $lang ] : $tx['en'],
		'rtl'    => in_array( $lang, array( 'ar', 'fa' ), true ),
		'test'   => ls_lt_page_url(),
		'api'    => rest_url( 'linguasolo/v1/level' ),
		'nonce'  => wp_create_nonce( 'wp_rest' ),
		'now'    => ls_lt_level_now(),
		'levels' => array_map( function ( $l ) use ( $cefr ) { return array( 'n' => $l['n'], 'cefr' => $cefr[ $l['n'] - 1 ], 'title' => $l['title'] ); }, ls_lt_levels() ),
	);
	echo '<style>' . LS_LT_MODAL_CSS . '</style><script>window.LS_LT_M=' . wp_json_encode( $cfg ) . ';' . LS_LT_MODAL_JS . '</script>' . "\n"; // phpcs:ignore
} );
add_action( 'woocommerce_before_add_to_cart_form', function () {
	if ( get_the_ID() === LS_LT_PRODUCT ) { echo ls_lt_box_html(); } // phpcs:ignore
} );
add_filter( 'the_content', function ( $c ) {
	static $done = false; // Tutor prints the course description outside the main loop, so show the box once
	if ( ! $done && is_singular( 'courses' ) && get_queried_object_id() === LS_LT_COURSE && ! doing_filter( 'get_the_excerpt' ) ) { $done = true; return ls_lt_box_html( true ) . $c; }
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
		'level'      => ls_lt_level_now(),
		'lang'       => is_user_logged_in() ? (string) get_user_meta( get_current_user_id(), 'ls_lang', true ) : '',
		'enrolled'   => ls_lt_enrolled(),
		'productUrl' => get_permalink( LS_LT_PRODUCT ),
		'home'       => home_url( '/' ),
		// free trial lessons that are ready (from the lesson locks snippet 12, same data as the homepage cards)
		'trialLive'  => function_exists( 'ls_trial_live_levels' ) ? ls_trial_live_levels() : array( 1 ),
		'trialCourses' => (object) array_filter( array_map( function ( $lid ) { return $lid && get_post_status( (int) $lid ) === 'publish'; }, (array) get_option( 'ls_trial_courses', array() ) ) ),
		'levels'     => ls_lt_levels(),
		'audioUrl'   => (string) get_option( 'ls_lt_audio_url', 'https://linguasolo.com/wp-content/uploads/2026/12/level-test-audio-v2.txt' ),
	);
	echo '<style>' . LS_LT_CSS . '</style><script>window.LS_LT=' . wp_json_encode( $cfg ) . ';' . LS_LT_JS . '</script>' . "\n"; // phpcs:ignore
} );
