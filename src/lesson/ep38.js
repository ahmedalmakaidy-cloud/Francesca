// Episode #38 — "10 Italian Words – Meaning and Context with Examples" (first 2 minutes)
// cues: [start, end, text, lang]  — timings from the episode SRT, checked against the MP3
export const LESSON = {
  slug: 'ep38',
  number: 38,
  title: '10 Italian Words – Meaning and Context',
  subtitle: 'Parola numero 1: corretto',
  level: 'A2 · B1',
  audio: '/audio/ep38-intro.mp3',
  duration: 118,
}

export const CUES = [
  [5.133, 8.0, 'Ciao a tutti and welcome to Italianando:', 'en'],
  [8.033, 12.9, 'the Italian podcast brought to you by Francesca Francario.', 'en'],
  [16.733, 21.9, 'Ciao a tutti e benvenuti in un nuovo episodio del podcast di Italianando.', 'it'],
  [21.933, 25.1, 'Finalmente riesco a registrare un nuovo episodio.', 'it'],
  [25.166, 29.266, 'You know how I have been sharing a word a day on my Instagram page?', 'en'],
  [29.266, 32.2, 'So in this episode I wanna dig a little bit deeper', 'en'],
  [32.2, 34.566, 'and maybe give you more context to each word', 'en'],
  [34.6, 37.766, 'and a few examples and maybe even some cultural notes.', 'en'],
  [37.8, 41.1, "Quindi in questo episodio voglio un po' ricapitolare", 'it'],
  [41.166, 42.966, 'I want to like sum up', 'en'],
  [43.0, 48.033, 'le parole che abbiamo visto sulla mia pagina Instagram', 'it'],
  [48.066, 51.9, 'questa settimana, diciamo in questi giorni.', 'it'],
  [51.933, 53.233, 'In questi giorni passati.', 'it'],
  [53.266, 56.133, "Quindi vorrei darvi un po' più di contesto,", 'it'],
  [56.166, 58.166, 'magari qualche esempio utile', 'it'],
  [58.2, 60.566, 'e anche una piccola nota culturale.', 'it'],
  [60.566, 67.1, 'So let\'s start with the first word I shared in the challenge, which is "corretto",', 'en'],
  [67.133, 70.3, "but let's make sure the context is right,", 'en'],
  [70.333, 74.3, 'because in this case I\'m talking about "caffè corretto",', 'en'],
  [74.333, 80.333, 'which literally translates to corrected coffee, or kind of fixed coffee, you know.', 'en'],
  [80.466, 85.433, 'Because in a different context "corretto" means correct, like it\'s right,', 'en'],
  [85.466, 87.5, "like that's correct, you know.", 'en'],
  [87.533, 92.733, 'But talking about coffee, it means an espresso with a splash of alcohol.', 'en'],
  [92.766, 97.1, 'Usually this can be grappa, or even sambuca, or brandy sometimes.', 'en'],
  [97.1, 98.066, 'It depends.', 'en'],
  [98.1, 99.266, 'It depends where.', 'en'],
  [99.3, 102.033, "So let's start with, like, maybe two examples.", 'en'],
  [102.066, 105.833, "I'll say the sentence in Italian and then I'm gonna translate it into English.", 'en'],
  [105.866, 107.266, 'So, example number one:', 'en'],
  [107.3, 111.2, 'Il nonno prende sempre il caffè con un goccio di grappa.', 'it'],
  [111.266, 113.9, 'Grandpa always has his coffee with a splash of grappa.', 'en'],
  [113.933, 118.166, 'Or, you know, grandpa always has un caffè corretto, you know.', 'en'],
]

