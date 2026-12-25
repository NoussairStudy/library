from reportlab.lib.pagesizes import A4, landscape
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import glob
fd = [f for f in glob.glob('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')]
pdfmetrics.registerFont(TTFont('DV', fd[0])); pdfmetrics.registerFont(TTFont('DVB', fd[0].replace('DejaVuSans.ttf','DejaVuSans-Bold.ttf')))
ss = getSampleStyleSheet()
B = ParagraphStyle('b', parent=ss['Normal'], fontName='DV', fontSize=7.2, leading=8.8)
H = ParagraphStyle('h', parent=B, fontName='DVB', textColor=colors.white)
T = ParagraphStyle('t', parent=ss['Title'], fontName='DVB', fontSize=17, leading=21, alignment=0)
P = ParagraphStyle('p', parent=ss['Normal'], fontName='DV', fontSize=9.5, leading=13)
H2 = ParagraphStyle('h2', parent=P, fontName='DVB', fontSize=11.5, leading=15, spaceBefore=6)

# L = lesson, topic, grammar (book chapters), vocabulary, TCF part, TEF part
R = [
("1", "Se présenter", "Ch 1, 4, 5: être (all persons), nationality and job (masculine and feminine forms as vocabulary), simple questions (intonation), ne … pas. Fixed phrases taught explicitly in this lesson: je m'appelle, j'ai … ans, and je viens de / du / d' as ten whole country sentences learned by heart (the rule comes in Lesson 2) (avoir in full: Lesson 2). Numbers 0-20.",
 "Greetings, survival phrases, countries, nationalities, common jobs, numbers 0-20. Fixed questions: comment, où, quel âge.",
 "Listening: short dialogue at a school reception. Reading: very simple message. Speaking: Task 1, introduce yourself (the examiner's questions in changing order). Writing: guided message with a word bank, then 30-50 words (practice, not yet the exam format).",
 "Listening: short dialogue. Reading: everyday flyer. Speaking: preparation for Section A: read a tiny ad and ask 3 memorised questions with prompts (not a simulation). Writing: guided sentences with a word bank, then 30-50 words."),
("2", "Ma famille et mon lieu de vie", "Ch 6, 7, and ch 19 brought forward (avoir is needed early): -er verbs in the present, avoir, un/une/des (first view), mon/ma/mes, à + city, en/au + country.",
 "Family members, languages, cities and countries, marital status.",
 "Listening: dialogue + answering-machine message. Reading: short email. Speaking: Task 1, family and home. Writing: 50-80 words, family.",
 "Listening: phone message. Reading: gap-fill text (verb forms). Speaking: Section A, babysitter ad. Writing: 50-80 words."),
("3", "Ma journée", "Ch 2, 3, 8, 9: adjectives (gender, plural), -er verbs with spelling changes, pronominal verbs. Linking words d'abord, ensuite, après, enfin. parce que (taught before use).",
 "Daily routine, moments of the day (no clock time), character adjectives, colleagues.",
 "Listening: two colleagues talk about their day. Reading: short note. Speaking: Task 1, your day. Writing: 50-80 words, your day.",
 "Listening: dialogue. Reading: poster (club). Speaking: Section A, shared-flat ad. Writing: 50-80 words."),
("4", "Révision 1", "Review of ch 1-9 and Bilan 1. No new grammar.",
 "Review of Lessons 1-3.",
 "Mini mock: short dialogue, small ad, Task 1 (all topics so far), writing 60-90 words.",
 "Mini mock: dialogue, notice, Section A preparation (language exchange), short writing 60-90 words (writing practice, not TEF format)."),
("5", "Les gens et les choses", "Ch 10, 11: nouns, masculine/feminine (people and things), plural (-s, -x, -aux).",
 "Jobs (masculine and feminine), workplace, everyday objects.",
 "Listening: job fair dialogue. Reading: three small job ads. Speaking: Task 1, your job and your family's jobs. Writing: 50-80 words, jobs in the family.",
 "Listening: dialogue. Reading: small job ads. Speaking: Section A, hotel job ad. Writing: 50-80 words."),
("6", "Chez moi et mon quartier", "Ch 12: un/une/des vs le/la/les, c'est / ce sont, il y a / il n'y a pas de.",
 "Home, rooms, furniture basics, neighbourhood places.",
 "Listening: visit of an apartment. Reading: apartment ads. Speaking: Task 1, home and neighbourhood. Writing: 50-80 words, your home.",
 "Listening: dialogue. Reading: gap-fill (articles). Speaking: Section A, apartment for rent. Writing: 50-80 words."),
("7", "En ville", "Ch 13: à + le/la/les (au, à la, aux), de + le/la/les (du, de la, des).",
 "Places in town (bank, post office, library, park, station), shops.",
 "Listening: short dialogues: where people are. Reading: neighbourhood notice. Speaking: Task 1, your town. Writing: message about your neighbourhood.",
 "Listening: match short conversations to pictures (places). Reading: city flyer. Speaking: Section A, sports centre ad. Writing: 60-80 words."),
("8", "Mes affaires", "Ch 14, 15: possessives (mon, ton, son…), demonstratives (ce, cette, ces).",
 "Personal belongings, clothes, colours.",
 "Listening: dialogue in a clothes shop. Reading: lost-and-found message. Speaking: Task 1, your things, your style. Writing: message describing a lost object.",
 "Listening: pictures (clothes). Reading: lost-and-found notice. Speaking: Section A, second-hand sale ad. Writing: 60-80 words."),
("9", "Décrire quelqu'un", "Ch 16, 17: avoir + noun, place of the adjective, physical description, age.",
 "Body (face, hair, eyes), physical description, personality.",
 "Listening: someone describes a person (choose who). Reading: message describing a friend. Speaking: Task 1, describe a family member. Writing: describe a friend, 60 words.",
 "Listening: pictures (people). Reading: notice. Speaking: Section A, language partner ad. Writing: 60-80 words."),
("10", "J'ai faim, j'ai mal", "Ch 18, 20: avoir faim/soif/froid/mal à, pas de / pas le after a negative. Ch 19 (avoir) was taught early in Lesson 2; here it is only reviewed.",
 "Body parts, health, feelings and needs, pharmacy.",
 "Listening: at the pharmacy. Reading: pharmacy notice. Speaking: Task 1, health and habits. Writing: message to excuse an absence (I am sick).",
 "Listening: doctor's answering-machine message. Reading: pharmacy flyer. Speaking: Section A, fitness class ad. Writing: 60-80 words."),
("11", "Révision 2", "Review of ch 10-20 and Bilan 2.",
 "Review of Lessons 5-10.",
 "Mini mock: dialogues, ads and notices, Task 1, writing 60-90 words.",
 "Mini mock: pictures, notices, gap-fill, Section A preparation, short writing 60-90 words (writing practice, not TEF format)."),
("12", "Où sont les gens ?", "Ch 21, 22: à, de, chez, près de, loin de; à/en/au + city or country (full rule).",
 "Travel, countries and cities, family abroad.",
 "Listening: short phone call: where people are. Reading: postcard or email from a trip. Speaking: Task 1, where your family lives. Writing: postcard, 60 words.",
 "Listening: short announcement. Reading: travel agency flyer. Speaking: Section A, trip ad. Writing: 60-80 words."),
("13", "Dans ma chambre", "Ch 23, 24: dans, sur, sous, devant, derrière; il y a / qu'est-ce qu'il y a ? / il n'y a pas de.",
 "Furniture, objects in a room and a classroom.",
 "Listening: describe a room (choose the right one). Reading: room for rent ad. Speaking: Task 1, your room. Writing: describe your room, 60 words.",
 "Listening: pictures (where things are). Reading: gap-fill. Speaking: Section A, furniture sale ad. Writing: 60-80 words."),
("14", "Qui est-ce ? Qu'est-ce que c'est ?", "Ch 25, 26: qui est-ce ? / qu'est-ce que c'est ?, ce n'est pas, c'est vs il est.",
 "People around you, objects, jobs (review).",
 "Listening: at a party: who is who. Reading: short messages about people. Speaking: Task 1, people in your life. Writing: message presenting a friend.",
 "Listening: pictures (people and objects). Reading: notice. Speaking: Section A, club ad. Writing: 60-80 words."),
("15", "C'est beau ! C'est cher !", "Ch 27: c'est + adjective (general comment); j'aime / je n'aime pas / je préfère (review).",
 "Leisure, likes and dislikes, simple opinions about places and things.",
 "Listening: two friends talk about a film or a place. Reading: short reviews. Speaking: Task 1, what you like. Writing: message about a place you like.",
 "Listening: dialogue. Reading: event flyer. Speaking: Section A, event ad. Writing: 60-80 words."),
("16", "Révision 3", "Review of ch 21-27 and Bilan 3.",
 "Review of Lessons 12-15.",
 "Mini mock: all four skills at Lessons 1-15 level.",
 "Mini mock: all four skills at Lessons 1-15 level."),
("17", "Les nombres et les dates", "Ch 28: numbers to 1,000,000, ordinal numbers, the date and the day.",
 "Days, months (dates), prices, phone numbers, addresses.",
 "Listening: numbers and prices in a shop. Reading: simple price list. Speaking: Task 1, birthday, important dates. Writing: invitation with a date.",
 "Listening: phone message with numbers. Reading: price list. Speaking: Section A, now with C'est combien ? (learned as a fixed phrase; combien in full comes in Lesson 38). Writing: 70-80 words."),
("18", "L'heure", "Ch 29: il est … heures, à … heures (clock time is taught here, not before).",
 "Daily schedule with times, opening hours, transport times.",
 "Listening: short announcement with times. Reading: timetable and opening hours. Speaking: Task 1, your schedule. Writing: message to fix a meeting time.",
 "Listening: announcement (times). Reading: opening hours notice. Speaking: Section A with times (C'est à quelle heure ?). Writing: 70-80 words."),
("19", "Le temps et les saisons", "Ch 30: weather (il fait…, il pleut), months and seasons.",
 "Weather, seasons, months, clothes for the season.",
 "Listening: short weather forecast. Reading: message about the weather. Speaking: Task 1, seasons in your country and in Canada. Writing: message about the weather.",
 "Listening: forecast. Reading: notice. Speaking: Section A, winter activity ad. Writing: 70-80 words."),
("20", "Au restaurant", "Ch 31: partitives du, de la, des.",
 "Food, drinks, meals, restaurant and café.",
 "Listening: ordering in a café. Reading: menu. Speaking: Task 1, what you eat. Writing: message inviting a friend to eat.",
 "Listening: pictures (food). Reading: menu. Speaking: Section A, cooking class ad. Writing: 70-80 words."),
("21", "Faire les courses", "Ch 32: un kilo de, beaucoup de, pas de (quantities).",
 "Shopping, quantities, packaging, market, recipe basics.",
 "Listening: at the market. Reading: shopping list, simple recipe. Speaking: Task 1, your shopping habits. Writing: shopping list message to a flatmate.",
 "Listening: shop announcement. Reading: supermarket flyer + gap-fill. Speaking: Section A, delivery service ad. Writing: 70-80 words."),
("22", "Comparer", "Ch 33, 34: plus/moins/aussi … que, plus de/moins de/autant de, the superlative.",
 "Cities, countries, prices, housing (to compare).",
 "Listening: choosing between two apartments. Reading: two short ads to compare. Speaking: Task 1, your city and Canada. Writing: compare two places, 70 words.",
 "Listening: dialogue. Reading: two ads. Speaking: Section A, compare offers in an ad. Writing: 70-80 words."),
("23", "Révision 4", "Review of ch 28-34 and Bilan 4.",
 "Review of Lessons 17-22.",
 "Mini mock: dialogues, menus and timetables, Task 1, writing 70-90 words.",
 "Mini mock: pictures, announcements, documents, gap-fill, Section A, writing 80-90 words (Section A minimum)."),
("24", "Les études", "Ch 35: -ir verbs with -iss- (finir, choisir).",
 "School, studies, courses, work tasks.",
 "Listening: dialogue about a course. Reading: school notice. Speaking: Task 1, your studies. Writing: message to a school, 70 words.",
 "Listening: answering-machine message (school). Reading: course flyer. Speaking: Section A, French course ad. Writing: 70-80 words."),
("25", "Sortir", "Ch 36, 37: partir, sortir, dormir; écrire, lire, dire.",
 "Going out, invitations, messages, reading and writing in daily life.",
 "Listening: phone invitation. Reading: invitation message. Speaking: Task 1, your free time. Writing: reply to an invitation.",
 "Listening: phone message. Reading: event notice. Speaking: Section A, concert ad. Writing: 80 words."),
("26", "Savoir et connaître", "Ch 38: savoir, connaître, croire, voir.",
 "Skills, people and places you know, languages you speak.",
 "Listening: job interview, short. Reading: profile message. Speaking: Task 1, what you can do. Writing: message about your skills.",
 "Listening: dialogue. Reading: job ad (skills). Speaking: Section A, volunteer ad. Writing: 80 words."),
("27", "Je voudrais… Pouvez-vous… ?", "Ch 39, 40: boire, prendre; vouloir, pouvoir, devoir + infinitive; polite requests (je voudrais).",
 "Transport, drinks, rules, polite requests at a counter.",
 "Listening: requests at a service counter. Reading: rules notice. Speaking: Task 1, your transport. Writing: polite request message.",
 "Listening: metro announcement. Reading: rules notice. Speaking: Section A with polite requests. Writing: 80 words."),
("28", "Sports et loisirs", "Ch 41: faire (activities), faire vs dire.",
 "Sports, hobbies, housework.",
 "Listening: friends plan an activity. Reading: sports club notice. Speaking: Task 1, your hobbies. Writing: message about your weekend activities.",
 "Listening: pictures (activities). Reading: club flyer. Speaking: Section A, gym ad. Writing: 80 words."),
("29", "Aller et projets", "Ch 42, 43: aller (present), futur proche (je vais + infinitive).",
 "Getting around town, transport, plans for the weekend and holidays.",
 "Listening: someone explains how to get somewhere by bus or metro. Reading: transport notice. Speaking: Task 1, your plans. Writing: message about your plans, 80 words.",
 "Listening: announcement. Reading: tourist flyer. Speaking: Section A, guided tour ad. Writing: 80 words."),
("30", "Révision 5", "Review of ch 35-43 and Bilan 5.",
 "Review of Lessons 24-29.",
 "Mock: all easy reading and listening item types so far, Task 1, writing Task 1 (80 words).",
 "Mock: documents, gap-fill, announcements, voicemail, Section A, writing 80 words."),
("31", "Le week-end dernier", "Ch 44: passé composé with avoir, -er verbs.",
 "Last weekend, past time words (hier, la semaine dernière).",
 "Listening: friends talk about their weekend. Reading: message about a past weekend. Speaking: Task 1 now includes the past. Writing: message about your weekend.",
 "Listening: dialogue. Reading: short message. Speaking: Section A. Writing: 80 words, past."),
("32", "J'ai vu, j'ai fait", "Ch 45: passé composé with avoir, -ir/-re/-oir verbs (vu, fait, pris, mis).",
 "Outings, cinema, shopping, travel stories.",
 "Listening: short story of a day. Reading: blog post about a trip. Speaking: Task 1, your last holiday. Writing: email about a trip.",
 "Listening: radio announcement. Reading: blog post. Speaking: Section A. Writing: 80 words, past."),
("33", "Je suis arrivé au Canada", "Ch 46: passé composé with être.",
 "Moving, arriving in a new country, life events.",
 "Listening: someone tells how they arrived. Reading: newcomer's story. Speaking: Task 1, your arrival or a trip. Writing: TCF Task 2 starts, mini version (tell an event, 60 words). Ready because the passé composé is complete.",
 "Listening: interview. Reading: short story. Speaking: Section A. Writing: Section A starts: continue a 3-line news item (60 words). Ready because the passé composé is complete."),
("34", "Quand j'étais petit", "Ch 47: imparfait (description in the past).",
 "Childhood, school memories, how things were.",
 "Listening: childhood memories. Reading: short memory text. Speaking: Task 1, your childhood. Writing: Task 2 mini, a memory (60-70 words).",
 "Listening: dialogue. Reading: article about a person. Speaking: Section A. Writing: continue a news item (70 words)."),
("35", "Mon avenir", "Ch 48: futur simple.",
 "Future plans, work and life in Canada.",
 "Listening: plans for the future. Reading: message about a future project. Speaking: Task 1, your plans in Canada. Writing: Task 1, 80 words.",
 "Listening: announcement. Reading: notice of a future event. Speaking: Section A. Writing: 80 words."),
("36", "Révision 6", "Review of ch 44-49 (all tenses together) and Bilan 6.",
 "Review of Lessons 31-35.",
 "Mock: easy reading and listening items, Task 1, writing Task 1 + Task 2 mini.",
 "Mock: all easy item types, Section A, writing Section A mini."),
("37", "Depuis, pendant, dans", "Ch 50: il y a, pendant, depuis, dans (time).",
 "Life in Canada over time, duration, work history.",
 "Listening: short interview about a career. Reading: short CV-type text. Speaking: Task 1, how long you have done things. Writing: Task 2 mini.",
 "Listening: street interview. Reading: job notice. Speaking: Section A. Writing: continue a news item."),
("38", "Où ? Quand ? Comment ? Pourquoi ?", "Ch 51: question words (place, time, manner, quantity, reason).",
 "Services, appointments, information desk.",
 "Listening: questions at an information desk. Reading: FAQ notice. Speaking: Task 1 + full question practice (preparation for Task 2). Writing: Task 1, an email asking for information.",
 "Listening: voicemail. Reading: FAQ. Speaking: Section A with all question words (full real format, about 10 questions). Writing: 80 words."),
("39", "Qui ? Que ? Quelle profession ?", "Ch 52: questions about a person or a thing (qui, que, quel).",
 "Professions, people, services.",
 "Listening: job interview. Reading: job ad. Speaking: TCF Task 2 starts, easy version (ask for information in a simple everyday role-play, 2 min preparation). Ready because question words (L38), polite requests (L27) and times and prices (L17-18) are taught. Writing: Task 2 mini.",
 "Listening: interview. Reading: job ad. Speaking: Section A. Writing: continue a news item."),
("40", "Ne … jamais, ne … rien", "Ch 53, 54: negation 2 (rien, jamais, plus, personne), negation and questions in the passé composé.",
 "Habits, changes, problems in daily life.",
 "Listening: complaint at a shop. Reading: message about a problem. Speaking: Task 1 and Task 2 (easy). Writing: Task 1, 80-90 words.",
 "Listening: radio announcement. Reading: notice. Speaking: Section A. Writing: 80 words."),
("41", "Révision 7", "Review of ch 50-54 and Bilan 7.",
 "Review of Lessons 37-40.",
 "Mock: reading, listening, Task 1 + Task 2 (easy), writing Task 1 + Task 2 mini.",
 "Mock: all easy item types, Section A, writing Section A."),
("42", "J'en mange", "Ch 55: the pronoun en.",
 "Food and shopping (review), quantities.",
 "Listening: at the supermarket. Reading: recipe. Speaking: Task 2 (easy), at a shop. Writing: Task 1.",
 "Listening: pictures. Reading: flyer + gap-fill. Speaking: Section A. Writing: continue a news item."),
("43", "J'y vais", "Ch 56: the pronoun y.",
 "Places, trips, appointments.",
 "Listening: plans to go somewhere. Reading: travel email. Speaking: Task 1 + Task 2 (easy), travel agency. Writing: Task 2 mini.",
 "Listening: announcement. Reading: travel flyer. Speaking: Section A. Writing: 80 words."),
("44", "Je le regarde", "Ch 57: direct object pronouns le, la, les.",
 "Media, TV, films, technology.",
 "Listening: conversation about a series. Reading: short TV guide. Speaking: Task 2 (easy), electronics shop. Writing: Task 1.",
 "Listening: radio. Reading: TV guide. Speaking: Section A. Writing: continue a news item."),
("45", "Je lui parle", "Ch 58: indirect object pronouns lui, leur.",
 "Communication, phone, family relations.",
 "Listening: phone message. Reading: email to a colleague. Speaking: Task 1 + Task 2 (easy). Writing: Task 2 mini.",
 "Listening: voicemail. Reading: email. Speaking: Section A. Writing: 80 words."),
("46", "Moi, toi… L'homme qui…", "Ch 59, 60: stressed pronouns (moi, toi, lui), relative pronouns qui and que.",
 "Describing people and things in more detail.",
 "Listening: describing people at an event. Reading: short article about a person. Speaking: Task 1 + Task 2 (easy). Writing: Task 1 and Task 2 mini.",
 "Listening: interview. Reading: article. Speaking: Section A. Writing: continue a news item (80 words)."),
("47", "Révision 8 + bilan du niveau 1", "Review of ch 55-60 and Bilan 8; Level 1 test.",
 "Review of the whole level.",
 "Level 1 test: reading, listening, Task 1 + Task 2 (easy), writing Task 1 + Task 2 mini.",
 "Level 1 test: reading, listening, Section A, writing Section A."),
("48", "Simulation 1", "No new grammar. Only what Lessons 1-47 teach.",
 "Only words already taught.",
 "Full simulation in real conditions (timers, one play, no hints): easy reading and listening items, writing Task 1, speaking Task 1.",
 "Full simulation: everyday documents, gap-fill, pictures, announcements, voicemail, writing Section A (short), speaking Section A."),
("49", "Simulation 2", "No new grammar.",
 "Only words already taught.",
 "Full simulation: reading, listening, writing Task 1 + Task 2 mini, speaking Task 1 + Task 2 (easy).",
 "Full simulation: as Simulation 1, new topics."),
("50", "Simulation 3", "No new grammar.",
 "Only words already taught.",
 "Final simulation with all Level 1 tasks, then a report of strong and weak skills and what to review before Level 2.",
 "Final simulation with all Level 1 tasks, then a report of strong and weak skills."),
]
assert len(R) == 50

