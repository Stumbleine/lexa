// Curated common verbs, including regional spellings. Not a frequency ranking.
export const regular = `
abandon abbreviate abolish abort absent absorb abstract abuse accelerate accent accept
access accommodate accompany accomplish account accumulate accuse ache achieve acidify
acknowledge acquire act activate adapt add address adjust administer admire adopt adore
advance advertise advise advocate affect afford aggravate agree aid aim alarm alert align
allocate allow alter amaze amuse analyse analyze anchor anger annotate announce annoy
answer anticipate apologise apologize appeal appear applaud apply appoint appreciate
approach approve architect archive argue arrange arrest ask assemble assess assign assist
associate assume assure attach attack attempt attend attract audit authorise authorize
automate avoid award back bake balance ban bang bargain bark base bat batch bathe battle
beam beatify beg behave believe belong benefit bill blame blend bless blind blink block
bloom blush board boast boil bomb bond book bookmark boost border borrow bother bottle
bounce bow box brake branch breathe browse brush budget bump bury buzz calculate call camp
campaign capture care carry carve categorise categorize cause celebrate center centre
challenge change characterise characterize charge chart chase chat cheat check cheer chew
chop circle cite claim clap clarify classify clean clear click climb close coach code
collapse collect color colour comb combine comfort command commemorate comment commission
commit communicate compare compensate compete compile complain complete compose compromise
compute concentrate concern conclude condemn conduct confess configure confirm confront
confuse congratulate connect consent conserve consider consist construct consult consume
contact contain continue contribute convert convince cook coordinate cope copy correct
cough counsel count cover crash create criticise criticize cross crowd crush cry cultivate
cure curl customise customize cycle damage dance dare date debate decide declare decline
decorate decrease defend define delay delegate delete deliver demand demonstrate deny
depend deploy deposit describe deserve design destroy detect determine develop devote
diagnose die differ direct disagree disappear disappoint discharge disconnect discount
discover discuss dislike dismiss display distribute disturb divide document dominate
double doubt download draft drag dress drill drop drown dry dust dye earn ease edit
educate elect eliminate email embarrass embrace emerge emphasise emphasize employ empty
encode encounter encourage encrypt end enforce engage enhance enjoy enrol enroll ensure
enter entertain envy equip erase escape establish estimate evaluate examine exceed
exchange excite exclude excuse execute exercise exhaust exhibit exist expand expect
experience experiment explain explore export expose express extend extract face facilitate
fade fail fancy farm fasten favor favour fax fear feature fence fetch file fill film
filter finance fit fix flash float flood flow focus fold follow force form format
formulate found frame free frighten fry fuel fulfil fulfill function fund gain gather
generate glance glare glow glue govern grab grade graduate grant greet grin guarantee
guard guess guide hammer hand handle happen harm hate haunt head heal heat help highlight
hire honor honour hook hope host hug hunt hurry identify ignore illustrate imagine impact
implement imply import improve include increase index indicate infer influence inform
inherit initialise initialize initiate innovate insert insist inspect inspire install
integrate intend interest interpret interrupt introduce invent invest investigate invite
involve irritate issue jail join joke judge jump justify kick kill kiss knock labor labour
lack land last laugh launch level license lift limit line link list listen load locate
lock log look lower maintain manage manufacture map march mark market marry match matter
maximise maximize measure memorise memorize mend mention mind minimise minimize miss mix
model monitor motivate move multiply murder name navigate need negotiate nod nominate note
notice number obey object observe obtain occupy offer open operate oppose optimise
optimize order organise organize outline owe own pack paddle paint panic park parse
participate partner pass paste pause peel perform permit persuade phone photograph pick
picnic place plant play plug point polish post pour practice practise pray predict prepare
present preserve press presume prevent preview print process produce program programme
progress promise promote pronounce propose protect provide publish pull punish purchase
push qualify question quote rain raise rank reach react readapt realise realize recall
receive recognise recognize recommend record recover reduce reflect refresh refuse regard
register regret reject relate relax release reload rely remain remember remind remove
rename render rent repair repeat replace reply report represent request require research
reserve resize resolve respect respond rest restore result retain return reveal review
revise reward risk rob roll rub rush sack sail salt sample satisfy save scan scare scatter
schedule score scratch scream seal search seat secure seem select separate serve settle
shade shape share shelter shift ship shock shop shout shrug sigh sign simplify skate ski
skip slip slow smile smoke smooth snap sneeze snore snow socialise socialize solve sort
sound spare specialise specialize specify sponsor spray stare start state stay steer step
stir store stream stretch struggle submit succeed suggest suit summarise summarize supply
support suppose surprise surround survive suspect switch tackle tag talk target taste tax
tease tempt tend test thank threaten tidy tie tip tire tolerate touch tour track trade
train transfer translate transport trap treat trick trouble trust tune turn twist type
uncover underline uninstall unite unlock unpack update upload urge use validate value vary
verify view visit volunteer vote wait walk wander want warm warn wash waste wave weigh
welcome whisper whistle wish witness wonder work worry worship wrap yell zoom
`.trim().split(/\s+/);

// Base, past, participle.
export const irregular = `
arise arose arisen
awake awoke awoken
bear bore borne/born
beat beat beaten
bend bent bent
bet bet bet
bind bound bound
bleed bled bled
breed bred bred
broadcast broadcast broadcast
burn burned/burnt burned/burnt
burst burst burst
cast cast cast
cling clung clung
creep crept crept
deal dealt dealt
dig dug dug
dream dreamed/dreamt dreamed/dreamt
fight fought fought
forgive forgave forgiven
forbid forbade forbidden
hang hung hung
lend lent lent
light lit/lighted lit/lighted
mean meant meant
mistake mistook mistaken
overcome overcame overcome
quit quit quit
ride rode ridden
seek sought sought
slide slid slid
smell smelled/smelt smelled/smelt
spell spelled/spelt spelled/spelt
spoil spoiled/spoilt spoiled/spoilt
split split split
spread spread spread
stick stuck stuck
swear swore sworn
sweep swept swept
swing swung swung
tear tore torn
withdraw withdrew withdrawn
wind wound wound
prove proved proven/proved
lean leaned/leant leaned/leant
leap leaped/leapt leaped/leapt
spill spilled/spilt spilled/spilt
speed sped/speeded sped/speeded
spin spun spun
sting stung stung
stink stank stunk
swallow swallowed swallowed
undo undid undone
upset upset upset
weep wept wept
rebuild rebuilt rebuilt
rewrite rewrote rewritten
reset reset reset
forecast forecast forecast
kneel knelt/kneeled knelt/kneeled
flee fled fled
grind ground ground
weave wove woven
undergo underwent undergone
undertake undertook undertaken
overlook overlooked overlooked
`.trim().split(/\r?\n/);