// Paragraphs group cue indexes; tr = translations of the whole paragraph.
// For paragraphs Francesca says in English, the English option shows nothing (it is already English).
export const PARAGRAPHS = [
  { cues: [0, 1], tr: {
    en: null,
    pt: 'Olá a todos e bem-vindos ao Italianando: o podcast de italiano apresentado por Francesca Francario.',
    es: 'Hola a todos y bienvenidos a Italianando: el pódcast de italiano presentado por Francesca Francario.',
    fr: 'Bonjour à tous et bienvenue sur Italianando : le podcast d’italien présenté par Francesca Francario.',
    de: 'Hallo zusammen und willkommen bei Italianando: dem Italienisch-Podcast von Francesca Francario.',
  } },
  { cues: [2, 3], tr: {
    en: 'Hi everyone and welcome to a new episode of the Italianando podcast. At last I’ve managed to record a new episode.',
    pt: 'Olá a todos e bem-vindos a um novo episódio do podcast Italianando. Finalmente consigo gravar um novo episódio.',
    es: 'Hola a todos y bienvenidos a un nuevo episodio del pódcast de Italianando. Por fin consigo grabar un nuevo episodio.',
    fr: 'Bonjour à tous et bienvenue dans un nouvel épisode du podcast Italianando. J’arrive enfin à enregistrer un nouvel épisode.',
    de: 'Hallo zusammen und willkommen zu einer neuen Folge des Italianando-Podcasts. Endlich schaffe ich es, eine neue Folge aufzunehmen.',
  } },
  { cues: [4, 5, 6, 7], tr: {
    en: null,
    pt: 'Sabe que tenho partilhado uma palavra por dia na minha página do Instagram? Então, neste episódio quero aprofundar um pouco e talvez dar mais contexto a cada palavra, alguns exemplos e até algumas notas culturais.',
    es: '¿Sabes que he estado compartiendo una palabra al día en mi página de Instagram? Pues en este episodio quiero profundizar un poco y quizá darte más contexto de cada palabra, algunos ejemplos y hasta alguna nota cultural.',
    fr: 'Tu sais que je partage un mot par jour sur ma page Instagram ? Dans cet épisode, je veux approfondir un peu et peut-être te donner plus de contexte sur chaque mot, quelques exemples et même quelques notes culturelles.',
    de: 'Du weißt ja, dass ich auf meiner Instagram-Seite jeden Tag ein Wort teile. In dieser Folge möchte ich etwas tiefer gehen und dir vielleicht mehr Kontext zu jedem Wort geben, ein paar Beispiele und vielleicht sogar ein paar kulturelle Hinweise.',
  } },
  { cues: [8, 9, 10, 11, 12], tr: {
    en: 'So in this episode I want to sum up a bit the words we’ve seen on my Instagram page this week, let’s say in these days. In these past days.',
    pt: 'Então, neste episódio quero recapitular um pouco as palavras que vimos na minha página do Instagram esta semana, digamos nestes dias. Nestes últimos dias.',
    es: 'Así que en este episodio quiero recapitular un poco las palabras que hemos visto en mi página de Instagram esta semana, digamos en estos días. En estos últimos días.',
    fr: 'Donc, dans cet épisode, je veux un peu récapituler les mots que nous avons vus sur ma page Instagram cette semaine, disons ces jours-ci. Ces derniers jours.',
    de: 'In dieser Folge möchte ich also die Wörter ein bisschen zusammenfassen, die wir diese Woche auf meiner Instagram-Seite gesehen haben, sagen wir in diesen Tagen. In den letzten Tagen.',
  } },
  { cues: [13, 14, 15], tr: {
    en: 'So I’d like to give you a bit more context, maybe a few useful examples and also a little cultural note.',
    pt: 'Então gostaria de vos dar um pouco mais de contexto, talvez alguns exemplos úteis e também uma pequena nota cultural.',
    es: 'Así que me gustaría daros un poco más de contexto, quizá algún ejemplo útil y también una pequeña nota cultural.',
    fr: 'Je voudrais donc vous donner un peu plus de contexte, peut-être quelques exemples utiles et aussi une petite note culturelle.',
    de: 'Ich möchte euch also etwas mehr Kontext geben, vielleicht ein paar nützliche Beispiele und auch eine kleine kulturelle Anmerkung.',
  } },
  { cues: [16, 17, 18, 19, 20, 21], tr: {
    en: null,
    pt: 'Vamos começar pela primeira palavra que partilhei no desafio, que é «corretto», mas vamos garantir que o contexto está certo, porque aqui falo de «caffè corretto», que literalmente quer dizer café corrigido, ou café «arranjado». Porque noutro contexto «corretto» quer dizer correto, ou seja, está certo.',
    es: 'Empecemos con la primera palabra que compartí en el reto, que es «corretto», pero asegurémonos de que el contexto sea el correcto, porque aquí hablo de «caffè corretto», que literalmente significa café corregido o café «arreglado». Porque en otro contexto «corretto» significa correcto, o sea, está bien.',
    fr: 'Commençons par le premier mot que j’ai partagé dans le défi, « corretto », mais assurons-nous que le contexte est le bon, car ici je parle du « caffè corretto », littéralement un café corrigé, ou café « arrangé ». Parce que dans un autre contexte, « corretto » veut dire correct, c’est juste.',
    de: 'Fangen wir mit dem ersten Wort aus der Challenge an, „corretto“, aber achten wir auf den richtigen Kontext: Hier spreche ich vom „caffè corretto“, wörtlich korrigierter Kaffee oder „aufgebesserter“ Kaffee. Denn in einem anderen Kontext heißt „corretto“ korrekt, also richtig.',
  } },
  { cues: [22, 23, 24, 25], tr: {
    en: null,
    pt: 'Mas, falando de café, significa um expresso com um pouco de álcool. Normalmente pode ser grappa, ou até sambuca ou, às vezes, brandy. Depende. Depende de onde.',
    es: 'Pero hablando de café, significa un espresso con un chorrito de alcohol. Normalmente puede ser grappa, o incluso sambuca, o a veces brandy. Depende. Depende de dónde.',
    fr: 'Mais quand on parle de café, c’est un expresso avec une goutte d’alcool. En général, de la grappa, ou même de la sambuca, ou parfois du brandy. Ça dépend. Ça dépend où.',
    de: 'Beim Kaffee ist es aber ein Espresso mit einem Schuss Alkohol. Meistens Grappa, manchmal auch Sambuca oder Brandy. Das kommt darauf an. Es kommt darauf an, wo.',
  } },
  { cues: [26, 27, 28], tr: {
    en: null,
    pt: 'Vamos começar com dois exemplos. Digo a frase em italiano e depois traduzo para inglês. Exemplo número um:',
    es: 'Empecemos con un par de ejemplos. Digo la frase en italiano y luego la traduzco al inglés. Ejemplo número uno:',
    fr: 'Commençons avec deux exemples. Je dis la phrase en italien, puis je la traduis en anglais. Exemple numéro un :',
    de: 'Fangen wir mit zwei Beispielen an. Ich sage den Satz auf Italienisch und übersetze ihn dann ins Englische. Beispiel Nummer eins:',
  } },
  { cues: [29, 30, 31], tr: {
    en: 'Grandpa always has his coffee with a splash of grappa. Or, you know, grandpa always has a caffè corretto.',
    pt: 'O avô toma sempre o café com um pouco de grappa. Ou seja, o avô toma sempre um caffè corretto.',
    es: 'El abuelo siempre se toma el café con un chorrito de grappa. O sea, el abuelo siempre se toma un caffè corretto.',
    fr: 'Grand-père prend toujours son café avec une goutte de grappa. Autrement dit, grand-père prend toujours un caffè corretto.',
    de: 'Opa trinkt seinen Kaffee immer mit einem Schuss Grappa. Oder anders gesagt: Opa trinkt immer einen caffè corretto.',
  } },
]

