import { irregular, regular } from "./verbList";
const forms = ["base", "third", "past", "participle", "ing", "present"] as const;
export type VerbReading = Readonly<{
  lemma: string;
  form: typeof forms[number];
}>;

// Columns follow forms above. Only be needs additional present forms.
// Slash separates spelling variants. No guesses from suffixes of unknown words.
const entries = `
be is was/were been being am/are
have has had had having
do does did done doing
go goes went gone going
see sees saw seen seeing
eat eats ate eaten eating
write writes wrote written writing
take takes took taken taking
make makes made made making
know knows knew known knowing
give gives gave given giving
speak speaks spoke spoken speaking
break breaks broke broken breaking
choose chooses chose chosen choosing
forget forgets forgot forgotten forgetting
drive drives drove driven driving
fly flies flew flown flying
freeze freezes froze frozen freezing
steal steals stole stolen stealing
wake wakes woke woken waking
wear wears wore worn wearing
throw throws threw thrown throwing
draw draws drew drawn drawing
show shows showed shown/showed showing
grow grows grew grown growing
blow blows blew blown blowing
run runs ran run running
come comes came come coming
get gets got got/gotten getting
feel feels felt felt feeling
find finds found found finding
think thinks thought thought thinking
buy buys bought bought buying
bring brings brought brought bringing
teach teaches taught taught teaching
catch catches caught caught catching
leave leaves left left leaving
lose loses lost lost losing
meet meets met met meeting
read reads read read reading
say says said said saying
sell sells sold sold selling
send sends sent sent sending
sleep sleeps slept slept sleeping
spend spends spent spent spending
stand stands stood stood standing
tell tells told told telling
understand understands understood understood understanding
win wins won won winning
become becomes became become becoming
begin begins began begun beginning
bite bites bit bitten biting
drink drinks drank drunk drinking
fall falls fell fallen falling
hide hides hid hidden hiding
lie lies lay/lied lain/lied lying
lay lays laid laid laying
lead leads led led leading
ring rings rang rung ringing
rise rises rose risen rising
sing sings sang sung singing
sink sinks sank sunk sinking
sit sits sat sat sitting
shake shakes shook shaken shaking
shine shines shone/shined shone/shined shining
shoot shoots shot shot shooting
shut shuts shut shut shutting
strike strikes struck struck/stricken striking
swim swims swam swum swimming
cut cuts cut cut cutting
put puts put put putting
hit hits hit hit hitting
set sets set set setting
hurt hurts hurt hurt hurting
cost costs cost cost costing
feed feeds fed fed feeding
keep keeps kept kept keeping
build builds built built building
pay pays paid paid paying
hear hears heard heard hearing
hold holds held held holding
let lets let let letting
like likes liked liked liking
love loves loved loved loving
live lives lived lived living
arrive arrives arrived arrived arriving
watch watches watched watched watching
finish finishes finished finished finishing
study studies studied studied studying
try tries tried tried trying
stop stops stopped stopped stopping
plan plans planned planned planning
prefer prefers preferred preferred preferring
occur occurs occurred occurred occurring
admit admits admitted admitted admitting
refer refers referred referred referring
control controls controlled controlled controlling
travel travels traveled/travelled traveled/travelled traveling/travelling
cancel cancels canceled/cancelled canceled/cancelled canceling/cancelling
label labels labeled/labelled labeled/labelled labeling/labelling
signal signals signaled/signalled signaled/signalled signaling/signalling
dial dials dialed/dialled dialed/dialled dialing/dialling
debug debugs debugged debugged debugging
learn learns learned/learnt learned/learnt learning
`;

const index = new Map<string, VerbReading[]>();
function register(columns: string[]) {
  const lemma = columns[0];
  columns.forEach((column, i) => {
    for (const spelling of column.split("/")) {
      const readings = index.get(spelling) ?? [];
      readings.push({ lemma, form: forms[i] });
      index.set(spelling, readings);
    }
  });
}

for (const line of entries.trim().split(/\r?\n/)) register(line.split(" "));
// Double final consonants only for known stressed endings.
const double = new Set(("program ban bat beg chat chop clap commit drag drop equip fit format grab grin hug infer log map nod permit plug regret rob rub scan ship shop shrug skip slip snap step stir submit tag tip transfer trap wrap bet dig quit split spin upset reset").split(" "));
const both = new Set("focus fuel level model worship counsel".split(" "));

function inflect(v: string, past?: string, participle?: string) {
  const y = /[^aeiou]y$/.test(v);
  const third = y ? v.slice(0,-1) + "ies" : v + (/(s|x|z|ch|sh|do|go)$/.test(v) ? "es" : "s");
  const stem = double.has(v) || ["enrol","fulfil"].includes(v) ? v + v.at(-1)
    : v.endsWith("ic") ? v + "k" : v;
  const progressive = v.endsWith("ie") ? v.slice(0,-2) + "y" :
    /e$/.test(v) && !/(ee|ye|oe)$/.test(v) ? v.slice(0,-1) : stem;
  const ed = y ? v.slice(0,-1) + "ied" : stem + (v.endsWith("e") ? "d" : "ed");
  const variant = (suffix: string) => both.has(v) ? "/" + v + v.at(-1) + suffix : "";
  const regularPast = ed + variant("ed");
  register([v, third, past ?? regularPast, participle ?? regularPast, progressive + "ing" + variant("ing")]);
}
for (const v of regular) inflect(v);
for (const row of irregular) {
  const [v, past, participle] = row.split(" ");
  inflect(v, past, participle);
}

export const verbCount = [...index.values()].filter(list => list.some(r => r.form === "base")).length;

export function lookupVerb(word: string): readonly VerbReading[] {
  return index.get(word.toLowerCase()) ?? [];
}

// Candidates only. For example, 's may also be possessive.
const contractions = new Map<string, readonly string[]>([
  ["'s", ["is", "has"]], ["'d", ["had", "would"]], ["'ll", ["will"]],
  ["'m", ["am"]], ["'re", ["are"]], ["'ve", ["have"]],
  ["won't", ["will"]], ["can't", ["can"]],
]);
for (const aux of "is are was were have has had do does did would could should must".split(" ")) {
  contractions.set(aux + "n't", [aux]);
}

export function auxiliaryCandidates(word: string): readonly string[] {
  return contractions.get(word.toLowerCase().replaceAll("’", "'")) ?? [];
}