R = [list(r) for r in R]
def row(n): return R[int(n)-1]
def add(n, col, txt): row(n)[col] = row(n)[col].rstrip('.') + '. ' + txt
# TEF Section A: short supported preparation until Lesson 16, building to the full format from Lesson 17, full real format from Lesson 38
import re
for i in range(2, 17):
    r = row(i)
    r[5] = re.sub(r'Speaking: Section A[^.]*\.', lambda m: m.group(0).replace('Speaking: Section A', 'Speaking: Section A preparation (3 to 5 supported questions about an ad, with prompts)'), r[5])
row(17)[5] = row(17)[5].replace('Speaking: Section A, now with', 'Speaking: Section A, now building toward the full 5-minute format, with')
add(27, 5, 'Section A gets longer: 6 to 8 questions with fewer prompts')
row(38)[5] = row(38)[5].replace('(full real format, about 10 questions)', '(first full real format: about 10 questions in 5 minutes)')
# Writing progression: guided early, toward TCF Task 1 (60-120 words) from Lesson 17
for i in (2, 3):
    row(i)[4] = row(i)[4].replace('Writing: 50-80 words', 'Writing: guided message (model, gaps, word bank), then 50-80 words (practice)')
    row(i)[5] = row(i)[5].replace('Writing: 50-80 words.', 'Writing: guided sentences, then 50-80 words (practice).')