export const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'pt', label: 'Português' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
]

// Note: each card plays exactly the cue(s) that contain the word
export const NOTES = [
  { word: 'corretto', type: 'aggettivo', en: 'correct, right', def: 'Senza errori; giusto.', cue: [20] },
  { word: 'il caffè corretto', type: 'espressione', en: 'espresso “corrected” with a splash of liqueur', def: 'Un espresso con un goccio di liquore, per esempio grappa o sambuca.', cue: [18, 19], note: 'Nota culturale: che cosa ci mettono dentro? Dipende da dove sei: grappa, sambuca o a volte brandy.' },
  { word: 'un goccio di…', type: 'espressione', en: 'a splash / a drop of…', def: 'Una piccolissima quantità di un liquido.', cue: [29] },
  { word: 'il nonno', type: 'nome', en: 'grandpa, grandfather', def: 'Il padre del padre o della madre.', cue: [29] },
  { word: 'finalmente', type: 'avverbio', en: 'at last, finally', def: 'Dopo tanto tempo o tanta attesa.', cue: [3] },
  { word: 'riuscire a + infinito', type: 'verbo', en: 'to manage to, to be able to', def: 'Avere successo nel fare qualcosa. “Riesco a registrare” = I manage to record.', cue: [3] },
  { word: 'registrare', type: 'verbo', en: 'to record', def: 'Salvare voce, suoni o immagini per ascoltarli dopo.', cue: [3] },
  { word: 'ricapitolare', type: 'verbo', en: 'to sum up, to recap', def: 'Ripetere in breve le cose più importanti.', cue: [8] },
  { word: 'in questi giorni', type: 'espressione', en: 'these days, lately', def: 'Nei giorni appena passati o in quelli attuali.', cue: [11, 12] },
  { word: 'il contesto', type: 'nome', en: 'context', def: 'La situazione in cui si usa una parola o una frase.', cue: [13] },
  { word: 'magari', type: 'avverbio', en: 'maybe, perhaps', def: 'Forse; si usa per proporre qualcosa con leggerezza.', cue: [14] },
  { word: 'una nota culturale', type: 'espressione', en: 'a cultural note', def: 'Una piccola spiegazione su usi e abitudini di un paese.', cue: [15] },
]

