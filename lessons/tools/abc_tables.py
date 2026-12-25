"""Alphabet and letter-combination tables (Noussair 2026-12-25): shown in Lesson 1, and as "Révision" in Lessons 2 to 5.
Usage: from abc_tables import abc_html; abc_html(revision=False)"""
ALPHA = [
 ("A","/a/","/a/","ami"),("B","/be/","/b/","bonjour"),("C","/se/","/k/, /s/ *","café, merci"),
 ("D","/de/","/d/","dix"),("E","/ə/","/ə/","le"),("F","/ɛf/","/f/","femme"),
 ("G","/ʒe/","/ɡ/, /ʒ/ *","garçon, âge"),("H","/aʃ/","silent","hôtel"),("I","/i/","/i/","ici"),
 ("J","/ʒi/","/ʒ/","je"),("K","/ka/","/k/","kilo"),("L","/ɛl/","/l/","livre"),
 ("M","/ɛm/","/m/","mère"),("N","/ɛn/","/n/","non"),("O","/o/","/o/, /ɔ/","moto, porte"),
 ("P","/pe/","/p/","père"),("Q","/ky/","/k/","quatre"),("R","/ɛʁ/","/ʁ/","rue"),
 ("S","/ɛs/","/s/, /z/ **","sac, rose"),("T","/te/","/t/","table"),("U","/y/","/y/","tu"),
 ("V","/ve/","/v/","vous"),("W","/du.blə.ve/","/w/","week-end"),("X","/iks/","/ks/","taxi"),
 ("Y","/i.ɡʁɛk/","/i/","stylo"),("Z","/zɛd/","/z/","zéro"),
]
ACCENTS = [("é","/e/","été"),("è, ê","/ɛ/","mère, fête"),("ç","/s/","français"),("à, â, ô, û, î","same sound","à, âge, hôtel")]
COMBOS = [
 ("ou","/u/","vous"),("oi","/wa/","moi"),("au, eau","/o/","au revoir, beau"),("ai, ei","/ɛ/","mais, seize"),
 ("eu","/ø/","deux"),("eu, œu","/œ/","sœur, heure"),("é, er, ez, et (at the end)","/e/","été, parler, nez, et"),
 ("an, en, am, em","/ɑ̃/","enfant, chambre"),("in, ain, ein, im","/ɛ̃/","vin, pain, plein"),("un","/ɛ̃/","un, lundi"),
 ("on, om","/ɔ̃/","bon, nom"),("ien","/jɛ̃/","bien, indien"),("ch","/ʃ/","chat"),("gn","/ɲ/","Espagne"),
 ("ph","/f/","pharmacie"),("qu","/k/","qui"),("th","/t/","thé"),("ill","/j/","fille"),
 ("gu","/ɡ/","guitare"),("tion","/sjɔ̃/","nation"),
]
def fr(words): return ", ".join('<span class="fr">'+w.strip()+'</span>' for w in words.split(","))
def abc_html(revision=False):
    h = '<h4>'+("Révision : l'alphabet et les sons" if revision else "L'alphabet et les sons")+'</h4>'
    h += ('<div class="info">A quick look back: press a letter to hear its name, and a word to hear the sound in a word. The symbols between slashes show the sound. You don\'t need to learn them: they are a help to read the sound.</div>' if revision else
          '<div class="info">Many students don\'t know the symbols between slashes, like <span class="ipa">/ʒ/</span>. These two tables show them with sounds. Press a letter to hear its name, and a word to hear the sound in a real word. Come back here whenever you need: the tables also come back in Lessons 2 to 5.</div>')
    h += '<div class="abcwrap"><table class="abc"><tr><th>Letter</th><th>Its name</th><th>Its sound in words</th><th>Example</th></tr>'
    for L,name,snd,ex in ALPHA:
        h += '<tr><td><button class="play abcl" type="button" data-say="'+L+'">'+L+L.lower()+'</button></td><td><span class="ipa">'+name+'</span></td><td><span class="ipa">'+snd+'</span></td><td>'+fr(ex)+'</td></tr>'
    h += '<tr><td colspan="4" class="small">* before e or i: <span class="fr">merci</span>, <span class="fr">âge</span>. ** between two vowels: <span class="fr">rose</span>.</td></tr>'
    for L,snd,ex in ACCENTS:
        h += '<tr><td><b>'+L+'</b></td><td></td><td><span class="ipa">'+snd+'</span></td><td>'+fr(ex)+'</td></tr>'
    h += '</table></div>'
    h += '<h4>'+("Révision : les lettres ensemble" if revision else "Letters together: one sound")+'</h4>'
    h += '<p class="small">Some letters together make one sound. Press a word to hear it.</p>'
    h += '<div class="abcwrap"><table class="abc"><tr><th>Letters</th><th>Sound</th><th>Examples</th></tr>'
    for L,snd,ex in COMBOS:
        h += '<tr><td><b>'+L+'</b></td><td><span class="ipa">'+snd+'</span></td><td>'+fr(ex)+'</td></tr>'
    h += '</table></div>'
    return h