add(17, 4, 'From here, writing is labelled TCF Task 1 and reaches the official minimum of 60 words; it grows toward 60-120 words by Lesson 35')
# TEF writing: scaffold then official 80 words
row(33)[5] = row(33)[5].replace('Writing: Section A starts: continue a 3-line news item (60 words).', 'Writing: guided first step toward Section A: continue a 3-line news item (60-word scaffold, clearly labelled as practice; the official minimum is 80 words).')
row(34)[5] = row(34)[5].replace('Writing: continue a news item (70 words).', 'Writing: continue a news item (70 words, practice).')
row(36)[5] = row(36)[5].replace('writing Section A mini.', 'writing Section A at the official minimum of 80 words.')
# TCF writing Task 2: guided narrative first, then reaction
row(33)[4] = row(33)[4].replace('Writing: TCF Task 2 starts, mini version (tell an event, 60 words).', 'Writing: guided first step toward TCF Task 2 (tell an event, 60 words, practice). The real Task 2 is 120-150 words and adds a comment or opinion; that comes in Level 2.')
add(34, 4, 'Writing adds one sentence of personal reaction (j\'ai aimé… parce que…)')
# grammar / content notes
add(3, 2, 'Reflexive pronouns explained fully here (me, te, se…, and their place)')
add(10, 2, 'Many contrastive drills: pas de vs pas le/la/les')
add(12, 2, 'Students now choose the preposition themselves (Lesson 2 gave memorised examples)')
add(17, 3, 'Making an appointment, telephone numbers')
add(18, 3, 'Transport words taught here (bus, métro, train, gare, arrêt)')
add(20, 2, 'Contrast: je mange du pain / un pain / de la viande')
add(21, 3, 'Returning or exchanging an item')
row(26)[4] = row(26)[4].replace('Speaking: Task 1, what you can do.', 'Speaking: Task 1, what you can do (je sais cuisiner, je connais…; je peux comes in Lesson 27).')
add(27, 4, 'Speaking also: very short guided exchanges with polite requests (simple practice, not Task 2)')
add(27, 3, 'Bank and post office at the counter')
add(29, 2, 'Imperative for directions and instructions (prenez, allez, tournez, écoutez), taught here as a small functional set')
add(29, 3, 'Directions in town')
add(31, 2, 'Only regular -er verbs here; irregular participles in Lesson 32')
add(33, 4, 'Speaking also: a simple guided role-play about a past experience (practice, not Task 2)')
add(34, 2, 'Contrastive practice: background (imparfait) vs completed event (passé composé)')
row(36)[2] = 'Ch 49 (summary of present, past and future, a chapter in the book) is taught in this lesson, plus review of ch 44-48 and Bilan 6.'
add(37, 2, 'Timelines and contrastive drills; il y a = ago')
add(37, 3, 'Frequency: souvent, parfois, rarement, toujours')
add(38, 2, 'Fixed questions (comment, où, quand, combien, quel) have been used since Lesson 1; this lesson builds the complete system')
add(38, 3, 'Appointments and reservations, school and childcare communication')
add(38, 4, 'Speaking also: ask several different questions in a row (simple practice before Task 2)')
row(39)[4] = row(39)[4].replace('TCF Task 2 starts, easy version (ask for information in a simple everyday role-play, 2 min preparation).', 'TCF Task 2 starts in its official format (5 min 30: 2 min preparation, about 3 min 30 of interaction), with prompts and a model.')
row(40)[2] = row(40)[2] + ' Taught in short separate steps (rien, then jamais, then plus, then personne), with cumulative drills.'
add(40, 3, 'Complaints, housing problems, household services')
row(40)[4] = row(40)[4].replace('Speaking: Task 1 and Task 2 (easy).', 'Speaking: Task 1, and Task 2 again with fewer prompts.')
for i in range(42, 47):
    add(i, 2, 'Each pronoun lesson includes retrieval practice from earlier lessons')
