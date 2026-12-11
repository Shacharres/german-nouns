// Sentences for the Practice tab (A1.1).
//
// TRANSLATE lines:   English = German | another correct German version | …
//   Words in [square brackets] are optional, e.g. "Ich möchte einen Tee[, bitte]".
//   Punctuation is ignored when checking. A hint like (du) / (Sie) in the English
//   says which "you" to use.
//
// BUILD lines start with "B:"   blocks separated by ; = correct sentence | alternative
//   Rule shown to the learner: keep the other blocks in their order, conjugate the
//   verb and put it in the right place. A "?" block means: make a question.
//   (More build exercises are made automatically from practice-verbs.js.)
//
// PERFEKT lines start with "P:"   English = blocks (infinitive!) = correct Perfekt sentence | alternative
//   e.g.  P: I went shopping yesterday. = gestern; ich; einkaufen = Gestern habe ich eingekauft. | Ich habe gestern eingekauft.
//   (More Perfekt exercises are made automatically from the verbs that have a Perfekt in practice-verbs.js.)
//
// Put # at the start of a line to switch it off.
const PRACTICE_SENTENCES = `
# ---------- translate ----------
Hello, my name is Anna. = Hallo, ich heiße Anna. | Hallo, mein Name ist Anna. | Hallo, ich bin Anna.
What is your name? (du) = Wie heißt du?
What is your name? (Sie) = Wie heißen Sie? | Wie ist Ihr Name?
Where do you live? (du) = Wo wohnst du?
Where do you live? (Sie) = Wo wohnen Sie?
Where do you come from? (du) = Woher kommst du? | Wo kommst du her?
Where are you from? (Sie) = Woher kommen Sie? | Wo kommen Sie her?
I come from Spain. = Ich komme aus Spanien. | Ich bin aus Spanien.
I live in Berlin. = Ich wohne in Berlin. | Ich lebe in Berlin.
How are you? (du) = Wie geht es dir? | Wie geht's dir? | Wie geht's?
How are you? (Sie) = Wie geht es Ihnen?
I'm fine, thanks. = [Mir geht es] gut, danke. | Mir geht's gut, danke. | Danke, [mir geht es] gut. | Danke, mir geht's gut.
Do you speak English? (du) = Sprichst du Englisch?
Do you speak German? (Sie) = Sprechen Sie Deutsch?
I speak a little German. = Ich spreche ein bisschen Deutsch. | Ich spreche ein wenig Deutsch. | Ich spreche etwas Deutsch.
I don't understand. = Ich verstehe [das] nicht. | Das verstehe ich nicht.
Sorry? / Pardon? = Wie bitte?
How old are you? (du) = Wie alt bist du?
I am 30 years old. = Ich bin 30 [Jahre alt]. | Ich bin dreißig [Jahre alt].
What do you do for a living? (du) = Was machst du beruflich? | Was bist du von Beruf?
I am a teacher. (woman) = Ich bin Lehrerin.
I am a teacher. (man) = Ich bin Lehrer.
I work in an office. = Ich arbeite in einem Büro. | Ich arbeite im Büro.
What are you doing? (du) = Was machst du?
I am drinking coffee. = Ich trinke [einen] Kaffee.
Do you have time? (du) = Hast du Zeit?
I have no time. = Ich habe keine Zeit.
I don't have a car. = Ich habe kein Auto.
Do you have children? (Sie) = Haben Sie Kinder?
I have two children. = Ich habe zwei Kinder.
This is my brother. = Das ist mein Bruder.
Is this your sister? (du) = Ist das deine Schwester?
The coffee is very good. = Der Kaffee ist sehr gut.
The book is not expensive. = Das Buch ist nicht teuer.
What is that? = Was ist das?
That is a table. = Das ist ein Tisch.
Who is that? = Wer ist das?
Where is the station? = Wo ist der Bahnhof?
The bank is on the left. = Die Bank ist links.
What time is it? = Wie spät ist es? | Wie viel Uhr ist es?
It is three o'clock. = Es ist drei [Uhr]. | Es ist 3 [Uhr].
I get up at seven. = Ich stehe um sieben [Uhr] auf. | Ich stehe um 7 [Uhr] auf.
We are going home. = Wir gehen nach Hause.
I am at home. = Ich bin zu Hause. | Ich bin zuhause.
Today I am working. = Heute arbeite ich. | Ich arbeite heute.
Tomorrow we are going to Munich. = Morgen fahren wir nach München. | Wir fahren morgen nach München.
Yesterday I was at home. = Gestern war ich zu Hause. | Ich war gestern zu Hause.
I like pizza. = Ich mag Pizza. | Ich esse gern Pizza.
I like to play football. = Ich spiele gern Fußball.
I would like a tea, please. = Ich möchte einen Tee[, bitte]. | Ich möchte bitte einen Tee. | Ich hätte gern einen Tee[, bitte]. | Einen Tee, bitte.
How much does that cost? = Wie viel kostet das? | Was kostet das?
That costs five euros. = Das kostet fünf Euro. | Das kostet 5 Euro.
Thank you very much! = Vielen Dank! | Danke schön! | Danke sehr! | Vielen herzlichen Dank!
You're welcome. = Bitte. | Bitte schön. | Bitte sehr. | Gern geschehen. | Gerne.
Excuse me! = Entschuldigung! | Entschuldigen Sie!
Goodbye! = Auf Wiedersehen! | Tschüss!
See you tomorrow! = Bis morgen!
Good morning! = Guten Morgen!
Good night! = Gute Nacht!
What is your phone number? (du) = Wie ist deine Telefonnummer? | Was ist deine Telefonnummer?
Are you married? (Sie) = Sind Sie verheiratet?
I am not married. = Ich bin nicht verheiratet.
She is reading a book. = Sie liest ein Buch.
He is eating an apple. = Er isst einen Apfel.
We are learning German. = Wir lernen Deutsch.
Do you live here? (ihr) = Wohnt ihr hier?
They come from Italy. = Sie kommen aus Italien.
Where are you going? (du) = Wohin gehst du? | Wo gehst du hin?
When do you work? (du) = Wann arbeitest du?
Why are you learning German? (du) = Warum lernst du Deutsch?
The weather is nice today. = Das Wetter ist heute schön. | Heute ist das Wetter schön.
I am tired. = Ich bin müde.
I am hungry. = Ich habe Hunger.
Is this seat free? = Ist der Platz frei? | Ist hier frei? | Ist dieser Platz frei?
Can you spell that? (Sie) = Können Sie das [bitte] buchstabieren?
Can you say that again, please? (Sie) = Können Sie das [bitte] noch einmal sagen[, bitte]? | Können Sie das [bitte] nochmal sagen[, bitte]? | Können Sie das [bitte] wiederholen[, bitte]?
I don't know. = Ich weiß [es] nicht. | Das weiß ich nicht.
Maybe tomorrow. = Vielleicht morgen.
I am also from Germany. = Ich komme auch aus Deutschland. | Ich bin auch aus Deutschland.
Coffee or tea? = Kaffee oder Tee?
I like tea, but not coffee. = Ich mag Tee, aber keinen Kaffee. | Ich mag Tee, aber nicht Kaffee.
The flat is small but nice. = Die Wohnung ist klein, aber schön.
Where do you work? (Sie) = Wo arbeiten Sie?
Have you ever been to Berlin? (du) = Warst du schon mal in Berlin? | Warst du schon einmal in Berlin? | Bist du schon mal in Berlin gewesen?
I am already here. = Ich bin schon da. | Ich bin schon hier.
I always drink tea in the morning. = Morgens trinke ich immer Tee. | Ich trinke morgens immer Tee.
We often go to the cinema. = Wir gehen oft ins Kino.
He never cooks. = Er kocht nie.
My mother lives in Hamburg too. = Meine Mutter wohnt auch in Hamburg. | Meine Mutter lebt auch in Hamburg.

# ---------- build ----------
B: wo; du; wohnen; ? = Wo wohnst du?
B: woher; Sie; kommen; ? = Woher kommen Sie?
B: wie; du; heißen; ? = Wie heißt du?
B: was; ihr; heute; machen; ? = Was macht ihr heute?
B: wann; der Kurs; beginnen; ? = Wann beginnt der Kurs?
B: wie viel; das Buch; kosten; ? = Wie viel kostet das Buch?
B: wer; das; sein; ? = Wer ist das?
B: heute; ich; nicht; arbeiten = Heute arbeite ich nicht.
B: morgen; wir; nach Berlin; fahren = Morgen fahren wir nach Berlin.
B: ich; um 7 Uhr; aufstehen = Ich stehe um 7 Uhr auf.
B: am Samstag; Eva; einkaufen = Am Samstag kauft Eva ein.
B: du; gern; Musik; hören; ? = Hörst du gern Musik?
B: mein Bruder; 20 Jahre alt; sein = Mein Bruder ist 20 Jahre alt.
B: wir; kein Auto; haben = Wir haben kein Auto.
B: die Kinder; im Park; spielen = Die Kinder spielen im Park.
B: Anna; ein Buch; lesen = Anna liest ein Buch.
B: du; mich; heute Abend; anrufen; ? = Rufst du mich heute Abend an?
B: ihr; auch; aus Spanien; kommen = Ihr kommt auch aus Spanien.
B: gestern; ich; zu Hause; sein (war) = Gestern war ich zu Hause.
B: wohin; du; gehen; ? = Wohin gehst du?
B: warum; Tom; Deutsch; lernen; ? = Warum lernt Tom Deutsch?
B: am Wochenende; meine Eltern; oft; Rad; fahren = Am Wochenende fahren meine Eltern oft Rad.
B: vielleicht; wir; morgen; ins Kino; gehen = Vielleicht gehen wir morgen ins Kino.
B: du; heute; mitkommen; ? = Kommst du heute mit?

# ---------- Perfekt (past) ----------
P: I went shopping yesterday. = gestern; ich; einkaufen = Gestern habe ich eingekauft. | Ich habe gestern eingekauft.
P: We ate pizza yesterday. = gestern; wir; Pizza; essen = Gestern haben wir Pizza gegessen. | Wir haben gestern Pizza gegessen.
P: I drank a coffee. = ich; einen Kaffee; trinken = Ich habe einen Kaffee getrunken.
P: Anna went to Berlin on Saturday. = am Samstag; Anna; nach Berlin; fahren = Am Samstag ist Anna nach Berlin gefahren. | Anna ist am Samstag nach Berlin gefahren.
P: Did you sleep well? (du) = du; gut; schlafen; ? = Hast du gut geschlafen?
P: What did you do yesterday? (du) = was; du; gestern; machen; ? = Was hast du gestern gemacht?
P: I called my mother. = ich; meine Mutter; anrufen = Ich habe meine Mutter angerufen.
P: We got up early. = wir; früh; aufstehen = Wir sind früh aufgestanden.
P: He bought a phone. = er; ein Handy; kaufen = Er hat ein Handy gekauft.
P: Where did you live? (du) = wo; du; wohnen; ? = Wo hast du gewohnt?
P: They came yesterday. = gestern; sie; kommen = Gestern sind sie gekommen. | Sie sind gestern gekommen.
P: I read the newspaper. = ich; die Zeitung; lesen = Ich habe die Zeitung gelesen.
P: She worked a lot last week. = letzte Woche; sie; viel; arbeiten = Letzte Woche hat sie viel gearbeitet. | Sie hat letzte Woche viel gearbeitet.
P: Did you cook? (ihr) = ihr; kochen; ? = Habt ihr gekocht?
P: I flew to Paris. = ich; nach Paris; fliegen = Ich bin nach Paris geflogen.
P: Tom visited a friend. = Tom; einen Freund; besuchen = Tom hat einen Freund besucht.
`;