// ---------- Exercises (10 questions each) ----------
// Ascolta e scrivi: listen to the line, type the missing word
export const DICTATION = [
  { cue: 2, text: 'Ciao a tutti e benvenuti in un nuovo ___ del podcast di Italianando.', answer: 'episodio' },
  { cue: 3, text: '___ riesco a registrare un nuovo episodio.', answer: 'finalmente' },
  { cue: 3, text: 'Finalmente riesco a ___ un nuovo episodio.', answer: 'registrare' },
  { cue: 8, text: "Quindi in questo episodio voglio un po' ___", answer: 'ricapitolare' },
  { cue: 10, text: 'le ___ che abbiamo visto sulla mia pagina Instagram', answer: 'parole' },
  { cue: 11, text: 'questa ___, diciamo in questi giorni.', answer: 'settimana' },
  { cue: 12, text: 'In questi giorni ___.', answer: 'passati' },
  { cue: 13, text: "Quindi vorrei darvi un po' più di ___,", answer: 'contesto' },
  { cue: 14, text: 'magari qualche esempio ___', answer: 'utile' },
  { cue: 29, text: 'Il nonno prende sempre il caffè con un ___ di grappa.', answer: 'goccio' },
]

// Rimetti in ordine: put the words back in order (audio plays the line as a hint)
export const ORDER = [
  { cue: 3, sentence: 'Finalmente riesco a registrare un nuovo episodio.' },
  { cue: 8, sentence: "Quindi in questo episodio voglio un po' ricapitolare" },
  { cue: 10, sentence: 'le parole che abbiamo visto sulla mia pagina Instagram' },
  { cue: 11, sentence: 'questa settimana, diciamo in questi giorni.' },
  { cue: 12, sentence: 'In questi giorni passati.' },
  { cue: 13, sentence: "Quindi vorrei darvi un po' più di contesto," },
  { cue: 14, sentence: 'magari qualche esempio utile' },
  { cue: 15, sentence: 'e anche una piccola nota culturale.' },
  { cue: 29, sentence: 'Il nonno prende sempre il caffè con un goccio di grappa.' },
  { cue: 2, sentence: 'Ciao a tutti e benvenuti in un nuovo episodio del podcast di Italianando.' },
]

// Completa il dialogo: word bank on top, the Italian part of the episode with gaps
export const CLOZE = {
  bank: ['benvenuti', 'finalmente', 'registrare', 'ricapitolare', 'pagina', 'passati', 'contesto', 'utile', 'culturale', 'goccio'],
  lines: [
    ['Ciao a tutti e ', 0, ' in un nuovo episodio del podcast di Italianando.'],
    ['', 1, ' riesco a ', 2, ' un nuovo episodio.'],
    ["Quindi in questo episodio voglio un po' ", 3],
    ['le parole che abbiamo visto sulla mia ', 4, ' Instagram'],
    ['questa settimana, diciamo in questi giorni. In questi giorni ', 5, '.'],
    ["Quindi vorrei darvi un po' più di ", 6, ','],
    ['magari qualche esempio ', 7],
    ['e anche una piccola nota ', 8, '.'],
    ['Il nonno prende sempre il caffè con un ', 9, ' di grappa.'],
  ],
}

// Abbina le espressioni: matching only, no audio
export const MATCH = [
  ['finalmente', 'at last'],
  ['registrare', 'to record'],
  ['ricapitolare', 'to sum up'],
  ['in questi giorni', 'these days'],
  ['il contesto', 'the context'],
  ['magari', 'maybe'],
  ['un esempio utile', 'a useful example'],
  ['una nota culturale', 'a cultural note'],
  ['un goccio di', 'a splash of'],
  ['il nonno', 'grandpa'],
]