for i, name in ((48, 'Simulation 1'), (49, 'Simulation 2'), (50, 'Simulation 3')):
    row(i)[1] = name + ' (A1–A2 level)'
row(48)[4] = row(48)[4].replace('Full simulation in real conditions', 'A1–A2 level simulation in real conditions (not an official-level mock exam)')
add(50, 4, 'Separate results for reading, listening, writing and speaking')

add(2, 3, 'Active words: close family only; other family words are for recognition. Telephone: leaving a short message')
add(2, 2, 'Active production in small steps: one structure per exercise set, then mixed')
add(3, 2, 'One verb pattern at a time, with cumulative exercises')
add(3, 3, 'Connectors mais, et, alors, parce que; frequency: souvent, parfois')
add(6, 3, 'Small housing problems (ça ne marche pas)')
add(7, 3, 'Directions: Où est… ? C\'est à gauche, à droite, tout droit (taught before use). Everyday administration: bank, post office, town hall')
add(15, 3, 'Connectors donc, puis')
add(17, 4, 'Numbers in real contexts: phone numbers, prices, addresses, dates in listening and speaking drills')
add(18, 3, 'Taught before use: à quelle heure, de … à, à partir de, jusqu\'à. Changing a reservation')
add(25, 3, 'Telephone: phoning, leaving and understanding a message')
add(26, 2, 'savoir vs connaître (vs pouvoir in Lesson 27) practised in real situations, not only conjugation')
row(27)[5] = row(27)[5].replace('Section A gets longer: 6 to 8 questions with fewer prompts', 'Section A gets longer, with follow-up questions and reactions to unexpected answers (Est-ce qu\'il est possible de… ? Et si je veux… ?, now that vouloir and pouvoir are taught); prompts are reduced step by step')
add(29, 2, 'Imperative for everyday instructions too (écoutez, regardez, attendez)')
add(34, 2, 'Students choose between the two tenses, not only conjugate them')
add(36, 4, 'The review includes real production (speaking and writing), not only recognition')
row(37)[5] = row(37)[5].replace('Writing: continue a news item.', 'Writing: continue a news item (Section A practice, at least 80 words).')
row(38)[2] = row(38)[2].replace('this lesson builds the complete system', 'this lesson teaches the first group of question words (où, quand, comment, combien, pourquoi); Lesson 39 completes the system with qui, que, quel')
row(38)[5] = row(38)[5].replace('(first full real format: about 10 questions in 5 minutes)', '(first full real format: obtain the information in 5 minutes; questions judged on relevance, clarity and naturalness, no fixed number)')
add(38, 3, 'Telephone: calling a service, changing an appointment')
add(39, 2, 'Completes the question system started in Lesson 38')
add(40, 2, 'Cumulative check before the next lesson')
add(40, 3, 'Frequency with ne … jamais, rarement')
for i in range(42, 47):
    add(i, 2, 'Earlier pronouns are reused in new contexts')
