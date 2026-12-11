// Verbs for the Practice tab (A1.1).
// One verb per line:   infinitive = English | ich, du, er, wir, ihr, sie | extra words / extra words | hat/ist Partizip II
//  - The forms (middle part) can be left empty for regular verbs like "wohnen" or "arbeiten":
//    they are worked out automatically. Irregular and separable verbs need all six forms
//    (write separable verbs as "stehe auf, stehst auf, …").
//  - The 4th part (optional) is the Perfekt: "hat gekauft" or "ist gegangen" (separable verbs: "hat eingekauft").
//    Verbs without it are left out of the Perfekt exercises.
//  - The 3rd part lists things that can follow the verb. They are used to make
//    "build a sentence" and "fill the gap" exercises (e.g. "Eva; trinken; Wasser").
//    Verbs without them still appear in the conjugation drill.
// Put # at the start of a line to switch a verb off.
const PRACTICE_VERBS = `
sein = to be | bin, bist, ist, sind, seid, sind | müde / zu Hause / aus Deutschland / sehr nett / heute nicht da
haben = to have | habe, hast, hat, haben, habt, haben | Hunger / Durst / keine Zeit / ein Auto / zwei Kinder
heißen = to be called |  | | hat geheißen
kommen = to come |  | aus Spanien / aus der Türkei / heute nicht / morgen | ist gekommen
wohnen = to live (somewhere) |  | in Berlin / in Hamburg / in einer Wohnung / hier | hat gewohnt
leben = to live |  | in Deutschland / allein / in Köln | hat gelebt
sprechen = to speak | spreche, sprichst, spricht, sprechen, sprecht, sprechen | Deutsch / ein bisschen Englisch / sehr gut Spanisch | hat gesprochen
lernen = to learn |  | Deutsch / jeden Tag / zusammen | hat gelernt
machen = to do / to make |  | Sport / einen Kurs / heute nichts | hat gemacht
trinken = to drink |  | Wasser / Kaffee / gern Tee / ein Bier | hat getrunken
essen = to eat | esse, isst, isst, essen, esst, essen | Pizza / einen Apfel / gern Fisch / zu Mittag | hat gegessen
gehen = to go / to walk |  | nach Hause / ins Kino / heute nicht | ist gegangen
fahren = to drive / to go (by vehicle) | fahre, fährst, fährt, fahren, fahrt, fahren | nach Berlin / mit dem Bus / Auto | ist gefahren
arbeiten = to work |  | heute / in München / bei Siemens / viel | hat gearbeitet
spielen = to play |  | Fußball / gern Gitarre / im Park | hat gespielt
hören = to hear / to listen |  | Musik / gern Radio | hat gehört
lesen = to read | lese, liest, liest, lesen, lest, lesen | ein Buch / die Zeitung / gern | hat gelesen
schreiben = to write | schreibe, schreibst, schreibt, schreiben, schreibt, schreiben | eine E-Mail / einen Brief | hat geschrieben
sehen = to see | sehe, siehst, sieht, sehen, seht, sehen | einen Film | hat gesehen
kaufen = to buy |  | Brot / ein Handy / Obst | hat gekauft
kochen = to cook |  | gern / Nudeln / heute Abend | hat gekocht
schlafen = to sleep | schlafe, schläfst, schläft, schlafen, schlaft, schlafen | gut / lange / am Wochenende viel | hat geschlafen
nehmen = to take | nehme, nimmst, nimmt, nehmen, nehmt, nehmen | den Bus / einen Kaffee | hat genommen
möchten = would like | möchte, möchtest, möchte, möchten, möchtet, möchten | einen Tee / ein Wasser / eine Pizza
mögen = to like | mag, magst, mag, mögen, mögt, mögen | Pizza / Katzen / keinen Kaffee
brauchen = to need |  | Hilfe / einen Stift / mehr Zeit | hat gebraucht
finden = to find |  | den Schlüssel nicht / Deutsch interessant | hat gefunden
fragen = to ask |  | den Lehrer / viel | hat gefragt
antworten = to answer |  | | hat geantwortet
verstehen = to understand | verstehe, verstehst, versteht, verstehen, versteht, verstehen | das nicht / alles / ein bisschen Deutsch | hat verstanden
kosten = to cost |  | | hat gekostet
tanzen = to dance |  | gern / gut | hat getanzt
schwimmen = to swim | schwimme, schwimmst, schwimmt, schwimmen, schwimmt, schwimmen | gern / im See | ist geschwommen
studieren = to study (at university) |  | Medizin / in Wien | hat studiert
besuchen = to visit |  | meine Oma / einen Freund / einen Deutschkurs | hat besucht
suchen = to look for / to search |  | eine Wohnung / Arbeit / den Bahnhof | hat gesucht
bezahlen = to pay |  | mit Karte / bar / die Rechnung | hat bezahlt
fliegen = to fly | fliege, fliegst, fliegt, fliegen, fliegt, fliegen | nach Paris / morgen | ist geflogen
geben = to give | gebe, gibst, gibt, geben, gebt, geben | | hat gegeben
helfen = to help | helfe, hilfst, hilft, helfen, helft, helfen | gern / zu Hause | hat geholfen
treffen = to meet | treffe, triffst, trifft, treffen, trefft, treffen | Freunde / Anna im Café | hat getroffen
wissen = to know (a fact) | weiß, weißt, weiß, wissen, wisst, wissen | das nicht / alles | hat gewusst
können = can / to be able to | kann, kannst, kann, können, könnt, können | gut Deutsch / sehr gut kochen
aufstehen = to get up | stehe auf, stehst auf, steht auf, stehen auf, steht auf, stehen auf | um 7 Uhr / früh / spät | ist aufgestanden
einkaufen = to shop / to go shopping | kaufe ein, kaufst ein, kauft ein, kaufen ein, kauft ein, kaufen ein | im Supermarkt / am Samstag | hat eingekauft
anrufen = to call (on the phone) | rufe an, rufst an, ruft an, rufen an, ruft an, rufen an | Mama / den Arzt / heute | hat angerufen
mitkommen = to come along | komme mit, kommst mit, kommt mit, kommen mit, kommt mit, kommen mit | heute / ins Kino | ist mitgekommen
frühstücken = to have breakfast |  | um 8 Uhr / zu Hause | hat gefrühstückt
`;