// Ascolta e rispondi: listen, then answer
export const QUIZ = [
  { cue: [2, 3], q: 'Come si sente Francesca all’inizio dell’episodio?', options: ['Contenta di registrare finalmente un nuovo episodio', 'Stanca dopo un lungo viaggio', 'Triste perché il podcast finisce'], a: 0 },
  { cue: [4], q: 'Che cosa condivide Francesca su Instagram?', options: ['Una ricetta al giorno', 'Una parola al giorno', 'Una canzone a settimana'], a: 1 },
  { cue: [8, 9, 10], q: 'Che cosa vuole fare in questo episodio?', options: ['Ricapitolare le parole viste su Instagram', 'Raccontare un viaggio in Puglia', 'Intervistare un ospite'], a: 0 },
  { cue: [11, 12], q: 'Di quando sono le parole di cui parla?', options: ['Dell’anno scorso', 'Di questa settimana, degli ultimi giorni', 'Del mese prossimo'], a: 1 },
  { cue: [13, 14, 15], q: 'Che cosa vuole aggiungere a ogni parola?', options: ['Solo la pronuncia', 'Un test finale', 'Contesto, esempi e una nota culturale'], a: 2 },
  { cue: [16], q: 'Qual è la prima parola della challenge?', options: ['Corretto', 'Caffè', 'Grappa'], a: 0 },
  { cue: [19], q: 'Che cosa vuol dire letteralmente “caffè corretto”?', options: ['Caffè freddo', 'Caffè “corretto”, cioè sistemato', 'Caffè lungo'], a: 1 },
  { cue: [22], q: 'Che cos’è un caffè corretto?', options: ['Un cappuccino con cacao', 'Un caffè con latte e zucchero', 'Un espresso con un goccio di alcol'], a: 2 },
  { cue: [23, 24, 25], q: 'Che cosa si mette nel caffè corretto?', options: ['Dipende: grappa, sambuca o brandy', 'Sempre e solo vino', 'Panna e cioccolato'], a: 0 },
  { cue: [29], q: 'Come prende il caffè il nonno?', options: ['Senza zucchero', 'Con un goccio di grappa', 'Con tanto latte'], a: 1 },
]

// Flashcard + Parola e immagine: real photos (Wikimedia Commons), no women in any photo
const W = (path) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/960px-${path.split('/').pop()}`
export const PICTURES = [
  { word: 'il caffè', en: 'coffee (an espresso)', def: 'Bevanda scura e calda; al bar “un caffè” è un espresso.', img: W('2/24/Espresso_Coffee_01.jpg'), credit: 'Jubair1985, CC0' },
  { word: 'la tazzina', en: 'espresso cup', def: 'La piccola tazza in cui si beve l’espresso.', img: W('e/ef/Espresso_cup_and_saucer%2C_2011.jpg'), credit: 'studio tdes, CC BY 2.0' },
  { word: 'il nonno', en: 'grandpa', def: 'Il padre del padre o della madre.', img: W('9/9b/Elderly_Man_on_Park_Bench_-_Sighnaghi_-_Georgia_%2818125415778%29.jpg'), credit: 'Adam Jones, CC BY-SA 2.0' },
  { word: 'il microfono', en: 'microphone', def: 'Lo strumento che si usa per registrare la voce.', img: W('6/60/Microphone_in_SPNN_Podcast_studio.jpg'), credit: 'Myotus, CC BY 4.0' },
  { word: 'le cuffie', en: 'headphones', def: 'Si mettono sulle orecchie per ascoltare musica o podcast.', img: W('f/f6/Headphones_on_desk.jpg'), credit: 'Lirazelf, CC BY-SA 3.0' },
  { word: 'il telefono', en: 'phone', def: 'Lo usiamo per chiamare e per guardare la pagina Instagram.', img: W('c/cc/Black_smartphone_in_hand_%28Unsplash%29.jpg'), credit: 'Dennis Cortés, CC0' },
  { word: 'il calendario', en: 'calendar', def: 'Mostra i giorni, le settimane e i mesi dell’anno.', img: W('b/bb/WallCalendar.jpg'), credit: 'Claudio Elias, public domain' },
]