add(50, 4, 'Pass criteria per skill (page 1), including one part with no word bank, model or hints')

for i in (39, 42, 44):
    row(i)[5] = row(i)[5].replace('Writing: continue a news item.', 'Writing: continue a news item (Section A practice, at least 80 words).')
for i in (41, 47):
    row(i)[5] = row(i)[5].replace('writing Section A.', 'writing Section A (at least 80 words).')
R = [tuple(r) for r in R]

doc = SimpleDocTemplate('/mnt/project-files/linguasolo/LinguaSolo-Level-1-roadmap-50-lessons.pdf', pagesize=landscape(A4),
                        leftMargin=10*mm, rightMargin=10*mm, topMargin=10*mm, bottomMargin=10*mm, title='LinguaSolo Level 1 roadmap (50 lessons)')
s = []
s.append(Paragraph('LinguaSolo, Level 1 (A1–A2): roadmap of the 50 lessons', T))
s.append(Paragraph('French course for TCF Canada and TEF Canada. Version 4 (final), 25 December 2026, after three external reviews. Lessons 1 to 6 are built; Lessons 7 to 50 are planned.', P))
s.append(Paragraph('How the plan works', H2))
for t in [
 'Grammar follows <i>Grammaire progressive du français, niveau débutant</i> (CLE International), all chapters 1 to 60 are covered, in the book's order, except that chapters 1 to 9 are regrouped in Lessons 1 to 3 and chapter 19 is brought forward to Lesson 2. This lets students speak from day one. The book is a guide only: all texts and exercises are original.',
 'Nothing is used before it is taught. Clock time comes in Lesson 18 (chapter 29), so no earlier lesson uses it. The same holds for every word and every grammar point.',
 'Every lesson has: a warm-up on the previous lesson, sounds with audio, grammar one rule at a time with many drills, vocabulary, listening, reading, speaking practice alone (repeat, cue cards, shadowing, the same talk 3 times with less time), writing, extra work, and a final challenge.',
 'Every lesson teaches ready-made expressions and a template for its speaking and writing, plus a 3-step strategy for each exam task it trains.',
 'Exam part: in each lesson the student trains only the easiest exam tasks, in fair balance between reading, listening and speaking, plus a short piece of writing. The student chooses the TCF or the TEF once, at purchase, and sees only that exam.',
 'Harder tasks come late in the level, and each one only when its tools are taught: the TCF and TEF writing on a past event start in Lesson 33, once the passé composé is complete; TCF speaking Task 2 starts in Lesson 39, once question words and polite requests are taught. TCF speaking Task 3, TCF writing Task 3 and TEF Section B (opinions) belong to Level 2 and later.',
 'Writing: early lessons use guided messages (model, gaps, word bank, then free writing). These are practice, not the exam format. Official word counts: TCF Task 1 60-120 words, Task 2 120-150, Task 3 120-180; TEF Section A at least 80 words, Section B at least 200. A writing activity is only called exam practice when it meets them.',
 'TEF writing before Lesson 23 is short writing practice (under 80 words, so not the TEF format), because beginners are not ready for 80 words yet. From Lesson 23, every TEF Section A writing asks for at least 80 words.',
 'Speaking: TCF Task 1 practice uses the examiner\'s questions in changing order and follow-up questions, and the model answer is removed step by step, so students do not just memorise a text. TEF Section A starts as a short supported preparation (3 to 5 questions) and grows to the full 5-minute format by Lesson 38.',
 'Vocabulary in each lesson is split into active words (to use) and recognition words (to understand).',
 'End of Level 1, what the student must show: listening, the main information in short, clear everyday conversations and announcements; reading, simple messages, notices, ads and everyday texts; speaking, describe self, surroundings and experiences and take part in simple routine exchanges; writing, connected simple messages on familiar topics with reasonable control. The three simulations measure this skill by skill.',
 'Study time: each lesson is about 2 hours, plus 45 minutes of extra work, plus 20 minutes a day of word review and listening or shadowing (about 2 hours 20 minutes a week). Level 1 is about 50 x 2.75 h + 25 h = 160 hours. Students who want A2 faster add free listening (the media lessons of the full course).',
 'Writing has three stages every time: 1. guided (model, gaps, word bank), 2. independent (same task, no help), 3. automatic check with an explanation of each mistake, then a corrected version.',
 'Feedback for students working alone, all already on the site: instant correction of every exercise with the reason; typo detection with the letter to fix; a writing check that lists missing points and frequent mistakes (it never says a text is perfect); the model text after writing; recording with playback next to a native model audio; an optional free speech check that shows what the browser understood (Chrome, Safari); results that separate first-try answers, answers after a hint and mistakes; extra practice built from each student\'s mistakes, with review after 3 days. Personal teacher correction is not part of the 100 CAD course; paid AI speaking feedback may come later.',
 'Pass criteria for the final simulations (Lessons 48 to 50), each skill scored separately, with no word bank, model or hints: listening, the essential information of everyday conversations and announcements, 70% or more; reading, everyday ads, messages and notices, 70% or more; writing, a connected message of at least 60 words (TCF Task 1) or 80 words (TEF Section A) that covers every point of the task, passes the automatic check and uses the present and the passé composé correctly; speaking, Task 1 for 2 minutes without a model and Task 2 (TCF) or Section A (TEF) with the self-check list, recorded and compared with the model answer. A2 is shown by passing all four, not by finishing Lesson 50. The report names the weak skill and the lessons to redo.',
 'Lessons 4, 11, 16, 23, 30, 36, 41 and 47 are review lessons with a mini mock exam. Lessons 48 to 50 are A1–A2 level simulations with only the tasks and the French of Level 1; they are not official-level mock exams.',
 'Real exam facts used: TCF listening plays each recording once, and the question comes after it (39 questions, 35 min). TCF reading: 39 questions, 60 min. TCF speaking Task 1: 2-minute interview without preparation. TEF listening: 40 questions, 40 min, read the questions before the recording. TEF reading: 40 questions, 60 min. TEF speaking Section A: phone about an ad to get information (5 min). TCF speaking Task 2: 5 min 30 including 2 min preparation. TCF listening rule (one play, question after) checked on the Université de Sherbrooke TCF Canada test-centre pages; to recheck against the latest official sample test before Lesson 7 is built.']:
    s.append(Paragraph('• ' + t, P))
