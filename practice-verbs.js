// Verbs for the Practice tab (A1.1).
// One verb per line:   infinitive = English | ich, du, er, wir, ihr, sie | extra words / extra words
//  - The forms (middle part) can be left empty for regular verbs like "wohnen" or "arbeiten":
//    they are worked out automatically. Irregular and separable verbs need all six forms
//    (write separable verbs as "stehe auf, stehst auf, …").
//  - The last part lists things that can follow the verb. They are used to make
//    "build a sentence" and "fill the gap" exercises (e.g. "Eva; trinken; Wasser").
//    Verbs without them still appear in the conjugation drill.
// Put # at the start of a line to switch a verb off.
const PRACTICE_VERBS = `
sein = to be | bin, bist, ist, sind, seid, sind | müde / zu Hause / aus Deutschland / sehr nett / heute nicht da
haben = to have | habe, hast, hat, haben, habt, haben | Hunger / Durst / keine Zeit / ein Auto / zwei Kinder
heißen = to be called |  |
kommen = to come |  | aus Spanien / aus der Türkei / heute nicht / morgen
wohnen = to live (somewhere) |  | in Berlin / in Hamburg / in einer Wohnung / hier
leben = to live |  | in Deutschland / allein / in Köln
sprechen = to speak | spreche, sprichst, spricht, sprechen, sprecht, sprechen | Deutsch / ein bisschen Englisch / sehr gut Spanisch
lernen = to learn |  | Deutsch / jeden Tag / zusammen
machen = to do / to make |  | Sport / einen Kurs / heute nichts
trinken = to drink |  | Wasser / Kaffee / gern Tee / ein Bier
essen = to eat | esse, isst, isst, essen, esst, essen | Pizza / einen Apfel / gern Fisch / zu Mittag
gehen = to go / to walk |  | nach Hause / ins Kino / heute nicht
fahren = to drive / to go (by vehicle) | fahre, fährst, fährt, fahren, fahrt, fahren | nach Berlin / mit dem Bus / Auto
arbeiten = to work |  | heute / in München / bei Siemens / viel
spielen = to play |  | Fußball / gern Gitarre / im Park
hören = to hear / to listen |  | Musik / gern Radio
lesen = to read | lese, liest, liest, lesen, lest, lesen | ein Buch / die Zeitung / gern
schreiben = to write | schreibe, schreibst, schreibt, schreiben, schreibt, schreiben | eine E-Mail / einen Brief
sehen = to see | sehe, siehst, sieht, sehen, seht, sehen | einen Film
kaufen = to buy |  | Brot / ein Handy / Obst
kochen = to cook |  | gern / Nudeln / heute Abend
schlafen = to sleep | schlafe, schläfst, schläft, schlafen, schlaft, schlafen | gut / lange / am Wochenende viel
nehmen = to take | nehme, nimmst, nimmt, nehmen, nehmt, nehmen | den Bus / einen Kaffee
möchten = would like | möchte, möchtest, möchte, möchten, möchtet, möchten | einen Tee / ein Wasser / eine Pizza
mögen = to like | mag, magst, mag, mögen, mögt, mögen | Pizza / Katzen / keinen Kaffee
brauchen = to need |  | Hilfe / einen Stift / mehr Zeit
finden = to find |  | den Schlüssel nicht / Deutsch interessant
fragen = to ask |  | den Lehrer / viel
antworten = to answer |  |
verstehen = to understand | verstehe, verstehst, versteht, verstehen, versteht, verstehen | das nicht / alles / ein bisschen Deutsch
kosten = to cost |  |
tanzen = to dance |  | gern / gut
schwimmen = to swim | schwimme, schwimmst, schwimmt, schwimmen, schwimmt, schwimmen | gern / im See
studieren = to study (at university) |  | Medizin / in Wien
besuchen = to visit |  | meine Oma / einen Freund / einen Deutschkurs
suchen = to look for / to search |  | eine Wohnung / Arbeit / den Bahnhof
bezahlen = to pay |  | mit Karte / bar / die Rechnung
fliegen = to fly | fliege, fliegst, fliegt, fliegen, fliegt, fliegen | nach Paris / morgen
geben = to give | gebe, gibst, gibt, geben, gebt, geben |
helfen = to help | helfe, hilfst, hilft, helfen, helft, helfen | gern / zu Hause
treffen = to meet | treffe, triffst, trifft, treffen, trefft, treffen | Freunde / Anna im Café
wissen = to know (a fact) | weiß, weißt, weiß, wissen, wisst, wissen | das nicht / alles
können = can / to be able to | kann, kannst, kann, können, könnt, können | gut Deutsch / sehr gut kochen
aufstehen = to get up | stehe auf, stehst auf, steht auf, stehen auf, steht auf, stehen auf | um 7 Uhr / früh / spät
einkaufen = to shop / to go shopping | kaufe ein, kaufst ein, kauft ein, kaufen ein, kauft ein, kaufen ein | im Supermarkt / am Samstag
anrufen = to call (on the phone) | rufe an, rufst an, ruft an, rufen an, ruft an, rufen an | Mama / den Arzt / heute
mitkommen = to come along | komme mit, kommst mit, kommt mit, kommen mit, kommt mit, kommen mit | heute / ins Kino
frühstücken = to have breakfast |  | um 8 Uhr / zu Hause
`;
