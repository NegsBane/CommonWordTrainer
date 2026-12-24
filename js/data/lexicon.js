/*
 * Lexicon: the part(s) of speech of every common word, plus "meaning tags" the
 * sentence templates use to pick words that make sense together.
 *
 * NOUNS       singular/plural : tags     (regular plurals can be left out;
 *                                         "-" means that form is not used)
 * MASS_NOUNS  word : tags                (no plural: water, music, ...)
 * NAMES       word : tags                (take no article: America, Christmas)
 * VERBS       base/past/pastParticiple : tags
 *             "-" means that form is not used
 *             "!" after the base doubles the last letter (run! -> running)
 * ADJECTIVES  word : tags
 * OTHER       everything else, listed by type
 *
 * A word may appear in several sections (play = verb and noun).
 */
(function (root) {
  const SWT = (root.SWT = root.SWT || {});

  const NOUNS = `
    # people
    boy: person kid hero; girl: person kid hero; child/children: person kid; baby/babies: person tiny
    man/men: person grown; woman/women: person grown; lady/ladies: person grown hero
    person/people: person; friend: person pal; teacher: person job; student: person kid
    doctor: person job; farmer: person job grown husband hero; worker: person job; king: person job grown husband hero
    president: person job; captain: person job grown husband hero; chief: person job grown husband
    scientist: person job; soldier: person job; mother: family; father: family; brother: family
    sister: family; uncle: family; son: family; wife/wives: spouse; member: member
    team: team; group: team of; class/classes: team event; crowd: team; family/families: team kin; army/armies: army
    company/companies: firm; business/businesses: firm; government: firm; bank: firm place in
    human: human; general/-: general

    mom: family; dad: family; parent: family; guy: person grown

    # animals
    bear: animal; bird: animal flier pet; cat: animal pet; cow: animal farmyard; dog: animal pet
    horse: animal farmyard; pig: animal farmyard; rabbit: animal pet; sheep/sheep: animal farmyard
    duck: animal flier farmyard; chicken: animal farmyard; squirrel: animal; fish/fish: animal swimmer pet
    insect: animal flier; -/cattle: herd

    # food
    apple: food fruit thing; egg: food thing; cake: food thing; crop: crop plant

    # things you can hold or use
    ball/-: thing toy; bell: thing; book: thing readable; box/boxes: thing in in_box; hat: thing clothes
    doll: thing toy; toy: thing toy; letter: readable term; paper: thing readable; stick: thing tool
    string: thing tie; rope: thing tie tool; rock: thing hard on; stone: thing hard; ring: thing
    glass/glasses: thing in; wheel: thing part_car; tool: thing tool; picture: thing art; phone: thing machine tool
    radio/radios: thing machine; map: thing readable tool; list: readable of; seed: seed; flower: thing plant; bone: thing bone
    dollar: money; cent: money; gun: gun; instrument: instrument; machine: machine tool; engine: machine
    key: thing; record: record; page: readable; poem: readable; story/stories: readable event_told
    sentence: readable term; word: readable term; note: thing readable; message: readable; dictionary/dictionaries: thing readable
    paragraph: readable term; phrase: readable term; report: readable; copy/copies: copy; song: song
    present: thing; block: thing toy; wire: thing; tube: thing; drawing: thing art; chart: readable; sign: readable
    pole: pole; coat: thing clothes; dress/dresses: thing clothes; shoe: thing clothes; -/clothes: clothes
    post: pole; card: thing readable; product: product

    tablet: thing machine tool; TV: thing machine; screen: screen; email: readable; text: readable; app: tech; website: tech; video: tech; download: tech; password: password; internet/-: internet

    # vehicles
    car: vehicle in ride big cab; train: vehicle ride big; truck: vehicle in ride big cab; boat: vehicle ride big; ship: vehicle ride big
    plane: vehicle ride big

    # furniture and parts of a house
    table: furniture on big; bed: furniture on big hard; chair: furniture on big hard; seat: furniture on hard; door: door big
    window: door big; wall: wall big; floor: floor on hard groundword; ground/-: floor on hard groundword

    # places
    school: place in; store: place in; shop: place in; farm: place on; garden: place in; park: place in
    house: place in big building; building: place in big building; church/churches: place in building; office: place in
    factory/factories: place in; mall: place in; city/cities: place in townword; town: place in townword; village: place in townword; forest: place in
    field: place in; yard: place in; valley: place in; desert: place in; island: place on; mountain: place big high
    hill: place on high; road: place on way; street: place on way; river: place water in lake flows; lake: place water in lake; ocean: place water in lake
    sea: place water in lake; stream: water flows; coast: shore; country/countries: place land in; nation: land; state: land; capital: land
    region: land; world/-: whole; earth/-: whole planetword; room: room in in_box; home: home; corner: spot; center: spot part; spot: spot
    place: spot; hall: in; area: land; site: spot; section: section; property/properties: property; land: land
    mine: mine; hole: hole

    # sky, weather, plants
    sun/-: sky; moon/-: sky planetword; star: sky; cloud: sky; sky/-: skyonly; planet: sky sci planetword; tree: plant big tree; plant: plant
    wave: wave; wind: windword; branch/branches: branch; wood/-: woodword

    # body
    eye: body pairs; ear: body pairs; nose/noses: body; mouth: body; head: body; face: body; hand: body pairs; arm: body pairs
    leg: body pairs; foot/feet: body pairs unit; finger: body; shoulder: body pairs; heart: heart; body/bodies: whole_body; wing: wing
    voice: voice; mind: mind; bone: bone

    # time
    day: time dur good dayword clock; night: time dur dayword; morning: time part_day good dayword; evening: time part_day good dayword; week: time dur span clock; month: time dur span clock
    year: time dur span clock; hour: time dur clock; minute: time dur clock; moment: moment dur; summer: season span; winter: season span; spring/-: season span; fall/-: season span
    century/centuries: dur; birthday: party_day; age: attr; period: dur; time: times

    afternoon: time part_day good dayword; weekend: weekend; tomorrow/-: dayname; yesterday/-: dayname

    # events
    party/parties: event; game: event play; trip: event; race: event play; visit: event; show: event; dance: event; match/matches: event play
    test: event schooltask; ride: event; walk: event; swim: swim; play: event; job: idea task; exercise: schooltask; experiment: schooltask

    # school words
    noun: term; verb: term; vowel: term; syllable: term; suffix/suffixes: term; adjective: term; number: term of
    fraction: term math frac; decimal: term math frac; equation: term math; symbol: term; sum: math; total: math; product: math
    question: ask idea; answer: idea; example: idea; problem: idea ask; subject: idea; object: object; pattern: pattern
    circle: shape shape3; square: shape shape3; triangle: shape shape3; line: shape; angle: shape; column: shape; row: shape of; track: shape; mark: shape

    # ideas
    idea: idea; plan: idea rulelike; reason: idea; rule: idea rulelike; fact: idea; method: idea; design: idea art design; law: idea rulelike; result: idea; detail: idea
    system: idea; change: idea; process/processes: idea; project: idea; statement: idea; thought: idea; point: cause; solution: idea
    factor: cause; force: cause sci; effect: cause; cause: cause; interest: interest; difference: idea; experience: idea event; step: idea
    choice: idea; chance: chance; wish/wishes: wish; hope: wish; dream: wish; deal: deal; condition: condition; position: position
    surprise: surprise; feeling: feeling; study/studies: idea; matter: matter; term: term_; case: case; course: course; order: order; practice/-: practice

    # science
    cell: sci; element: sci; metal: sci; substance: sci; material: sci; current: sci; compound: sci; animal: animalword sci; machine: machine

    # parts and measurements
    top: part; bottom: part; side: part; middle/-: part; edge: part; end: part; front/-: part; back/-: part_only body_back; part: portion; piece: portion of
    half/halves: portion; surface: part; base: part; tip: part; outside/-: part_only; inside/-: part_only
    size: attr attr_len; shape: attr; weight: attr attr_len; color: attr colorword; price: attr; cost: attr; length: attr attr_len; value: attr; name: attr nameword; temperature: attr
    speed: attr; height: attr; amount: amount; distance: amount; level: level; scale: scale; fire: fire; nest: nest; bill: bill; root: root; bit: portion; board: board on; action: action; mail/-: mail; unit: unit2; type: kindof; kind: kindof
    pound: unit; inch/inches: unit; mile: unit; yard: unit
    pair: of; set: of; lot: lot; score: score; statement: idea; list: of; sound: sound; movement: movement; tone: tone
    thing: anything; industry/industries: industry; division: division; use: use; service: service; war: war; fight: fight; death: death; life/lives: life
    stream: water flows; direction: direction; view: view; sight: view; touch/-: touch; turn: turn; rest/-: rest; past/-: past; group: of; base: base
    million: bignum; hundred: bignum; thousand: bignum; living: living; west/-: dir; east/-: dir; north/-: dir; south/-: dir; way: wayword; wash/-: chore
    leader: person job; director: person job; player: person job; officer: person job; lawyer: person job; attorney/attorneys: person job; professor: person job; expert: person job; writer: person job
    author: person job; artist: person job; manager: person job; driver: person job; reporter: person job; editor: person job; critic: person job; researcher: person job; coach: person job
    judge: person job; guard: person job; agent: person job; chairman/chairmen: person job; patient: person; employee: person; candidate: person; customer: person; client: person; consumer: person
    citizen: person; resident: person; voter: person; guest: person; owner: person; partner: person; participant: person; neighbor: person; fan: person; adult: person; reader: person; associate: person
    youth: person; -/folk: person; husband: family; member: person; committee: team org; staff/-: team org; troop: team org; band: team org; club: team org; community: team org; audience: team org
    agency: org; department: org; organization: org; institution: org; administration: org; firm: org; society: org; network: org; district: org; college: place in building; market: place in building
    court: place in building; kitchen: place in building; hospital: place in building; restaurant: place in building; apartment: place in building; hotel: place in building; classroom: place in building
    station: place in building; university: place in building; neighborhood: place in building; facility: place in building; camp: place in building; stage: place on; path: place way on; border: shore
    bus: vehicle ride big; vehicle: vehicle ride big; cup: thing in; bag: thing in in_box; gift: thing; item: thing; product: thing; image: thing; camera: thing machine tool; photo: thing art
    painting: thing art; suit: thing clothes; television: thing machine; bar: thing; magazine: thing readable; newspaper: thing readable; document: readable; contract: readable; article: readable
    survey: readable; review: readable; film: tech; program: tech; series/series: tech of; brain: body; knee: body pairs; minute: time dur span clock; hour: time dur span clock; month: time dur span clock
    decade: time dur span clock; season: span; event: event; meeting: event; conference: event; campaign: event; election: event; interview: event; battle: event; tour: event; trial: event
    performance: event; competition: event; debate: event; discussion: event; conversation: event; speech: event; flight: event; mission: event; lesson: event; investigation: event; collection: of
    variety: of; couple: of; issue: topic; policy: topic; role: topic; effort: topic; rate: topic; relationship: topic; tax: topic; decision: topic; situation: topic; source: topic; culture: topic
    opportunity: topic; economy: topic; risk: topic; goal: topic; career: topic; approach: topic; fund: topic; quality: topic; pressure: topic; resource: topic; disease: topic; ability: topic
    character: topic; loss: topic; degree: topic; analysis/analyses: topic; skill: topic; authority: topic; strategy: topic; truth: topic; theory: topic; impact: topic; purpose: topic; reality: topic
    investment: topic; agreement: topic; threat: topic; responsibility: topic; option: topic; reform: topic; relation: topic; release: topic; opinion: topic; credit: topic; version: topic
    species/species: topic; attitude: topic; concept: topic; argument: topic; feature: topic; possibility: topic; vision: topic; status: topic; attempt: topic; tradition: topic; target: topic
    demand: topic; benefit: topic; advantage: topic; sample/samples: topic; identity: topic; title: topic; technique: topic; principle: topic; aspect: topic; failure: topic; comment: topic
    procedure: topic; belief: topic; religion: topic; influence: topic; reaction: topic; perspective: topic; connection: topic; context: topic; category: topic; victory: topic; function: topic
    activity: topic; affair: topic; basis/-: topic; budget: topic; challenge: topic; charge: topic; claim: topic; concern: topic; conflict: topic; crisis/crises: topic; development: topic; focus/-: topic
    finding: topic; generation: topic; income: topic; location: topic; memory: topic; mistake: topic; operation: topic; population: topic; potential/-: topic; presence/-: topic; response: topic
    scene: topic; strength: topic; structure: topic; style: topic; success: topic; task: topic; treatment: topic; environment: topic; project: topic; choice: topic; detail: topic
    -/police: police; model: model; date: date; grade: grade; background: background; address: address; account: account; access/-: access; stock: stock; -/sales: sales; source: source; majority: majority; quarter: quarter; beginning: beginning; shot: shot; murder: murder; crime: crime; drug: drug; attack: attack; victim: victim; weapon: weapon; prison: prison
    future/-: future; sport: sport; dinner: dinner; -/media: media; hell/-: hell; spirit: spirit; faith/-: faith; marriage: marriage; gain: gain; baseball/-: baseball
    right: right; talk: talk; look: look; sleep/-: rest; rise: riseword; trouble: trouble; stand: standword; light: light; other: otherword
  `;

  const MASS_NOUNS = `
    bread: food; corn: food grows; meat: food; fruit: food grows; sugar: food; food: food; ice: cold_stuff; chicken: food; fish: food; cake: food
    milk: drink; water: drink liquid; oil: liquid; snow: weather cold_stuff; rain: weather; wind: blows; weather: weather_word
    grass: grows ground_cover; sand: ground_cover; soil: ground_cover; wood: mat; gold: mat; iron: mat; steel: mat; metal: mat; glass: mat; paper: mat
    stone: mat; cotton: mat; cloth: mat; land: ground_cover; hair: hair; skin: skin; blood: blood; air: air
    science: study; history: study; art: study; music: study listen; addition: study; division: study; language: study; reading: study
    money: need; help: need; time: need; love: need; hope: need; work: need; practice: need; rest: need; energy: need sci; information: need; space: need
    sleep: need; exercise: need; power: need sci; trouble: trouble; fun: fun; control: need; heat: sci; light: sci; sound: sci; oxygen: sci; gas: sci; matter: sci; speed: sci
    news: news; rhythm: rhythm; interest: need; surprise: surprise; sense: sense; life: life; trade: trade; industry: trade; wonder: wonder; property: trade; crime: trouble; support: need; care: need
    increase: change; supply: supply; homework: homework; violence: violence; wine: wine
    research: study; education: study; technology: study; politics: study; communication: study; labor: study; knowledge: study; learning: study; culture: study; medicine: study; health: need
    attention: need; evidence: need; defense: need; security: need; growth: need; management: need; peace: need; production: need; safety: need; freedom: need; protection: need; equipment: need
    justice: need; leadership: need; training: need; treatment: need; credit: need; insurance: need; strength: need; behavior: topic_mass; nature: topic_mass; intelligence: topic_mass
    construction: topic_mass; religion: topic_mass; pain: topic_mass; success: topic_mass; data: topic_mass; technology: topic_mass; coffee: drink
  `;

  const NAMES = `
    Mom: parent_name; Dad: parent_name
    America: country nation; English: tongue; French: tongue
    God: god; Japanese: tongue; Greek: tongue
  `;

  const VERBS = `
    # things people and animals do
    run!/ran/run: act animal move with; jump: act animal; walk: act animal move with talk_walk; play: act animal with; sleep/slept/slept: act animal
    eat/ate/eaten: act animal food with; sing/sang/sung: act with to about songs; laugh: act; work: act with; read/-/-: act with to readit about
    swim!/swam/swum: act animal with; dance: act with; rest: act animal; cry: act; talk: act with to about; listen: act to; smile: act; draw/drew/drawn: act see_draw thing_make
    paint: act see_draw paintit; cook: act food; write/wrote/written: act to readit about; climb: act; study: act with learn; march: act move; shop!: act with
    exercise: act with; wait: act; help: act person; sit!/sat/sat: act animal with place_on; stand/stood/stood: act animal place_on; drink/drank/drunk: animal drink
    fly/flew/flown: fly; ride/rode/ridden: ride; drive/drove/driven: drive; travel: move with; go/went/gone: move; come/came/come: move_here; hurry: move
    sail: sail; race: act; hunt: hunt; fish: hunt; hide/hid/hidden: animal; lie/lay/lain: lie; lay/laid/laid: lay; live: live; stay: stay link; speak/spoke/spoken: to about
    shout: shout; call: person shout; wave: act; try: want_to; practice: act learn

    # things people do to things
    see/saw/seen: see person; find/found/found: see person hold; like: see_plain food drink learn want_to idea; love: see_plain food drink learn want_to; watch: see
    notice: see person; remember: see person idea; miss: see_plain; observe: see; follow: follow; hear/heard/heard: person hear about; know/knew/known: person idea; meet/met/met: person
    thank: person; visit: person visit; ask: person ask; join: person; answer: answer; surprise: person; believe: believe
    hold/held/held: hold; carry: hold haul; take/took/taken: hold haul; buy/bought/bought: hold food drink plant clothes; bring/brought/brought: haul hold give food drink; want: hold food drink want_to plant clothes
    need: hold food drink want_to plant clothes needit; get!/got/got: hold food drink needit; have/had/had: hold food drink clothes needit; use: use; move: haul hold thing_do; drop!: hold; lift: hold; pull: hold haul; push: hold haul
    keep/kept/kept: hold; wash: hold clothes paintit; clean: hold paintit; pick: hold plant; sell/sold/sold: hold food give; choose/chose/chosen: hold idea; save: hold; pass: hold give; send/sent/sent: hold give
    receive: hold; touch: touch; own: own; give/gave/given: give; show/showed/shown: give; hit!/hit/hit: hit; beat/beat/beaten: beat; win!/won/won: win; lose/lost/lost: win hold
    throw/threw/thrown: hold; tie/tied/tied: tie; make/made/made: make food thing_make; build/built/built: build make; create: make; design: make build; produce: produce; develop: produce; print: readit
    wear/wore/worn: wear clothes; dress: dressv; cut!/cut/cut: cut; break/broke/broken: break thing_do; fill: fill; cover: cover; burn: burn; catch/caught/caught: catch; pay/paid/paid: pay
    open: open; close: open; plant: plant grow; grow/grew/grown: plant grow; smell: food; enjoy: food learn fun; serve: food; order: food; share: food; enter: enter; leave/left/left: enter; reach: enter
    cross: cross; put!/put/put: put; set!/set/set: put; place: put; fit!: fit; free: free; raise: raise; stretch: stretch; control: control; point: point; spread/spread/spread: spread; roll: thing_do; ring/rang/rung: ring
    collect: hold; copy: readit; finish: readit begin_it; begin!/began/begun: want_to begin_it; start: want_to begin_it; end: end; continue: want_to begin_it; stop!: thing_do act stop_it; return: move; turn: thing_do; trade: trade
    supply: provide; provide: provide; prepare: food; act: act; repeat: repeat; count: count; add: add; check: check idea; spell: spell; underline: underline; mark: underline; circle: underline
    train: train; record: record; name: name; separate: separate; divide: divide; include: include; connect: fit; support: support; force: force; press: press; lead/led/led: lead; allow: allow; let!/let/let: let; hurt/hurt/hurt: hurt
    fight/fought/fought: fight; kill: kill; die: die; increase: increase; row: sail; saw/sawed/sawn: cut_wood; land: land; settle: settle; locate: locate; step!: step; search: search; mail: mail

    email: message; text: message; download: download; screen: screen

    accept: topic_do; achieve: topic_do; affect: topic_do; approach: topic_do; avoid: topic_do; challenge: topic_do; conduct: topic_do; define: topic_do; demand: topic_do; demonstrate: topic_do
    deny: topic_do; examine: topic_do; extend: topic_do; fund: topic_do; handle: topic_do; identify: topic_do; ignore: topic_do; imagine: topic_do; improve: topic_do; influence: topic_do
    introduce: topic_do; judge: topic_do; limit: topic_do; maintain: topic_do; manage: topic_do; mention: topic_do; prevent: topic_do; promote: topic_do; prove: topic_do; publish: topic_do
    realize: topic_do; recall: topic_do; recognize: topic_do; reduce: topic_do; reform: topic_do; release: topic_do; replace: topic_do; require: topic_do; reveal: topic_do; review: topic_do
    establish: topic_do; target: topic_do; treat: topic_do; debate: topic_do; support: topic_do; discuss: topic_do; announce: that; claim: that; insist: that; assume: that; realize: that; admit!: that
    argue: that; imagine: that; reveal: that; prove: that; recall: that; mention: that; worry: that; encourage: person; protect: person; remind: person; introduce: person; avoid: person; ignore: person
    recognize: person; contact: person; interview: person; influence: person; treat: person; feed/-/-: person; marry: person; hire: person; participate: act; perform: act; vote: act; camp: act
    survive: act; argue: act; worry: act; respond: act; apply: act; coach: act; attempt: want_to; promise: want_to; refuse: want_to; tend: want_to; fail: want_to; manage: want_to; seek/-/-: want_to
    offer: want_to; demand: want_to
    offer: give; gather: hold; grab!: hold; deliver: hold haul; remove: hold; replace: hold; tape: hold; film: see; respond: to; destroy: harm; attack: harm; threaten: harm; shoot/-/-: shoot; murder: harm; shake/-/-: shake; hang/-/-: hang; forget/-/-: forget; spend/-/-: spend; earn: spend; strike/-/-: strike; commit!: commit; operate: operate; engage: engage; sort: sort
    attend: attend; combine: combine; depend: depend; lack: lack; refer!: refer; reflect: reflect; relate: relate; stare: stare; suffer: suffer; contribute: contribute; emerge: emerge; involve: involve; occur!: occur

    # thinking and saying
    think/thought/thought: about think; learn: learn about; understand/understood/understood: person idea; explain: idea; describe: idea see_draw; discover: idea see; discuss: idea; consider: idea; compare: compare; suggest: idea; express: express
    solve: solve; guess: guess; decide: decide want_to; plan!: want_to; hope: want_to; wish: want_to; agree: agree want_to; expect: want_to; say/said/said: say; tell/told/told: tell; report: report; state: state; mean/meant/meant: mean; wonder: wonder about
    suppose: suppose; correct: correct; determine: determine; measure: measure; complete: complete; experiment: experiment; change: change; teach/taught/taught: learn; indicate: indicate; represent: represent; experience: experience
    feel/felt/felt: link; look: link look; seem: link; become/became/become: became; remain: link; appear: appear; sound: sound; happen: happen; interest: interest; care: care; matter: matter; cost/cost/cost: cost; last: last; equal: equal
    belong: belong; contain: contain; arrive: arrive; fall/fell/fallen: thing_do fall; rise/rose/risen: rise; blow/blew/blown: blow; flow: flow; rain: rain; snow: rain; cause: cause; process: process; trouble: trouble; result: result; rule: rule; face: face; light/lit/lit: light; fear: fear; back: back; hand: give; exist: exist; object: object; bear/bore/born: bear; dry: dry; cool: cool; warm: cool
    figure: figure; interested: interested; form: form; match: match; deal/dealt/dealt: deal; head: head; score: score; seat: seat; shoulder: shoulder; wire: wire; iron: iron; notice: see; question: ask; range: range; fear: fear; rope: rope; spot!: see; note: note; request: ask; paper: paper; bank: bank; service: service; touch: touch; time: time; sign: sign; sense: sense; value: value; view: see; map!: map; level: level; list: list; land: land; shape: shape
  `;

  // 3rd-person / -ing forms that do not follow the spelling rules.
  const VERB_SPECIALS = { have: ['has', 'having'], tie: ['ties', 'tying'], lie: ['lies', 'lying'], die: ['dies', 'dying'], do: ['does', 'doing'] };

  const ADJECTIVES = `
    # colors
    black: color animal_color hair; blue: color; brown: color animal_color hair growscolor; green: color growscolor; red: color; white: color animal_color; yellow: color; gold: gold
    # size
    big: size person animal thing place; little: size person animal thing place cute; small: size person animal thing place body; large: size animal thing place; huge: size animal thing place; tiny: size animal thing body
    long: length hair; short: length person hair; tall: person tall growscolor; wide: wide; high: high; deep: deep; thick: thick; thin: thick; low: low volume; great: great feel_good good idea day event feel; flat: flat; round: round; square: round; full: full
    # people and animals
    happy: person animal feel mood; kind: person; nice: person day place; strong: person animal feel mood body became; young: person animal; old: person animal thing place; funny: person animal funny_story event; famous: person place became; rich: person became; poor: person
    quiet: person place feel mood animal volume became; special: person thing day event idea; hungry: person animal feel; good: good feel_good food idea day event feel mood person; wild: wild; afraid: feel mood; ready: feel; sure: feel mood; safe: place; free: feel; well: feel; fine: feel day idea; better: feel idea; alone: alone
    sleepy: feel person animal; important: person idea; silent: feel; strange: idea thing place feel_good; beautiful: animal thing place day; pretty: thing place cute day; sick: feel; dead: dead; loud: loud volume; human: humanadj
    # things
    new: thing place idea; clean: thing place clothesadj; broken: broken; soft: texture volume; hard: texture idea; heavy: thing; light: thing; modern: place machineadj; electric: machineadj; wooden: thing; sharp: sharp; dark: daydark place; bright: brightadj daydark
    dry: weather dryness; hot: food weather hot; cold: food weather feel body; warm: food weather body feel; cool: weather; fresh: food; open: openadj; clear: clearadj idea; real: real; free: feel; fast: fast; slow: fast; bad: idea day feel_good good; longer: longer
    # ideas
    easy: idea; simple: idea; different: idea thing; difficult: idea; interesting: idea event place; exciting: event idea; correct: right; right: right; wrong: right; true: true; possible: poss; necessary: poss; common: idea; similar: similar; certain: certain; various: various
    main: ord; first: ord; last: ord; next: ord; second: ord; third: ord; only: ord; best: best; major: idea; complete: complete; whole: whole; entire: whole; equal: equal; fair: idea; general: general; particular: particular; single: single; current: current
    same: same; opposite: opposite; other: other; direct: direct; separate: separate; public: public; natural: natural; present: present; past: past; compound: compoundadj; able: able; near: near; far: near; late: late; early: late; straight: straight
    fun: event; northern: region; southern: region; western: region; national: region; least: least; less: less; more: moreadj; most: mostadj; such: such; own: own; half: half; enough: enough; mean: meanadj; left: leftright; upper: upper; front: front; inside: inside; outside: inside; ten: tenadj
    political: topicadj; social: topicadj; local: topicadj; economic: topicadj; international: topicadj; recent: topicadj; personal: topicadj; medical: topicadj; private: topicadj; foreign: topicadj
    central: topicadj; environmental: topicadj; physical: topicadj; financial: topicadj; democratic: topicadj; legal: topicadj; religious: topicadj; final: topicadj; traditional: topicadj
    cultural: topicadj; specific: topicadj; commercial: topicadj; professional: topicadj; global: topicadj; original: topicadj; basic: topicadj; historical: topicadj; academic: topicadj; moral: topicadj
    annual: topicadj; regular: topicadj; individual: topicadj; independent: topicadj; federal: topicadj; military: topicadj; civil: topicadj; national: topicadj; standard: topicadj; serious: topicadj idea
    significant: topicadj idea; effective: topicadj idea; critical: topicadj idea; positive: topicadj idea; negative: topicadj idea; perfect: topicadj idea; wonderful: topicadj idea
    dangerous: topicadj idea; popular: topicadj idea; normal: topicadj idea; tough: topicadj idea; healthy: person; powerful: person; wonderful: person; perfect: person; tough: person; popular: person
    successful: person; active: person; concerned: feel; responsible: feel; healthy: feel; former: jobadj; previous: jobadj; senior: jobadj; executive: jobadj; potential: jobadj; additional: jobadj
    independent: jobadj; professional: jobadj
    broad: size; average: average; available: available; likely: likely; aware: aware; willing: willing; worth: worth; involved: involved; supposed: supposed; female: female; native: native; nuclear: nuclear; daily: daily
    favorite: favorite; digital: machineadj; online: online; sorry: sorry; welcome: welcome; okay: okay
    American: nat; British: nat; English: nat; French: nat; Greek: nat; Indian: nat; Japanese: nat; born: bornadj; written: writtenadj; prepared: preparedadj; covered: coveredadj; excited: feel; tied: tiedadj; surprised: feel; gone: goneadj; done: doneadj; living: livingadj; following: followingadj; lost: feel; decimal: mathadj; back: backadj; middle: middleadj; future: future; official: official; standard: standard; magic: magic; closed: openadj; settled: settledadj; located: locatedadj; stretched: stretchedadj; printed: printedadj; developed: developedadj; divided: dividedadj; finished: doneadj; interested: feel; quick: fast; east: dirn; west: dirn; north: dirn; south: dirn; far: near; hundred: hundredadj; warm: weather
  `;

  /* Everything that is not a plain noun, verb or adjective.  type tag: words */
  const OTHER = `
    article any: the, a, an
    det one: the, a, an, my, your, his, her, our, their, this, that, another
    det each: each, every
    det person: the, a, an, this, that, another
    det people: the, these, those, some, many, few, several, two, three, four, five, six, seven, eight, nine, ten
    det many: the, my, your, his, her, our, their, these, those, some, many, few, several, two, three, four, five, six, seven, eight, nine, ten
    det mass: the, my, your, his, her, our, their, this, some
    det more: whatever, all, both, any, no, enough, more, most, much, which, what, whose, other, such, half, less, least, various, either, few, its, one, own
    poss any: my, your, his, her, our, their
    number many: two, three, four, five, six, seven, eight, nine, ten
    number more: billion, dozen, one, hundred, thousand, thousands, million, half, first, second, third, single
    pronoun plural: I, you, we, they
    pronoun be: you, we, they
    pronoun single: he, she
    pronoun all: I, you, he, she, we, they
    pronoun object: me, you, him, her, us, them, it
    pronoun others: me, him, her, us, them, it
    pronoun self: myself, yourself, himself, herself, itself, ourselves, themselves
    pronoun any_one: everyone, someone, everybody, somebody, nobody
    pronoun ask_one: anyone, anybody, someone, somebody, everyone, everybody
    pronoun owner: mine, yours, theirs
    pronoun more: whom, whoever, it, this, that, these, those, who, which, what, whose, everything, something, anything, nothing, one, some, any, all, both, each, few, many, several, other, others, another, mine, more, most, enough, none, either, its, such, much, whether
    modal yes: can, will, must, may, should, could, would, might, shall
    modal no: cannot, can't, won't, couldn't, wouldn't
    preposition near: by, near, behind, beside, around, beyond
    preposition over: over, under, above, below
    preposition in: in, inside
    preposition into: into
    preposition on: on, upon
    preposition to: to, toward
    preposition time: before, after, during
    preposition more: onto, despite, including, according, following, of, for, with, without, from, about, at, as, like, across, against, along, among, between, down, up, off, out, outside, past, per, since, through, throughout, till, until, within, than, over, near, but, except, round, back, inside, together
    adverb how: easily, directly, slowly, quickly, carefully, well, fast, alone
    adverb when: today, now, again, soon, later, tonight, tomorrow
    adverb now: today, now, again
    adverb then: today, again, yesterday
    adverb often: always, never, often, sometimes, usually, generally, mostly
    adverb degree: very, so, too, quite, really, rather, absolutely, completely, particularly, relatively, slightly
    adverb where: here, there, outside, inside, somewhere, everywhere
    adverb dir: up, down, in, out
    adverb goto: here, there, outside, inside, away, home, somewhere, everywhere
    adverb maybe: perhaps, maybe
    adverb sentence: finally, suddenly, apparently, certainly, clearly, eventually, immediately, indeed, obviously, recently
    adverb more: anywhere, online, okay, nearly, recently, simply, highly, therefore, indeed, whenever, wherever, together, not, also, almost, already, actually, ahead, ago, especially, even, ever, exactly, far, further, however, instead, just, long, more, most, much, no, once, only, probably, still, though, then, twice, yet, when, where, why, how, up, down, off, out, back, along, around, about, away, better, best, before, after, early, late, hard, high, low, right, left, first, last, next, else, enough, less, least, straight, over, under, above, below, near, open, all, as, any, either, off, on, in, together, behind, below, both, since, that, across, apart, forward, pretty, half, loud, past, through, sure, yesterday, without, tomorrow, ever, any, little, today, sharp, clear, flat, wide, deep, free, real, direct, well, please, round, upon
    conjunction any: and, but, or, because, if, when, while, although, though, since, until, before, after, as, so, than, that, whether, once, where, however, nor, either, both, yet, like, except
    interjection any: hey, thanks, sorry, yes, no, oh, well, please, goodbye, thank, okay, hello, wow, sure, right
    contraction any: I'm, I'll, it's, let's, we'll, you're, isn't, wasn't, don't, doesn't, didn't, can't, won't, couldn't, wouldn't
    helper any: be, am, is, are, was, were, been, being, do, does, did, done, have, has, had, will, would, can, could, shall, should, may, might, must
    verb irregular: be, am, is, are, was, were, been, being, do, does, did, done, thank, used, called, let, said
    question any: who, what, when, where, why, how, which, whose
  `;

  // Words left out of random sentences while "leave out scary words" is on.
  const SCARY = ['gun', 'kill', 'die', 'dead', 'death', 'war', 'blood', 'fight', 'attack', 'hell', 'murder', 'shoot', 'shot', 'victim', 'violence', 'weapon'];

  /*
   * Silly sentences: a slot whose tag is under "slots" may also use any word
   * that has a tag under "fill", so "The {adj:weather} {noun:sky}" can give
   * "The wooden cow".  Tags that matter for grammar are left out: {noun:good}
   * in "One {noun:good}, ..." must stay a time, and {verb:give} needs two objects.
   */
  const SILLY = {
    noun: {
      slots: 'person animal thing big place job family pal kid hero husband farmyard flier food furniture clothes vehicle toy readable building cab door tool machine tech team song body in on in_box hard high lake water flows way shore seed plant tie sky planetword event event_told play idea cause rulelike schooltask shape shape3 sci term math ask design pattern pet instrument money unit ride townword groundword attr attr_len season pairs',
      fill: 'person family pal animal thing food vehicle furniture place plant sky body door tech shape idea',
    },
    mass: {
      slots: 'food drink liquid grows cold_stuff ground_cover mat sci study need weather weather_word hair fun',
      fill: 'food drink liquid grows cold_stuff ground_cover mat weather study hair air homework fun',
    },
    name: { slots: 'city country holiday nation parent_name tongue', fill: 'city country holiday nation parent_name tongue' },
    adj: {
      slots: 'topicadj animal animal_color became body brightadj broken clothesadj color day daydark deep event fast feel feel_good flat food funny_story good growscolor hair high hot idea length loud machineadj mood okay openadj person place similar size tall texture thick thing true volume weather wide wild',
      fill: 'color size length thing person animal food weather texture volume body tall wide thick deep wild broken loud sharp flat round square brightadj daydark fast machineadj magic',
    },
    // verbs that need no object: The hill laughs.
    verb: { slots: 'act animal with thing_do rise', fill: 'act animal' },
    // verbs that need one: The hill eats a shoe.
    verb_object: {
      slots: 'see see_draw see_plain hold person idea food drink open plant readit underline use build make learn cross enter',
      fill: 'see see_draw see_plain hold person food drink plant readit paintit wear clothes make',
    },
  };
  // These stay in the slots made for them, even in silly sentences.
  const NEVER_SILLY = [...SCARY, 'god', 'hard', 'drug', 'wine', 'prison', 'crime', 'threaten', 'destroy'];
  // These are fun with a sun or a spoon but not with a person ("sold", "hit",
  // or a skin color), so silly sentences do not put them together.
  const NOT_WITH_PEOPLE = {
    people: 'person kid family spouse pal job parent_name team army kin',
    words: 'black brown white yellow red attack crime drug gun murder prison shot victim violence war weapon wine',
    verbs: 'attack beat break burn buy collect cook cut destroy die divide drop enjoy enter examine fight grab hang hire hit hurt judge kill marry murder order own push remove replace ride sell shake share shoot smell target threaten throw tie touch trade treat use want',
    before: 'in inside into on upon under against', // "in the box", but not "in the boy"
  };

  // Little joining words that may be borrowed when the chosen lists have too
  // few of their own to build sentences with.
  const HELPER_WORDS = ['the', 'a', 'an', 'is', 'are', 'was', 'I', 'he', 'she', 'we', 'they', 'you', 'it', 'my', 'to', 'in', 'on', 'and', 'can', 'see', 'this', 'has', 'have', 'like', 'of', 'at', 'with', 'for'];

  // Words with two pronunciations: the spelling that makes the voice say the
  // one the sentences use.  "read" is never past tense and "close" is never
  // "near", so one sound is always right.
  const SAY_AS = { read: 'reed', close: 'cloze' };

  // Vowel letter but consonant sound, and the reverse (for a / an).
  const TAKES_A = /^(one|once|use|used|uses|using|unit|units|usual|usually|europe|european)$/i;
  const TAKES_AN = /^(hour|hours)$/i;

  Object.assign(SWT, { RAW: { NOUNS, MASS_NOUNS, NAMES, VERBS, ADJECTIVES, OTHER, VERB_SPECIALS }, SCARY, SILLY, NEVER_SILLY, NOT_WITH_PEOPLE, SAY_AS, HELPER_WORDS, TAKES_A, TAKES_AN });
})(typeof window !== 'undefined' ? window : globalThis);