s.append(PageBreak())
hdr = ['#', 'Lesson topic', 'Grammar (book chapters)', 'Vocabulary', 'TCF part', 'TEF part']
data = [[Paragraph(h, H) for h in hdr]] + [[Paragraph(c, B) for c in r] for r in R]
tb = Table(data, colWidths=[8*mm, 30*mm, 58*mm, 44*mm, 68*mm, 68*mm], repeatRows=1)
st = [('BACKGROUND', (0,0), (-1,0), colors.HexColor('#16244a')), ('VALIGN', (0,0), (-1,-1), 'TOP'),
      ('GRID', (0,0), (-1,-1), 0.3, colors.HexColor('#b8c0d0')), ('LEFTPADDING', (0,0), (-1,-1), 3), ('RIGHTPADDING', (0,0), (-1,-1), 3)]
for i, r in enumerate(R, 1):
    if r[1].startswith('Révision') or r[1].startswith('Simulation'):
        st.append(('BACKGROUND', (0,i), (-1,i), colors.HexColor('#eef2fa')))
tb.setStyle(TableStyle(st))
s.append(tb)

s.append(PageBreak())
s.append(Paragraph('Appendix: how each point of the second review is handled', H2))
AP = [
("L1 je viens de before the country rule", "Taught in Lesson 1 as ten whole country sentences learned by heart; the rule comes in Lesson 2."),
("Chapter 19 in Lessons 2 and 10", "Checked in the book: ch 19 is avoir in the present. It is brought forward to Lesson 2 and only reviewed in Lesson 10."),
("L2 too much at once", "Active production in small steps; close family words active, the rest recognition only."),
("L3 several systems at once", "One verb pattern at a time, cumulative exercises."),
("L7 directions", "Où est… ? à gauche, à droite, tout droit taught in Lesson 7; imperative in Lesson 29."),
("L17 numbers in real contexts", "Phone numbers, prices, addresses and dates in listening and speaking drills."),
("L18 timetable words", "à quelle heure, de … à, à partir de, jusqu'à and transport words taught before use."),
("L27 follow-up questions", "Follow-ups and reactions to unexpected answers, prompts reduced step by step."),
("L29 imperative", "Directions and everyday instructions."),
("L33 Task 2 writing as practice", "Labelled practice; the real Task 2 (120-150 words) is Level 2."),
("L34 choosing the tense", "Students choose imparfait or passé composé, not only conjugate."),
("L36 production in review", "Speaking and writing production included."),
("L37 TEF word count", "Section A practice at 80 words or more."),
("L38-39 question words", "L38 first group (où, quand, comment, combien, pourquoi); L39 completes with qui, que, quel."),
("L38 ten questions", "No fixed number; questions judged on relevance, clarity and naturalness."),
("L40 heavy lesson", "Staged teaching plus a cumulative check."),
("L42-46 pronouns", "Earlier pronouns reused in new contexts."),
("L48-50 report", "Separate result per skill and the lessons to redo."),
("TEF reactions (Est-ce qu'il est possible de… ?)", "From Lesson 27, after vouloir and pouvoir."),
("Missing elements", "Connectors (3, 15, throughout), directions (7, 29), telephone (2, 25, 38), appointments and reservations (17, 18, 38), administration (7, 27), complaints and returns (21, 40), housing problems (6, 40), frequency (3, 37, 40), savoir/connaître/pouvoir in situations (26-27)."),
("Exam facts", "Word counts and timings as verified; TCF audio rule to recheck against the latest official sample before Lesson 7."),
("Independent production", "Three stages for every writing task: guided, independent, automatic check with explanations."),
("Feedback without a teacher", "Features already on the site, listed on page 1. No promise of personal correction."),
("Hours for A2", "About 160 hours for Level 1 with extra work and daily review; A2 shown by the final assessment."),
("Measurable exit", "Pass criteria per skill, with no word bank, model or hints (page 1)."),
]
ad = [[Paragraph('Review point', H), Paragraph('In this roadmap', H)]] + [[Paragraph(a, B), Paragraph(b, B)] for a, b in AP]
at = Table(ad, colWidths=[80*mm, 196*mm], repeatRows=1)
at.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,0), colors.HexColor('#16244a')), ('VALIGN', (0,0), (-1,-1), 'TOP'), ('GRID', (0,0), (-1,-1), 0.3, colors.HexColor('#b8c0d0'))]))
s.append(at)
doc.build(s)
print('ok')
