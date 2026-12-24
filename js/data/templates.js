/*
 * Sentence templates, one per line.  Edit, add or delete lines freely.
 *
 * Plain words are used as written.  {slots} are filled at random from the
 * chosen common words.  "article noun verb" is written:
 *
 *     {det} {noun:animal} {verbs:animal}.        ->  The dog runs.
 *
 * SLOTS   {noun} one: dog          {nouns} many: dogs       {mass} water, bread
 *         {name} America           {adj} red, happy         {adv} slowly, today
 *         {verb} run               {verbs} runs             {verbed} ran, jumped
 *         {verbing} running        {verben} (has) eaten     {modal} can, will
 *         {det} the/a/my + one     {dets} these/two + many  {detm} some + mass
 *         {detp} {detsp} the same, for people               {poss} my, your, his
 *         {pron} I you we they     {pronbe} you we they     {prons} he she
 *         {pronany} any of those   {obj} me him them        {num} two ... ten
 *         {prep} in, on, near
 *
 * The part after ":" is a meaning tag from lexicon.js (animal, food, place ...)
 * and keeps sentences sensible; use | for "either": {noun:toy|animal}.
 *
 * Every line needs at least one slot; the tests reject fixed sentences.
 *
 * "read" and "close" have two sounds each, so only one is used (see SAY_AS in
 * lexicon.js): write "will read", never past "read", and "close the door",
 * never "close to".
 *
 * "a" and "an" are chosen automatically.  A template is only used when every
 * plain word in it, and at least one word for every slot, is in the chosen
 * lists.  Run "node tests/run.js" after editing to check your changes.
 */
(function (root) {
  root.SWT = root.SWT || {};
  root.SWT.TEMPLATE_TEXT = `
    # First sentences (short, few words needed)
    {pronany} {modal} see {obj}.
    {pronany} {modal} make it {adj:length}.
    What {modal} {pronany} do?
    What {modal} {pronany} see?
    What {modal} {pronany} make?
    When {modal} {pronany} see {obj}?
    What do {pron} see in {detm} {mass:drink}?
    {pronany} said {pronany} {modal} see {obj}.
    {pronany} said no to {obj}.
    {pronany} said it was {adj:length}.
    It was {poss} {adj:ord} time.
    {prons} was in {detm} {mass:drink}.
    {pronbe} were not in {detm} {mass:drink}.
    There was {mass:drink} on {obj}.
    Is {prons} as {adj:length} as {obj}?
    {prons} has more {mass:drink} than {obj}.
    {pron} like {detm} {mass:drink}.
    Go {adv:dir} and {verb:act}.
    Come {adv:dir} and {verb:act}.
    Look {adv:dir} and {verb:act}.
    Look at {obj:others} {verb:act}!
    Can you see {obj} {verb:act}?
    Can {pron} help {obj}?
    Help {obj:others} {verb:act}.
    {pron} can {verb:person} {obj}.
    {pron} can go {adv:dir}.
    {pron} go {adv:dir}.
    Is the {adj:size} one for {obj}?
    The {adj:size} one is for {obj}.
    The {adj:size} one is not for {obj}.
    Please {verb:person} {obj:others}.
    Please look at {obj:others} {verb:act}.
    Please go {adv:dir} and {verb:act}.
    Do you see {obj} {verb:act}?
    Will you {verb:person} {obj}?
    Will you {verb:with} with {obj}?
    Come with {obj:others} and {verb:act}.
    Come to {obj:others} and {verb:act}.
    Let {obj:others} {verb:act}.
    Let {obj:others} go {adv:dir}.
    One, two, three, {verb:act}!
    The {adj:nat} government made a new {noun:rulelike}.
    Form a {adj:size|color} {noun:shape3}.
    Every sentence needs a {noun:term}.
    Sign your name on the {noun:readable}.
    Yes, {pronany} {modal}.
    Oh, {verb:act}!
    Do not go {adv:dir} and {verb:act}.
    What did {pronany} {verb:see}?
    When did {pronany} {verb:act}?
    {pronany} {modal} look for {obj}.
    {pronany} ran {adv:dir}.
    I can {verb:act}.
    We can {verb:act}.
    You can {verb:act}.
    I see {obj} {verb:act}.
    We see {obj} {verb:act}.
    You see {obj} {verb:act}.
    I can see {obj} {verb:act}.
    We can see {obj} {verb:act}.
    We can {verb:act} and {verb:act}.
    They can {verb:act} and {verb:act}.
    You can {verb:act} and {verb:act}.
    Can you {verb:act}?
    Can we {verb:act}?
    Can I {verb:act}?
    Can they {verb:act}?
    Can he {verb:act}?
    {pronany} {modal} {verb:act}.
    {pronany} {modal:no} {verb:act}.
    Come and {verb:act}.
    Come and see {obj:others} {verb:act}.
    Go {adv:goto} and {verb:act}.
    See me {verb:act}!
    See it {verb:act}!
    See him {verb:act}!
    See her {verb:act}!
    Is it {adj:size} and {adj:color}?
    Is it {adj:size|color}?
    Is the {noun:vehicle|animal} {adj:fast}?
    Is it my {noun:thing}?
    Is it {det} {noun:animal}?
    It is {adj:size|color}.
    It is not {adj:size} or {adj:color}.
    It is not {adj:size|color}.
    It is {adj:size} and {adj:color}.
    It is {num} {nouns:unit} long.
    It is {num} {nouns:clock} long.
    I am {adj:feel}.
    I am not {adj:feel}.
    I am {num} {nouns:span} old.
    I am {adj:size|feel}.
    {poss} {noun:family} is {adj:tall}.
    {pronbe} are so {adj:mood}.
    {pronbe} are {adj:feel}.
    {pronbe} are not {adj:feel}.
    {pronbe} are here to {verb:act}.
    {prons} is {adj:feel}.
    {prons} is not {adj:feel}.
    {prons} is here to {verb:act}.
    {prons} is {num}.
    I go {adv:where} to {verb:act}.
    {prons} said no, and {pronany} {verbed:act}.
    {prons} said yes, so {pronany} can {verb:act}.
    {prons} said it to {obj}.
    {prons} said to stop and {verb:act}.
    {pronany} said, "Come here and {verb:act}!"
    {pronany} said, "Look at me {verb:act}!"
    {pronany} said, "Go away and {verb:act}!"
    {pronany} said, "Help me {verb:act}!"
    {pronany} said, "I can {verb:act}!"
    {pronany} said, "I see {det} {noun:animal}!"
    {pronany} said, "Look {adv:dir}!"
    {pronany} said, "I am {adj:feel}."
    {pronany} said, "It is {adj:color}."
    {pronany} ran away to {verb:act}.
    {pronany} ran down the {noun:high|way}.
    {pronany} ran in to see {obj}.
    {pronany} ran out of the {noun:place}.
    {pronany} ran up to {obj}.
    Two {verb:animal} and {num} {verb:act}.
    Three {verb:animal} and {num} {verb:act}.
    Four {verb:animal} and {num} {verb:act}.
    {num} can {verb:act}.
    Oh, look at {obj:others} {verb:act}!
    Oh, it is {adj:size|color}!
    Please {verb:act}.
    Please {verb:with} with me.
    Thank you for the {noun:thing}, {noun:family}.
    Goodbye, {noun:family|job}.
    Thank you for the {noun:thing}.
    Thank you for the {adj:food|color} {noun:food}.
    Thank you for my {adj:size|color} {noun:toy}.
    Good {noun:good}, {noun:family}!
    Goodbye, my {adj:size|person} {nouns:pal|animal}.
    Goodbye, my {adj:size|person} {noun:pal|pet}.
    Goodbye, little {noun:animal}.
    Goodbye, big {noun:animal}.
    Let me {verb:act}.
    Let me see you {verb:act}.
    Let us {verb:act}.
    Let us {verb:act} {adv:when}.
    Let's {verb:act}.
    Let's {verb:act} {adv:when}.
    Let's go {adv:goto} and {verb:act}.
    Let's {verb:act} together.
    Let's go to the {noun:place}.
    Do you see {det} {noun:animal}?
    Do you see {dets} {nouns:animal}?
    Did you {verb:act}?
    Did he {verb:act}?
    Did she {verb:act}?
    Did they {verb:act}?
    Did {pronany} {verb:act} {adv:then}?
    Do {pron} {verb:act}?
    Does {prons} {verb:act}?
    Will {pronany} {verb:act}?
    Will you {verb:with} with me?
    Do not {verb:act}.
    Do not {verb:act} here.
    Don't {verb:act}.
    Don't {verb:act} here.
    Stop and {verb:act}.
    Who can {verb:act}?
    Who will {verb:act}?
    Who has my {noun:thing}?
    Who wants to {verb:act}?
    What is in the {noun:in}?
    What color is the {noun:thing}?
    Where is my {noun:thing}?
    Where are {poss} {nouns:clothes}?
    Where did {pronany} go to {verb:act}?
    Where can we {verb:act}?
    Where do {nouns:animal} {verb:animal}?
    When can we {verb:act}?
    When is {poss} {noun:party_day|event}?
    When will the {noun:event} begin?
    When does {poss} {noun:vehicle} leave?
    Why did you {verb:act}?
    Why is it so {adj:size|color}?
    Why are you {adj:feel}?
    Why can't we {verb:act}?
    Why did the {noun:animal} run away?
    How many {nouns:animal} do you see?
    How far is the {noun:place}?
    How long is the {noun:thing}?
    How many {nouns:toy|animal} are there?

    # Someone does something
    {prons} {verbs:act}.
    {pron} {verb:act}.
    {pronany} {verbed:act}.
    {pronany} {verbed:act} and {verbed:act}.
    {pron} {verb:act} and {verb:act}.
    {prons} {verbs:act} and {verbs:act}.
    {detp} {noun:person} {modal} {verb:act}.
    The {adj:person} {noun:person} {modal:no} {verb:act}.
    {prons} is {verbing:act}.
    {pronbe} are {verbing:act}.
    I am {verbing:act}.
    I am {verbing:act} {adv:now}.
    I was {verbing:act}.
    {prons} was {verbing:act}.
    {poss} {nouns:pal} were {verbing:act}.
    {prons} is not {verbing:act}.
    {detsp} {nouns:person} are not {verbing:act}.
    {prons} {verbs:act} {adv:how}.
    {pron} {verb:act} {adv:how}.
    {pronany} {verbed:act} {adv:how}.
    {prons} {verbs:act} {adv:where}.
    {pronany} {verbed:act} {adv:where}.
    The {noun:job} {verbed:act} {adv:then}.
    {pronany} {modal} {verb:act} {adv:when}.
    {prons} {adv:often} {verbs:act}.
    {pron} {adv:often} {verb:act}.
    {prons} {adv:often} {verbs:act} in the {noun:part_day}.
    The {adj:person} {nouns:person} {adv:often} {verb:act} in the {noun:season}.
    {pronany} {verbed:act} for {num} {nouns:clock}.
    {poss} {nouns:pal} {verbed:act} all day.
    {poss} {noun:pal} {verbed:act} all day.
    {prons} does not {verb:act}.
    {pron} do not {verb:act}.
    {pronany} did not {verb:act}.
    The {noun:job} doesn't {verb:act}.
    {poss} {nouns:pal} don't {verb:act}.
    {poss} {nouns:pal} didn't {verb:act}.
    {poss} {noun:pal} didn't {verb:act}.
    {detp} {noun:person} has {verben:act}.
    {detsp} {nouns:person} have {verben:act}.
    {poss} {nouns:pal} have never {verben:act} {adv:where}.
    {detsp} {nouns:person} have been {verbing:act}.
    The {adj:person} {noun:person} has been {verbing:act}.
    {pronany} {verbed:with} with {obj}.
    {pronany} {verbed:with} with {poss} {noun:family}.
    {prons} {verbs:with} with {poss} {nouns:pal}.
    {prons} {verbs:with} with {poss} {noun:pal}.
    {poss} {nouns:pal} {verb:with} with the {nouns:kid}.
    The {noun:job} {modal} {verb:with} with the {noun:animal}.
    {pronany} {verbed:to} to {obj}.
    {poss} {noun:family} {verbs:to} to the {noun:person}.
    {detsp} {nouns:person} {verb:to} to the {nouns:animal}.
    {poss} {noun:family} {verbed:to} to the {adj:person} {noun:person}.

    # Going places
    {pronany} {verbed:move} to the {noun:place}.
    {prons} {verbs:move} to the {noun:place}.
    {pron} {verb:move} to the {noun:place}.
    {pronany} {modal} {verb:move} to the {noun:place}.
    {pronany} {verbed:move} to the {adj:place} {noun:place}.
    The {adj:person} {nouns:person} {verb:move} to the {noun:place} every {noun:dayword}.
    {prons} is {verbing:move} to the {noun:place}.
    {pronbe} are {verbing:move} to the {adj:place} {noun:place}.
    {pronany} went {adv:goto}.
    {poss} {nouns:pal} {verbed:move} to {name:country}.
    {pronany} went to the {noun:event}.
    {pronany} went to the {noun:place} with {obj}.
    {pronany} went to the {noun:place} to {verb:act}.
    {pronany} came to the {noun:event}.
    {poss} {noun:family} came to {poss} {noun:building}.
    The {adj:person} {noun:person} came from {name:country}.
    {poss} {nouns:pal} came home {adv:then}.
    {poss} {noun:pal} came home {adv:then}.
    {pronany} {verbed:move} {prep:to} the {noun:big}.
    {detsp} {nouns:person} {verbed:move} across the {noun:way}.
    The {noun:job} {verbed:move} through the {noun:in}.
    {pronany} {verbed:move} along the {noun:shore}.
    {poss} {noun:family} {verbed:enter} the {noun:building}.
    The {adj:person} {noun:person} {verbed:cross} the {noun:way}.
    {prons} lives in the {adj:size|color} {noun:building}.
    The {adj:person} {nouns:person} live in a {adj:size} {noun:townword}.
    {pron} live near the {noun:place}.
    The {adj:person} {noun:person} lives in {name:country}.
    {poss} {nouns:pal} sailed across the {noun:water}.
    {poss} {noun:pal} sailed across the {noun:water}.
    {prons} {verbs:drive} a {noun:ride}.
    {adv:sentence}, {pronany} arrived at the {noun:place}.
    {detp} {noun:person} arrived before the {noun:event}.
    The {noun:place} is {prep:near} the {noun:place}.
    This is the way to the {noun:place}.
    There is a {noun:place} {prep:near} the {noun:place}.
    Turn left at the {noun:big}.
    {pronany} will travel {noun:dir}.
    {pronany} will travel to the {adj:region} coast.

    # Seeing and finding
    {pronany} {verbed:see} {det} {noun:animal}.
    {pronany} {verbed:see} {det} {adj:animal} {noun:animal}.
    {pronany} {verbed:see} {dets} {nouns:animal}.
    {prons} {verbs:see} the {adj:animal_color} {noun:animal}.
    {pron} {verb:see} the {adj:size} {noun:animal}.
    {pronany} saw {obj}.
    {pronany} saw {obj} {verb:act}.
    {pronany} saw {det} {noun:animal} {verb:animal}.
    {pronany} saw {det} {noun:animal} {prep:near} the {noun:big}.
    {pronany} saw {num} {nouns:animal} {prep:in} the {noun:in}.
    {poss} {nouns:pal} saw the {noun:sky}.
    {poss} {noun:pal} saw the {noun:sky}.
    {detp} {noun:person} looked at the {noun:sky}.
    {pronany} looked at the {adj:color} {noun:thing}.
    {pronany} looked for {poss} {noun:thing}.
    {pronany} looked {prep:over} the {noun:furniture}.
    The {noun:job} is looking at the {noun:animal}.
    The {adj:person} {nouns:person} are looking for the {noun:thing}.
    {pron} can see the {noun:place} from here.
    I can see {det} {noun:animal}.
    I can see {dets} {nouns:animal}.
    I see {det} {noun:animal}.
    Can you find {det} {noun:thing}?
    Look at the {noun:animal}!
    Look at the {adj:size} {noun:animal}!
    Look at {dets} {nouns:plant}.
    {pronany} found {det} {noun:thing}.
    {pronany} found {det} {noun:thing} {prep:over} the {noun:furniture}.
    {pronany} found {num} {nouns:thing} {prep:in} the {noun:in}.
    The {adj:person} {noun:person} will find the {noun:animal}.
    {pronany} {verbed:person} {detp} {noun:person}.
    {pronany} {verbed:person} {obj}.
    {detp} {noun:person} {verbs:person} {obj}.
    The {adj:person} {nouns:person} {verb:person} the {adj:person} {noun:person}.
    {poss} {nouns:pal} helped the {noun:person}.
    {poss} {noun:pal} helped the {noun:person}.
    {pronany} will help {poss} {noun:family}.
    {detsp} {nouns:person} helped {poss} {noun:family} {verb:act}.
    The {noun:job} heard {det} {noun:animal}.
    {pronany} heard {det} {adj:loud} sound.

    # Having, holding, moving things
    {prons} has {det} {noun:thing}.
    {pron} have {det} {noun:thing}.
    {pronany} had {det} {noun:thing}.
    {prons} has {det} {adj:color} {noun:thing}.
    {pron} have {num} {nouns:animal}.
    The {noun:job} has {num} {adj:color} {nouns:thing}.
    {prons} has a {adj:size} {noun:animal}.
    The {adj:person} {nouns:person} have a {noun:pet}.
    The {adj:person} {noun:person} had {num} {adj:size} {nouns:thing}.
    {pronany} {verbed:hold} {det} {noun:thing}.
    {pronany} {verbed:hold} {det} {adj:thing} {noun:thing}.
    {pronany} {verbed:hold} {det} {adj:color} {noun:thing}.
    {pronany} {verbed:hold} {dets} {nouns:thing}.
    {prons} {verbs:hold} {det} {noun:thing}.
    {pron} {verb:hold} {dets} {nouns:thing}.
    {poss} {noun:family} {verbs:hold} the {adj:size} {noun:thing}.
    {pronany} {modal} {verb:hold} {det} {noun:thing}.
    {detsp} {nouns:person} did not {verb:hold} the {noun:thing}.
    The {noun:job} is {verbing:hold} the {noun:thing}.
    The {noun:job} {verbed:hold} {poss} own {noun:thing}.
    {pronany} {verbed:hold} the other {noun:thing}.
    {poss} {noun:family} {verbed:hold} another {noun:thing}.
    {pronany} {verbed:give} {obj} {det} {noun:thing}.
    {pronany} gave {det} {noun:thing} to {obj}.
    {pronany} gave {poss} {noun:family} {det} {noun:thing}.
    {pronany} will give {obj} the {adj:color} {noun:thing}.
    Give me the {noun:thing}.
    Please {verb:give} me the {noun:thing}.
    Please {verb:hold} the {noun:thing}.
    {pronany} put {det} {noun:thing} {prep:on} the {noun:on}.
    {pronany} put {det} {noun:thing} {prep:in} the {noun:in}.
    {pronany} put {dets} {nouns:thing} {prep:over} the {noun:furniture}.
    {poss} {noun:family} {verbed:hold} the {noun:thing} from the {noun:on}.
    Put {det} {noun:thing} {prep:on} the {noun:on}.
    {pronany} {verbed:use} {det} {noun:tool}.
    {poss} {nouns:pal} used the {noun:thing} to {verb:act}.
    {poss} {noun:pal} used the {noun:thing} to {verb:act}.
    {pronany} {verbed:make} {det} {noun:toy}.
    {pronany} {verbed:make} {det} {noun:thing} for {obj}.
    {pronany} made a {noun:thing} out of {mass:mat}.
    {pronany} {verbed:build} {det} {adj:size} {noun:building}.
    {detsp} {nouns:person} built a {noun:building} of {mass:mat}.
    {pronany} {verbed:see_draw} {det} {noun:animal}.
    {pronany} {verbed:see_draw} a {adj:color} {noun:thing}.
    {pronany} painted the {noun:big} {adj:color}.
    {pronany} {verbed:open} the {noun:door}.
    {poss} {noun:family} opened the {adj:thing} {noun:in}.
    {poss} {nouns:pal} dropped {poss} {noun:thing}.
    {poss} {noun:pal} dropped {poss} {noun:thing}.
    {detp} {noun:person} cut the {noun:thing} in half.
    {detsp} {nouns:person} tied the {noun:tie} to the {noun:big}.
    {pronany} put on {poss} {noun:clothes}.
    {detp} {noun:person} wears {adj:color} {nouns:clothes}.
    {poss} {nouns:pal} wear {adj:clothesadj} {nouns:clothes}.
    {detsp} {nouns:person} washed {poss} {nouns:clothes}.
    {pronany} washed {poss} {nouns:pairs}.
    {pronany} played with {det} {noun:toy}.
    {detsp} {nouns:person} played a {adj:event} {noun:play}.
    {pronany} caught the {noun:thing}.
    {pronany} lost {poss} {noun:thing}.
    Do not touch the {noun:thing}.
    {pronany} will {verb:hold} it {adv:when}.

    # Wanting and liking
    {prons} {verbs:want_to} to {verb:act}.
    {pron} {verb:want_to} to {verb:act}.
    {pronany} {verbed:want_to} to {verb:act}.
    {pron} {verb:want_to} to {verb:with} with {obj}.
    {pron} want to go to the {noun:place}.
    {prons} wants to be a {noun:job}.
    I want to be a {adj:person} {noun:job}.
    {prons} wants {det} {noun:thing}.
    {pron} want {det} {adj:color} {noun:thing}.
    The {adj:person} {nouns:person} need {det} {noun:thing}.
    {poss} {noun:family} needs {dets} {nouns:thing}.
    {pron} need {mass:need}.
    The {noun:job} needs more {mass:need}.
    {detp} {noun:person} {verbs:see_plain} {dets} {nouns:animal}.
    {pron} like {nouns:animal}.
    The {adj:person} {nouns:person} like {adj:size} {nouns:animal}.
    {pron} like to {verb:act}.
    {prons} likes to {verb:act}.
    {pron} like to {verb:act} in the {mass:weather}.
    I like {poss} {noun:job}.
    I love my {noun:family|pal|pet}.
    I do not like {mass:food|drink}.
    {pron} like the same {noun:event}.
    Would you like {mass:food|drink}?
    Do you like {mass:food|drink}?
    Do you want to {verb:act}?
    Which {noun:thing} do you {verb:see_plain}?
    Which {noun:thing} is {pronany:owner}?

    # Food and drink
    {pronany} {verbed:food} {detm} {mass:food}.
    {pronany} {verbed:food} {det} {noun:food}.
    {pron} {verb:food} {mass:food}.
    {prons} {verbs:food} {mass:food}.
    The {noun:job} {verbs:food} {det} {adj:food} {noun:food}.
    {pronany} {modal} {verb:food} the {mass:food}.
    {pronany} ate {num} {nouns:food}.
    {pronany} ate the {adj:food} {mass:food}.
    {poss} {noun:family} ate {mass:food} and {mass:food}.
    {pron} eat {mass:food} in the {noun:part_day}.
    The {adj:person} {nouns:person} drink {mass:drink}.
    {detp} {noun:person} {verbs:drink} {adj:hot} {mass:drink}.
    The {adj:person} {noun:person} {verbed:drink} a glass of {mass:drink}.
    {poss} {nouns:pal} ate all of the {mass:food}.
    {poss} {noun:pal} ate all of the {mass:food}.
    The {noun:food} is {adj:food}.
    The {mass:food} is {adj:food}.
    The {mass:food|drink} is {adj:hot}.
    The {mass:food} smells {adj:food}.
    The {noun:animal} ate the {mass:food}.
    {nouns:animal} eat {mass:grows}.
    Eat {poss} {mass:food}.
    Is there any {mass:food|drink}?
    There is no more {mass:food|drink}.
    Have some {mass:food|drink}.

    # Animals
    {det} {noun:animal} {verbs:animal}.
    {det} {noun:animal} {verbed:animal}.
    {dets} {nouns:animal} {verb:animal}.
    {dets} {nouns:animal} {verbed:animal}.
    The {adj:animal} {noun:animal} {verbs:animal}.
    The {adj:animal_color} {noun:animal} {verbs:animal}.
    The {adj:size} {adj:animal_color} {noun:animal} {verbs:animal}.
    {det} {noun:animal} is {adj:animal}.
    {dets} {nouns:animal} are {adj:animal}.
    {poss} {noun:pet} can {verb:animal}.
    The {noun:animal} {verbed:animal} {prep:in} the {noun:in}.
    The {noun:animal} ran {prep:to} the {noun:place}.
    The {noun:animal} jumped over the {noun:thing}.
    The {noun:animal} jumped off the {noun:on}.
    The {noun:animal} and the {noun:animal} {verb:animal}.
    A {noun:animal} is an animal.
    {nouns:animal} are {nouns:animalword}.
    {nouns:animal} can {verb:animal}, and {nouns:animal} can {verb:animal}.
    Some {nouns:animal} can {verb:animal}.
    {num} {adj:size} {nouns:animal} {verbed:animal} {adv:where}.
    {num} {nouns:animal} {verb:animal}.
    The {noun:flier} flies {adv:how}.
    {dets} {nouns:flier} fly {adv:goto}.
    The {adj:animal} {noun:flier} spread its wings.
    The {adj:animal} fish swim {adv:how}.
    The {adj:size|animal_color} {noun:farmyard} lives on the farm.
    The cattle {verbed:animal} in the {noun:place}.
    The {noun:animal} lay down.
    The {noun:animal} will lie down.
    The {adj:wild} {noun:animal} walked away.
    {somebody} saw the {noun:animal}.

    # What things are like
    The {noun:thing} is {adj:color}.
    The {noun:thing} is {adj:broken}.
    {dets} {nouns:thing} are {adj:color}.
    {dets} {nouns:thing} are almost {adj:color}.
    {poss} {noun:thing} is {adj:color}.
    The {adj:color} {noun:thing} is {adj:size}.
    The {adj:size} {noun:thing} is {adj:color}.
    This is {poss} {noun:thing}.
    That is {poss} {noun:thing}.
    That {noun:readable} is {adj:true}.
    That is enough {mass:food|drink}.
    These are {poss} {nouns:thing}.
    Those {nouns:thing} are {adj:color}.
    There is a {noun:thing} {prep:on} the {noun:on}.
    There is nothing in the {noun:in}.
    There are {num} {nouns:thing} {prep:in} the {noun:in}.
    There was a {noun:animal} {prep:over} the {noun:furniture}.
    There were {num} {nouns:thing} {prep:on} the {noun:on}.
    Here is {poss} {noun:thing}.
    Here are {num} {nouns:thing}.
    Here comes the {adj:color} {noun:vehicle}!
    The {noun:thing} is as {adj:size} as {det} {noun:animal}.
    The {noun:thing} is better than a {noun:thing}.
    The {noun:vehicle} is {adj:color}.
    The {adj:color} {noun:vehicle} {verbed:thing_do}.
    The {noun:hard} is {adj:texture}.
    The {noun:building} is {adj:size}.
    The {noun:place} is {adj:place}.
    The {noun:door} is {adj:openadj|size|color}.
    The {noun:furniture} is {adj:color}.
    {poss} {noun:thing} is {adj:color}, but {poss} {noun:thing} is {adj:color}.
    {poss} {noun:in} is {adj:full} of {nouns:thing}.
    The {noun:clothes} is too {adj:size} for {obj}.
    {adj:color} and {adj:color} are my {adj:best} colors.
    The {mass:mat} is {adj:thing}.

    # People
    {prons} is a {noun:job}.
    {poss} {noun:family} is {adj:person}.
    {poss} {nouns:pal} are {adj:person}.
    {poss} {noun:pal} is {adj:person}.
    {detp} {noun:person} is {adj:person}.
    The {noun:job} is {adj:person}.
    {detsp} {nouns:person} are {adj:person}.
    {pronany} {verbed:link} {adj:feel}.
    {pronany} {verbed:link} very {adj:mood}.
    {pronany} became {adj:became}.
    {pronany} became a {noun:job}.
    {pron} {verb:link} {adj:feel}.
    {prons} {verbs:link} {adj:feel}.
    The {adj:person} {noun:person} {verbs:link} {adj:feel} {adv:now}.
    {pronany} felt {adj:feel}.
    {prons} has {num} {nouns:kid}.
    {prons} has {adj:hair|color} hair.
    {pron} have {adj:hair} hair.
    {poss} {noun:body} is {adj:body}.
    {poss} {nouns:body} are {adj:body}.
    {poss} {mass:hair} is {adj:hair}.
    {poss} {mass:skin} is {adj:body}.
    {poss} body is {adj:body}.
    {poss} heart beat fast when {pronany} {verbed:act}.
    {poss} voice is {adj:volume}.
    {pronany} hurt {poss} {noun:body}.
    {pronany} hit {poss} {noun:body}.
    I have {num} {nouns:pairs}.
    {poss} {noun:family} and {poss} {noun:family} {verb:act} together.
    The {noun:husband} and his wife {verbed:act}.
    The {noun:team} is {adj:feel}.
    {poss} {noun:team} will {verb:win}.
    {poss} team beat the {adj:size|person} team.
    Everyone {verbs:act}.
    Someone {verbed:act}.
    No one {verbed:act}.
    Every {noun:kid} {verbs:act}.
    Each {noun:person} has a {noun:thing}.
    Both {nouns:kid} {verbed:act}.
    {poss} {noun:machine} started by itself.
    A good {noun:job} helps {nouns:person}.

    # Weather, sky and nature
    The {noun:sky|vehicle} is {adj:brightadj|color}.
    The {noun:sky|place} is far away.
    The {nouns:sky} are {adj:brightadj|color}.
    The {mass:weather} is {adj:color}.
    The {mass:weather} fell on the {noun:place}.
    The {mass:weather_word} is {adj:weather|day}.
    It is {adj:weather} {adv:now}.
    It was {adj:weather} all {noun:dayword}.
    It {verbed:rain} all {noun:dayword}.
    It {adv:often} {verbs:rain} in the {noun:season}.
    It may {verb:rain} {adv:when}.
    It is {verbing:rain} {adv:where}.
    The wind {adv:often} blows in the {noun:season}.
    The {noun:sky|flier|vehicle} {verbs:rise} in the east.
    The {noun:plant} is {adj:size}.
    {dets} {nouns:plant} grow {adv:how}.
    {nouns:plant|animal} need water.
    {pronany} {verbed:plant} {dets} {nouns:plant}.
    {pronany} planted {num} {nouns:seed}.
    {poss} {nouns:seed} will grow {adv:when}.
    The seed grew into a {adj:size} {noun:plant}.
    The branches of the tree are {adj:size|color}.
    {poss} {noun:water} is {adj:deep}.
    The {adj:color} {noun:water} is {adj:wide}.
    The {noun:flows} flows to the {noun:place}.
    The waves are {adj:size|color}.
    The water is {adj:hot|weather|color}.
    The water covered the {noun:groundword|place}.
    The {noun:high|big} is {adj:high}.
    {pronany} climbed the {adj:size} {noun:high}.
    {poss} {noun:family} walked up the {noun:high}.
    The {mass:ground_cover} is {adj:color}.
    The {mass:grows} is {adj:growscolor|size}.
    The {mass:grows} grows in the {noun:place}.
    The {mass:cold_stuff|drink|food} is cold.
    The {mass:cold_stuff} is {adj:thick|color}.
    The land is {adj:flat|size|place}.
    The {noun:planetword} moves around the {noun:sky|big}.

    # Time
    Today is {adj:daydark|weather|color}.
    It was a {adj:day} {noun:good}.
    It is time to {verb:act}.
    We {verb:act} every {noun:dayword}.
    We {verb:act} during the {noun:part_day}.
    The {adj:person} {noun:person} {verbed:act} last {noun:span}.
    I will {verb:act} next {noun:span}.
    The {noun:event} was {adj:event}.
    {poss} {noun:party_day} is {adv:now}.
    The {noun:season} is {adj:weather}.
    The {adj:weather} {noun:season} came early.
    In the {noun:season}, we {verb:act}.
    In the {noun:part_day}, we {verb:act}.
    One {noun:good}, {det} {noun:animal} {verbed:move} to the {noun:place}.
    One {noun:good}, the {noun:job} {verbed:act}.
    {adv:when}, we will {verb:act}.
    {adv:often}, we {verb:act}.
    {adv:sentence}, the {noun:animal} {verbed:animal}.
    {adv:maybe} we can {verb:act}.
    Once upon a time, there was a {adj:person} {noun:hero}.
    The {noun:moment|good} was {adj:day}.
    I have known {obj} for {num} {nouns:clock}.
    We have {num} more {nouns:clock}.
    {poss} {noun:clock} went by quickly.

    # School, reading and ideas
    {pronany} {verbed:readit} {det} {noun:readable}.
    {prons} {verbs:readit} {det} {noun:readable}.
    {pron} {verb:readit} {dets} {nouns:readable}.
    {pronany} {modal} {verb:readit} the {noun:readable}.
    {pronany} {modal} read {det} {adj:idea} {noun:readable}.
    {pronany} {modal} read {det} {noun:readable} about {nouns:animal}.
    {pronany} {modal} read a {noun:readable} to {obj}.
    {pronany} wrote a {noun:readable} to {poss} {noun:family}.
    {detsp} {nouns:person} wrote a {noun:readable} about {name:country}.
    {pronany} wrote {poss} name on the {noun:readable}.
    {pronany} told {obj} a {noun:event_told}.
    {detsp} {nouns:person} told {obj} about the {noun:event}.
    {pronany} told {obj} to {verb:act}.
    {pronany} asked {obj} to {verb:act}.
    {pronany} asked {det} {noun:ask}.
    The {adj:person} {noun:person} asked {adj:idea} questions.
    {poss} {nouns:pal} answered the {adj:idea} questions.
    The {adj:person} {noun:person} asked a {adj:idea} question.
    {poss} {noun:pal} answered the {adj:idea} question.
    {pronany} {verbed:idea} the {noun:idea}.
    {pron} {verb:idea} the {noun:idea}.
    {poss} {noun:family} {verbs:idea} the {adj:idea} {noun:idea}.
    The {noun:job} did not {verb:idea} the {noun:idea}.
    {pronany} had a {adj:idea} {noun:idea}.
    {pronany} {verbed:learn} {mass:study}.
    The {noun:job} {verbs:learn} {mass:study}.
    The {adj:person} {nouns:person} {verb:learn} {mass:study} at school.
    {pronany} learned about {nouns:sci}.
    {pronany} {verbed:about} about {poss} {noun:idea}.
    {pron} {verb:about} about {nouns:animal}.
    {pronany} talked about the {noun:idea}.
    The {noun:job} thought about the {adj:idea} {noun:idea}.
    {pronany} thought that the {noun:animal} was {adj:animal}.
    {poss} {noun:family} knew the {noun:idea}.
    I know how to {verb:act}.
    I think it will {verb:rain} {adv:when}.
    I hope you can {verb:act}.
    I wish I could {verb:act}.
    I wonder if the {noun:animal} will {verb:animal}.
    The {noun:idea} is {adj:idea}.
    {poss} {noun:idea} is {adj:idea}.
    {dets} {nouns:idea} are {adj:idea}.
    The {noun:readable} is {adj:idea}.
    The {adj:ord} {noun:readable} is {adj:idea}.
    The {noun:term} is {adj:idea}.
    Write the {noun:term} on the paper.
    {verb:readit} the {adj:ord} {noun:term}.
    Can you read this {noun:term}?
    Can you add the {nouns:term}?
    {verb:underline} the {noun:term}.
    Find the {noun:term} in the {noun:readable}.
    A {noun:term} is {adj:idea}.
    Does this word have a {noun:term}?
    The word has {num} {nouns:term}.
    Look for the {noun:pattern} in the {nouns:term}.
    Draw {det} {noun:shape}.
    A {adj:color} {noun:shape3} is a shape.
    The two {nouns:shape|animal} are {adj:similar}.
    The two {nouns:shape|thing} are equal.
    The two {nouns:shape|person} are opposite each other.
    The {noun:math} is {num}.
    The {noun:frac} is less than {num}.
    {num} {nouns:thing} are too many.
    The {noun:schooltask} was {adj:idea}.
    {pronany} finished the {noun:schooltask}.
    {poss} {nouns:pal} did well on the {noun:schooltask}.
    {poss} {noun:pal} did well on the {noun:schooltask}.
    {nouns:job} {verb:learn} {mass:study}.
    Scientists study {nouns:sci}.
    The {nouns:sci} are {adj:size}.
    {nouns:sci} are {adj:idea}.
    The {noun:sci} is {adj:idea}.
    {mass:sci} is {adj:idea}.
    The {mass:sci|weather} is in the air.
    Do you know the {noun:attr} of the {noun:thing}?
    What is the {noun:attr} of the {noun:thing}?
    My name is on the {noun:readable}.
    {poss} teacher will read us a {noun:readable}.
    {pron} listen to {poss} {noun:song}.
    {pron} like {adj:volume} music.
    The {noun:song|readable} is {adj:funny_story}.
    The music has a {adj:idea} rhythm.
    The {adj:person} {nouns:person} play {dets} {nouns:instrument}.

    # Parts, groups and amounts
    The {noun:part} of the {noun:thing} is {adj:color}.
    {pronany} touched the {noun:part} of the {noun:furniture}.
    {pronany} sat at the {noun:part} of the {noun:in}.
    {poss} {noun:family} cut {det} {noun:portion} of {mass:food}.
    {pronany} ate a {noun:portion} of the {mass:food}.
    A {noun:of} of {nouns:thing} is {prep:on} the {noun:on}.
    A {noun:of} of {nouns:animal} walked by.
    {pronany} saw a {noun:of} of {nouns:animal}.
    {poss} {noun:family} made a list of {nouns:thing}.
    {pron} have a lot of {nouns:thing}.
    {poss} {nouns:pal} have lots of {mass:fun|food|drink}.
    A pair of {nouns:clothes} is on the {noun:on}.
    What kind of {noun:animal} is it?
    There are many kinds of {nouns:animal}.
    This type of {noun:animal} {verbs:animal} {adv:how}.
    The {noun:thing} costs {num} {nouns:money}.
    {detsp} {nouns:person} have {num} {nouns:money}.
    The {noun:animal} is {num} {nouns:unit} long.
    The {noun:big} is {num} feet {adj:high}.
    {pronany} ran {num} miles.
    The {noun:place} is {num} {nouns:unit} from here.
    Half of the {nouns:thing} are {adj:color}.
    Some of the {nouns:thing} are {adj:color}.
    More than a million {nouns:person} came.
    Thousands of {nouns:animal} were there.
    {num} hundred {nouns:person} live in the {noun:place}.
    We counted {num} {nouns:thing} in all.
    One {noun:thing} is {adj:color}, and the other is {adj:color}.
    One of the {nouns:animal} is {adj:animal_color}.

    # Longer sentences
    {pron} {verb:act} when it {verbs:rain}.
    {poss} {nouns:pal} {verb:act} when it {verbs:rain}.
    {detsp} {nouns:person} {verb:act} when it {verbs:rain}.
    {detp} {noun:person} {verbs:act} when {prons} is {adj:feel}.
    {poss} {noun:family} {verbs:act} when {prons} is {adj:feel}.
    I {verbed:act} because I was {adj:feel}.
    We {verbed:act} because it was {adj:weather}.
    {pronany} {verbed:act} while the {noun:animal} {verbed:animal}.
    {poss} {noun:family} {verbed:act} while the {noun:animal} {verbed:animal}.
    {detsp} {nouns:person} {verbed:act} while the {noun:animal} {verbed:animal}.
    The {adj:person} {noun:person} {verbed:act} until it got {adj:daydark}.
    The {noun:job} {verbed:act} until it got {adj:daydark}.
    {pronany} {verbed:act}, and then {pronany} {verbed:act}.
    {poss} {nouns:pal} {verbed:act}, and then {pronany} {verbed:act}.
    {poss} {noun:pal} {verbed:act}, and then {pronany} {verbed:act}.
    {detp} {noun:person} {verbed:act}, and then {pronany} {verbed:act}.
    {pronany} {verbed:act}, but the {noun:animal} did not.
    {poss} {noun:family} {verbed:act}, but the {noun:animal} did not.
    {detsp} {nouns:person} {verbed:act}, but the {noun:animal} did not.
    {pronany} {verbed:move} to the {noun:place} and saw {det} {noun:animal}.
    The {adj:person} {noun:person} {verbed:move} to the {noun:place} and saw {det} {noun:animal}.
    The {noun:job} {verbed:move} to the {noun:place} and saw {det} {noun:animal}.
    {poss} {nouns:pal} {verbed:move} to the {noun:place} and saw {det} {noun:animal}.
    {poss} {noun:pal} {verbed:move} to the {noun:place} and saw {det} {noun:animal}.
    {pronany} {verbed:move} to the {noun:place}, but it was closed.
    {detp} {noun:person} {verbed:move} to the {noun:place}, but it was closed.
    {pronany} saw {det} {noun:animal} and {det} {noun:animal}.
    {poss} {noun:family} saw {det} {noun:animal} and {det} {noun:animal}.
    {detsp} {nouns:person} saw {det} {noun:animal} and {det} {noun:animal}.
    {pronany} {verbed:hold} {det} {noun:thing} and put it {prep:on} the {noun:on}.
    The {adj:person} {noun:person} {verbed:hold} {det} {noun:thing} and put it {prep:on} the {noun:on}.
    The {noun:job} {verbed:hold} {det} {noun:thing} and put it {prep:on} the {noun:on}.
    {pronany} gave the {noun:animal} some {mass:food} to eat.
    {poss} {nouns:pal} gave the {noun:animal} some {mass:food} to eat.
    {poss} {noun:pal} gave the {noun:animal} some {mass:food} to eat.
    {detp} {noun:person} gave the {noun:animal} some {mass:food} to eat.
    {pronany} {verbed:haul} the {adj:size} {adj:color} {noun:thing} to the {noun:place}.
    {poss} {noun:family} {verbed:haul} the {adj:size} {adj:color} {noun:thing} to the {noun:place}.
    {detsp} {nouns:person} {verbed:haul} the {adj:size} {adj:color} {noun:thing} to the {noun:place}.
    {pronany} asked {poss} {noun:family} if {pronany} could {verb:act}.
    The {adj:person} {noun:person} asked {poss} {noun:family} if {pronany} could {verb:act}.
    The {noun:job} asked {poss} {noun:family} if {pronany} could {verb:act}.
    {poss} {nouns:pal} had {num} {nouns:animal}, and they all {verbed:animal}.
    {poss} {noun:pal} had {num} {nouns:animal}, and they all {verbed:animal}.
    {pronany} had {num} {nouns:animal}, and they all {verbed:animal}.
    If you {verb:act}, I will {verb:act}.
    If you {verb:act}, you will be {adj:feel}.
    If you {verb:act}, we can {verb:act}.
    If you {verb:act}, the {noun:animal} will run away.
    If it {verbs:rain}, we will {verb:act} {adv:where}.
    When the {noun:event} was over, we {verbed:act}.
    When the {noun:event} was over, everyone went home.
    When the {noun:event} was over, {detp} {noun:person} {verbed:act}.
    When I am {adj:feel}, I {verb:act}.
    After school, we {verb:act}.
    After school, I {verb:with} with {poss} {nouns:pal}.
    After school, I {verb:with} with {poss} {noun:pal}.
    After school, {poss} {noun:family} {verbed:move} to the {noun:place}.
    The {noun:animal} that {verbed:animal} is {adj:animal_color}.
    The {noun:person} who {verbed:act} is {poss} {noun:pal}.
    The {noun:thing} that {prons} {verbed:hold} was {adj:color}.
    I will {verb:act}, or I will {verb:act}.
    You must {verb:act} before you can {verb:act}.
    It is {adj:idea} to {verb:act} {adv:how}.
    It is not {adj:idea} to {verb:act} {adv:where}.
    The {noun:animal} was so {adj:size} that it could not {verb:animal}.
    The {adj:person} {noun:person} gave the {adj:animal} {noun:animal} some {mass:food}.
    {det} {adj:animal} {noun:animal} {verbed:animal} {prep:near} the {adj:place} {noun:place}.
    {poss} {noun:family} {verbed:hold} {det} {adj:color} {noun:thing} for {obj}.
    {num} {adj:animal_color} {nouns:animal} {verbed:animal} {prep:in} the {adj:size} {noun:in}.
    We {verb:act} in the {noun:part_day} and {verb:act} at night.
    You can {verb:act} here, but you can not {verb:act}.
    The {noun:kid} with the {adj:color} {noun:clothes} is {verbing:act}.
    The {adj:color} {noun:thing} is {prep:on} the {noun:on}, next to the {noun:thing}.
    The {noun:animal} looked {adj:feel}, so {pronany} gave it some {mass:food}.
    Although it was {adj:weather}, we {verbed:act} {adv:where}.

    # Words that fit few patterns
    Did {pronany} say {adj:color} or {adj:color}?
    What did the {noun:person} say?
    The {noun:thing} is {adj:color} and round.
    How much {mass:food} did {pronany} eat?
    How much is the {adj:color} {noun:thing}?
    I {verbed:act} by myself.
    I saw the {noun:animal} myself.
    {detp} {noun:husband} {verbed:act} by himself.
    You can {verb:act} by yourself.
    They {verbed:act} by themselves.
    What is that {adj:size|color} thing?
    This thing is {adj:size} and {adj:color}.
    This is a {adj:place} place to {verb:act}.
    I like {adj:size|color} things.
    The {adj:size} things are {adj:color}.
    The {adj:color} sign means {verb:act}.
    Can {pronany} spell {adj:color}?
    {pronany} will {verb:act} around the world.
    The world is {adj:size} and {adj:place}.
    Life is {adj:good} on the {noun:place}.
    The {noun:animal} had a {adj:good} life.
    The {noun:readable} is complete.
    {pronany} {verbed:hold} the complete {noun:readable}.
    {pronany} {verbed:hold} {num} {adj:color} products.
    {detp} {noun:person} {verbed:act} after the war.
    The {noun:husband} was killed in the {adj:size} war.
    A {noun:clock} is a {adj:size} unit of time.
    Can {pronany} figure out the {noun:idea}?
    {adj:size} {nouns:farmyard} produce {adj:good} {mass:food}.
    {num} {nouns:clock} ago, {pronany} {verbed:act}.
    A century ago, {detp} {noun:person} {verbed:act} here.
    What is that {adj:size} {adj:color} object?
    {pronany} changed {poss} mind about the {noun:animal}.
    The {adj:color} sky is {adj:daydark}.
    The {noun:flier} is in the {adj:color} sky.
    {pronany} raised {poss} {noun:body}.
    {pronany} raised {num} {nouns:animal}.
    Lead the {noun:animal} to the {noun:place}.
    {pronany} can lead the {noun:team}.
    Read the {adj:ord} section of the {noun:readable}.
    The scale is {adj:color} and {adj:size}.
    {adj:color} is a natural color for a {noun:animal}.
    Can {pronany} count the {adj:color} {nouns:animal}?
    The {adj:size} {nouns:animal} fight.
    Do not fight with the {noun:animal}.
    Can {pronany} catch the {adj:color} ball?
    {pronany} {modal} catch the {noun:animal}.
    Who else {verbed:act}?
    What else did {pronany} {verb:see}?
    The {adj:size} {noun:building} is burning.
    The {noun:animal} is in {adj:size} trouble.
    The {noun:planetword} will rise {adv:when}.
    Put a {adj:color} period after the {noun:term}.
    The number of {nouns:animal} will increase {adv:when}.
    {poss} supply of {mass:food} is {adj:size}.
    The {adj:color} signs indicate {adj:size} {nouns:animal}.
    {poss} {noun:idea} makes {adj:good} sense.
    The {adj:color} pole is {adj:size}.
    The {noun:animal} sat on the {adj:size} pole.
    {poss} {noun:furniture} is in a {adj:good} position.
    {num} {adj:color} {nouns:animal} are a {adj:good} sight.
    Use {num} {adj:color} terms in the {noun:readable}.
    The {noun:water} level rose {adv:how}.
    The {adj:size} {noun:plant} is dead.
    {pronany} will read about the death of the {noun:animal}.
    Step forward and {verb:act}.
    {poss} {noun:animal} {verbed:animal} forward.
    It is a {adj:good} deal for the {noun:person}.
    The mail is under the {adj:color} {noun:thing}.
    {poss} {noun:family} {verbed:hold} the mail.
    What does the {noun:term} mean?
    The {adj:size} {noun:animal} is not mean.
    Just {verb:act}.
    Tell {obj:others} the {adj:idea} {noun:event_told}.
    Tell {obj:others} to {verb:act}.
    Tell {obj:others} about the {noun:animal}.
    Use the {noun:tool} {adv:how}.
    {pronbe} are done with {poss} {noun:schooltask}.
    {poss} {noun:family} loves {name:country|tongue|parent_name}.
    The fire is {adj:hot|size|color}.
    The {adj:animal} {noun:flier} made a nest in the tree.
    {poss} {noun:machine} needs oil.
    {pron} also {verb:act}.
    {prons} also {verbs:act}.
    Even the {noun:animal} {verbed:animal}.
    It is such a {adj:day|color} day!
    Are you still {verbing:act}?
    I am still {adj:feel}.
    The {noun:thing} is between the {noun:thing} and the {noun:thing}.
    Stay near the {noun:big}.
    Close the {adj:size|color} {noun:door}.
    The {adj:person} {noun:person} ran a mile.
    The state is {adj:size|place}.
    I can't {verb:with} without {obj}.
    Do not {verb:act} without {obj:others}.
    It is too late to {verb:act}.
    I miss {poss} {noun:pal|family}.
    I miss {poss} {noun:family}.
    {adj:nat} food is {adj:good}.
    The {adj:person} {nouns:person} like {adj:nat} music.
    {poss} {nouns:pal} like {adj:nat} food.
    The {adj:nat} king {verbed:act}.
    Is this real {mass:mat|food}?
    The mountains are {adj:size|color}.
    You are being {adj:person}.
    It's {adj:weather} {adv:now}.
    It's my {noun:thing}.
    It's time to {verb:act}.
    It's {adj:size|color}.
    This area is {adj:place}.
    {pron} have been here since last {noun:span}.
    Have you ever seen a {noun:animal}?
    Did you ever {verb:act}?
    The {noun:animal} became {adj:animal}.
    However, the {noun:animal} did not {verb:animal}.
    {poss} {noun:furniture} is too low.
    What happened to the {noun:thing}?
    Something {adj:size|idea} happened {adv:then}.
    {detsp} {nouns:person} ate the whole {noun:food}.
    The {adj:person} {noun:person} ate the whole {noun:food}.
    Measure the {noun:attr_len} of the {noun:thing}.
    {pronany} {verbed:act} early in the {noun:part_day}.
    The {noun:thing} is against the {noun:big}.
    {prons} has a {adj:volume|size} voice.
    Have you seen {poss} {noun:thing}?
    I'll {verb:act} {adv:when}.
    I'll be {adj:feel}.
    I am certain that {prons} is {adj:right|feel}.
    {pron} speak {name:tongue}.
    {detsp} {nouns:person} speak {name:tongue}.
    The {noun:job} can read {name:tongue}.
    I have shown {obj} the {noun:thing}.
    Does the {noun:in} contain {nouns:thing}?
    {pronany} did not {verb:act} yet.
    Even though it was {adj:weather}, we {verbed:act}.
    The {noun:job} filled the {noun:in} with {nouns:thing}.
    {poss} {nouns:pal} filled the {noun:in} with {nouns:thing}.
    {poss} {noun:pal} filled the {noun:in} with {nouns:thing}.
    {prons} was among {poss} {nouns:pal}.
    I am able to {verb:act}.
    Does this include {mass:food|drink}?
    Does the price include {mass:food|drink}?
    The bill is {adj:size|color}.
    Which direction did the {noun:animal} go?
    Is there anything {prep:in} the {noun:in}?
    We divided the {noun:food} into {num} pieces.
    In general, {nouns:animal} are {adj:animal}.
    This region is {adj:weather|size}.
    I believe {poss} {noun:family}.
    The members of the team {verbed:act}.
    Scientists developed a new {noun:machine|vehicle|toy|tech}.
    What is the distance to the {noun:place}?
    This is the site of {poss} old {noun:building}.
    It will probably {verb:rain} {adv:when}.
    We walked past the {noun:place}.
    {pronany} made a record of the {noun:event}.
    {poss} {noun:food} is gone.
    The root of the {noun:plant} is {adj:size}.
    Symbols represent {nouns:term}.
    I don't know whether to {verb:act} or {verb:act}.
    {prons} can drive a {adj:color} {noun:cab}.
    {detp} {noun:person} can drive a {noun:cab}.
    Look before you cross the {adj:size} {noun:way}.
    Can {pronany} solve the {noun:math|ask}?
    The {adj:size|color} {nouns:sky} appear at night.
    You can either {verb:act} or {verb:act}.
    Everything is {adj:size|color}.
    We already {verbed:act}.
    Let's {verb:act} instead.
    In that case, we will {verb:act}.
    Our nation is {adj:size|place}.
    The {noun:animal} is {adv:degree} {adj:size}.
    {prons} is {adv:degree} {adj:size}.
    The {noun:thing} is {adv:degree} {adj:size}.
    {prons} is {adv:degree} {adj:person}.
    It is {adv:degree} {adj:weather}.
    We live within {num} miles of the {noun:place}.
    Use a small amount of {mass:liquid|food}.
    Is it {adj:poss} to {verb:act}?
    It is {adj:poss} to {verb:act}.
    The {adj:person} {nouns:person} can build a {adj:size} {noun:building}.
    {poss} {nouns:pal} can build a {adj:size} {noun:building}.
    {pronany} can sail on the {noun:lake}.
    There is a hole in {poss} {noun:clothes}.
    The {noun:animal} died.
    {poss} {noun:idea} is exactly {adj:right}.
    There are exactly {num} {nouns:thing}.
    At least we can {verb:act}.
    "Look out!" shouted the {noun:person}.
    You're {adj:person}.
    You're {adj:right} about the {noun:animal}.
    You're my {noun:family|job}.
    You're my {adj:person} {noun:pal}.
    Every single {noun:animal} {verbed:animal}.
    Can you express the {noun:idea}?
    Go straight to the {noun:place}.
    I suppose the {noun:term} is {adj:right}.
    You have to pay for the {noun:thing}.
    The {noun:animal} bit the {noun:food}.
    Whose {noun:thing} is this?
    Thank God for {poss} {noun:family}.
    This is the most direct way to the {noun:place}.
    {detp} {noun:person} started a business.
    Put the {nouns:thing} in separate {nouns:in_box}.
    Don't break the {noun:thing}.
    The {noun:animal} is hunting for food.
    You are human, but the {noun:animal} is not.
    {pron} have a {adj:feel_good} feeling about this.
    {poss} {noun:family} sat in the corner.
    The {adj:machineadj} {noun:machine} is {adj:thing}.
    {pronany} said it in a {adj:volume} tone.
    Farms provide {mass:food|drink}.
    Write {det} {noun:term} on the board.
    It wasn't {adj:size|color}.
    It wasn't {adj:weather} {adv:then}.
    It wasn't {poss} {noun:thing}.
    The {noun:clothes} will fit {obj}.
    Do these {nouns:thing} belong to {obj}?
    Guess what {pronany} {verbed:see}!
    Can you guess the {noun:idea}?
    I will trade my {noun:toy} for your {noun:toy}.
    I would rather {verb:act}.
    Compare the two {nouns:thing}.
    Everyone {verbed:act} except {obj}.
    Blow on the hot {mass:food|drink}.
    We studied the movement of the {nouns:sky|animal}.
    There was blood on {poss} {noun:body}.
    The army {verbed:act}.
    This {noun:place} is {poss} property.
    I like this particular {noun:readable}.
    The {mass:mat} industry is {adj:size}.
    The {noun:thing} is not sharp.
    {poss} {noun:family} works for a {adj:size} company.
    We'll {verb:act} {adv:when}.
    We'll be {adj:feel}.
    We'll go {adv:goto} to {verb:act}.
    The {noun:event_told|play|readable} has a lot of action.
    {pronany} {verbed:move} to the capital of America.
    Factories make {nouns:toy|clothes|machine|vehicle}.
    The {adj:nat} people settled near the {noun:water}.
    That {noun:readable} isn't {adj:right}.
    That isn't {poss} {noun:thing}.
    That isn't {adj:size|color}.
    The {noun:animal} ran ahead of {obj}.
    Give {obj:others} a chance to {verb:act}.
    {poss} {noun:family} was born in {name:country}.
    {detsp} {nouns:person} repeated the {noun:term}.
    We saw various {nouns:animal}.
    I especially like {nouns:animal}.
    I especially like {mass:food|drink}.
    I actually like {nouns:animal}.
    I actually like {mass:food|drink}.
    The {noun:husband} had a {adj:color} gun.
    The score is {num} to {num}.
    The {noun:animal} stretched its legs.
    Allow {obj:others} to {verb:act}.
    Do not fear the {noun:animal}.
    {prons} led the {noun:farmyard} to the {noun:place}.
    Create a new {noun:design|toy|readable}.
    Can you determine the {noun:idea}?
    The {adj:person} {noun:husband} worked in the garden.
    The entire {noun:team} {verbed:act}.
    The conditions are {adj:idea}.
    The {noun:building} is located {prep:near} the {noun:lake}.
    Did you really {verb:act}?
    The news was {adj:idea}.
    {prons} was given a {noun:thing}.
    Someone has taken {poss} {noun:thing}.
    The {noun:place} is {adj:openadj}.
    The post office is {adj:openadj|size|place}.
    We will search for the {noun:animal}.
    The service at the {noun:place} is {adj:good}.
    Is this a public {noun:place}?
    The {noun:thing} is longer than the {noun:thing}.
    I'm {adj:feel}.
    I'm {verbing:act}.
    I'm not {adj:feel}.
    I'm {num}, and {prons} is {num}.
    {pronany} will be back {adv:when}.
    {pron} like all forms of {mass:study}.
    The {nouns:kid} become {adj:feel} when it {verbs:rain}.
    The {adj:size} rivers flow {adv:how}.
    {pron} ran {num} miles per {noun:clock}.
    Follow {poss} {noun:rulelike}.
    Follow the {noun:animal}.
    Follow the {adj:size|color} {noun:way}.
    What was the {noun:cause} of the {noun:event}?
    The {noun:cause} was {adj:size}.
    Of course, we can {verb:act}.
    Of course, you can {verb:act}.
    We {verb:act} together.
    {dets} {nouns:animal} {verb:animal} together.
    They {verbed:act} together.
    It is safe to {verb:act} here.
    The two factors are {num} and {num}.

    # Who did what
    {pronany} {verbed:animal} {adv:how} {prep:near} the {noun:big}.
    {pronany} {verbed:animal} and {verbed:animal} {prep:near} the {noun:big}.
    {pronany} {verbed:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {pronany} {verbed:see} {num} {adj:animal} {nouns:animal}.
    {pronany} {verbed:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {pronany} {verbed:see} {obj} {prep:near} the {noun:big}.
    {pronany} {verbed:want_to} to {verb:act} {adv:how}.
    {pronany} {verbed:want_to} to {verb:see} {det} {noun:animal}.
    {pronany} {verbed:want_to} to {verb:hold} {det} {adj:color} {noun:thing}.
    {pronany} {verbed:want_to} to {verb:person} {obj}.
    {pronany} {verbed:want_to} to {verb:hold} {num} {nouns:thing}.
    {pronany} {verbed:want_to} to go to the {adj:place} {noun:place}.
    {pronany} {verbed:give} {obj} {det} {adj:color} {noun:thing}.
    {pronany} {verbed:give} {obj} {num} {nouns:thing}.
    {pronany} {verbed:give} {det} {adj:color} {noun:thing} to {obj}.
    {pronany} {verbed:give} {num} {nouns:thing} to {obj}.
    {detp} {noun:person} {verbed:animal} {adv:how} {prep:near} the {noun:big}.
    {detp} {noun:person} {verbed:animal} and {verbed:animal}.
    {detp} {noun:person} {verbed:animal} and {verbed:animal} {prep:near} the {noun:big}.
    {detp} {noun:person} {verbed:animal} for {num} {nouns:clock}.
    {detp} {noun:person} {verbed:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {detp} {noun:person} {verbed:see} {num} {nouns:animal}.
    {detp} {noun:person} {verbed:see} {num} {adj:animal} {nouns:animal}.
    {detp} {noun:person} {verbed:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {detp} {noun:person} {verbed:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {detp} {noun:person} {verbed:want_to} to {verb:act}.
    {detp} {noun:person} {verbed:want_to} to {verb:act} {adv:how}.
    {detp} {noun:person} {verbed:want_to} to {verb:act} {prep:near} the {noun:big}.
    {detp} {noun:person} {verbed:want_to} to {verb:see} {det} {noun:animal}.
    {detp} {noun:person} {verbed:want_to} to {verb:hold} {det} {adj:color} {noun:thing}.
    {detp} {noun:person} {verbed:want_to} to {verb:person} {obj}.
    {detp} {noun:person} {verbed:want_to} to {verb:hold} {num} {nouns:thing}.
    {detp} {noun:person} {verbed:want_to} to go to the {adj:place} {noun:place}.
    {detp} {noun:person} {verbed:give} {obj} {det} {adj:color} {noun:thing}.
    {detp} {noun:person} {verbed:give} {obj} {num} {nouns:thing}.
    {detp} {noun:person} {verbed:give} {det} {noun:thing} to {obj}.
    {detp} {noun:person} {verbed:give} {num} {nouns:thing} to {obj}.
    {detp} {adj:person} {noun:person} {verbed:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {verbed:animal} {adv:how} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {verbed:animal} and {verbed:animal}.
    {detp} {adj:person} {noun:person} {verbed:animal} and {verbed:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {verbed:animal} for {num} {nouns:clock}.
    {detp} {adj:person} {noun:person} {verbed:animal} with {obj}.
    {detp} {adj:person} {noun:person} {verbed:see} {obj}.
    {detp} {adj:person} {noun:person} {verbed:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {detp} {adj:person} {noun:person} {verbed:see} {num} {nouns:animal}.
    {detp} {adj:person} {noun:person} {verbed:see} {num} {adj:animal} {nouns:animal}.
    {detp} {adj:person} {noun:person} {verbed:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {verbed:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {verbed:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {verbed:see} {det} {noun:animal} and {det} {noun:animal}.
    {detp} {adj:person} {noun:person} {verbed:see} {obj} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {verbed:want_to} to {verb:act}.
    {detp} {adj:person} {noun:person} {verbed:want_to} to {verb:act} {adv:how}.
    {detp} {adj:person} {noun:person} {verbed:want_to} to {verb:act} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {verbed:want_to} to {verb:see} {det} {noun:animal}.
    {detp} {adj:person} {noun:person} {verbed:want_to} to {verb:hold} {det} {adj:color} {noun:thing}.
    {detp} {adj:person} {noun:person} {verbed:want_to} to {verb:person} {obj}.
    {detp} {adj:person} {noun:person} {verbed:want_to} to {verb:hold} {num} {nouns:thing}.
    {detp} {adj:person} {noun:person} {verbed:want_to} to go to the {adj:place} {noun:place}.
    {detp} {adj:person} {noun:person} {verbed:give} {obj} {det} {noun:thing}.
    {detp} {adj:person} {noun:person} {verbed:give} {obj} {det} {adj:color} {noun:thing}.
    {detp} {adj:person} {noun:person} {verbed:give} {obj} {num} {nouns:thing}.
    {detp} {adj:person} {noun:person} {verbed:give} {det} {noun:thing} to {obj}.
    {detp} {adj:person} {noun:person} {verbed:give} {det} {adj:color} {noun:thing} to {obj}.
    {detp} {adj:person} {noun:person} {verbed:give} {num} {nouns:thing} to {obj}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} {adv:how}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} {prep:near} the {adj:size} {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} {adv:how} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} and {verbed:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} and {verbed:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} for {num} {nouns:clock}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} with {obj}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {obj}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {num} {nouns:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {num} {adj:animal} {nouns:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {noun:animal} and {det} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {nouns:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {adj:animal} {nouns:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {obj} {prep:near} the {noun:big}.
    {num} {nouns:person} {verbed:animal} {adv:how}.
    {num} {nouns:person} {verbed:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {verbed:animal} {prep:near} the {adj:size} {noun:big}.
    {num} {nouns:person} {verbed:animal} {adv:how} {prep:near} the {noun:big}.
    {num} {nouns:person} {verbed:animal} and {verbed:animal}.
    {num} {nouns:person} {verbed:animal} and {verbed:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {verbed:animal} for {num} {nouns:clock}.
    {num} {nouns:person} {verbed:animal} with {obj}.
    {num} {nouns:person} {verbed:see} {obj}.
    {num} {nouns:person} {verbed:see} {det} {noun:animal}.
    {num} {nouns:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    {num} {nouns:person} {verbed:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {num} {nouns:person} {verbed:see} {num} {nouns:animal}.
    {num} {nouns:person} {verbed:see} {num} {adj:animal} {nouns:animal}.
    {num} {nouns:person} {verbed:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {verbed:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {verbed:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {verbed:see} {det} {noun:animal} and {det} {noun:animal}.
    {num} {nouns:person} {verbed:see} {nouns:animal}.
    {num} {nouns:person} {verbed:see} {adj:animal} {nouns:animal}.
    {num} {nouns:person} {verbed:see} {obj} {prep:near} the {noun:big}.
    {num} {nouns:person} {verbed:want_to} to {verb:act}.
    {num} {nouns:person} {verbed:want_to} to {verb:act} {adv:how}.
    {num} {nouns:person} {verbed:want_to} to {verb:act} {prep:near} the {noun:big}.
    {num} {nouns:person} {verbed:want_to} to {verb:see} {det} {noun:animal}.
    {num} {nouns:person} {verbed:want_to} to {verb:hold} {det} {adj:color} {noun:thing}.
    {num} {nouns:person} {verbed:want_to} to {verb:person} {obj}.
    {num} {nouns:person} {verbed:want_to} to {verb:hold} {num} {nouns:thing}.
    {num} {nouns:person} {verbed:want_to} to go to the {adj:place} {noun:place}.
    {num} {nouns:person} {verbed:give} {obj} {det} {noun:thing}.
    {num} {nouns:person} {verbed:give} {obj} {det} {adj:color} {noun:thing}.
    {num} {nouns:person} {verbed:give} {obj} {num} {nouns:thing}.
    {num} {nouns:person} {verbed:give} {det} {noun:thing} to {obj}.
    {num} {nouns:person} {verbed:give} {det} {adj:color} {noun:thing} to {obj}.
    {num} {nouns:person} {verbed:give} {num} {nouns:thing} to {obj}.
    {num} {adj:animal} {nouns:animal} {verbed:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {verbed:animal} {adv:how} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {verbed:animal} and {verbed:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:animal} and {verbed:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {verbed:animal} for {num} {nouns:clock}.
    {num} {adj:animal} {nouns:animal} {verbed:animal} with {obj}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {obj}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {num} {nouns:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {num} {adj:animal} {nouns:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal} and {det} {noun:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {nouns:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {adj:animal} {nouns:animal}.
    {num} {adj:animal} {nouns:animal} {verbed:see} {obj} {prep:near} the {noun:big}.
    {nouns:animal} {verbed:animal}.
    {nouns:animal} {verbed:animal} {adv:how}.
    {nouns:animal} {verbed:animal} {prep:near} the {adj:size} {noun:big}.
    {nouns:animal} {verbed:animal} {adv:how} {prep:near} the {noun:big}.
    {nouns:animal} {verbed:animal} and {verbed:animal}.
    {nouns:animal} {verbed:animal} and {verbed:animal} {prep:near} the {noun:big}.
    {nouns:animal} {verbed:animal} for {num} {nouns:clock}.
    {nouns:animal} {verbed:animal} with {obj}.
    {nouns:animal} {verbed:see} {obj}.
    {nouns:animal} {verbed:see} {det} {noun:animal}.
    {nouns:animal} {verbed:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {nouns:animal} {verbed:see} {num} {nouns:animal}.
    {nouns:animal} {verbed:see} {num} {adj:animal} {nouns:animal}.
    {nouns:animal} {verbed:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {nouns:animal} {verbed:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {nouns:animal} {verbed:see} {det} {noun:animal} and {det} {noun:animal}.
    {nouns:animal} {verbed:see} {adj:animal} {nouns:animal}.
    {nouns:animal} {verbed:see} {obj} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {verbed:animal}.
    {adj:animal} {nouns:animal} {verbed:animal} {adv:how}.
    {adj:animal} {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {verbed:animal} {prep:near} the {adj:size} {noun:big}.
    {adj:animal} {nouns:animal} {verbed:animal} {adv:how} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {verbed:animal} and {verbed:animal}.
    {adj:animal} {nouns:animal} {verbed:animal} and {verbed:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {verbed:animal} for {num} {nouns:clock}.
    {adj:animal} {nouns:animal} {verbed:animal} with {obj}.
    {adj:animal} {nouns:animal} {verbed:see} {obj}.
    {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal}.
    {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adj:animal} {nouns:animal} {verbed:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {adj:animal} {nouns:animal} {verbed:see} {num} {nouns:animal}.
    {adj:animal} {nouns:animal} {verbed:see} {num} {adj:animal} {nouns:animal}.
    {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {verbed:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal} and {det} {noun:animal}.
    {adj:animal} {nouns:animal} {verbed:see} {nouns:animal}.
    {adj:animal} {nouns:animal} {verbed:see} {adj:animal} {nouns:animal}.
    {adj:animal} {nouns:animal} {verbed:see} {obj} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:animal} {prep:near} the {adj:size} {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:animal} {adv:how} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:animal} and {verbed:animal}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:animal} and {verbed:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:animal} for {num} {nouns:clock}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:animal} with {obj}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {obj}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {num} {nouns:animal}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {num} {adj:animal} {nouns:animal}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {noun:animal} and {det} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {nouns:animal}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {adj:animal} {nouns:animal}.
    {det} {noun:animal} and {det} {noun:animal} {verbed:see} {obj} {prep:near} the {noun:big}.

    # Who can do what
    {pronany} {modal} {verb:animal} {adv:how} {prep:near} the {noun:big}.
    {pronany} {modal} {verb:animal} and {verb:animal} {prep:near} the {noun:big}.
    {pronany} {modal} {verb:animal} for {num} {nouns:clock}.
    {pronany} {modal} {verb:animal} with {obj}.
    {pronany} {modal} {verb:see} {det} {adj:animal} {noun:animal}.
    {pronany} {modal} {verb:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {pronany} {modal} {verb:see} {num} {nouns:animal}.
    {pronany} {modal} {verb:see} {num} {adj:animal} {nouns:animal}.
    {pronany} {modal} {verb:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {pronany} {modal} {verb:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {pronany} {modal} {verb:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {pronany} {modal} {verb:see} {det} {noun:animal} and {det} {noun:animal}.
    {pronany} {modal} {verb:see} {obj} {prep:near} the {noun:big}.
    {pronany} {modal} {verb:give} {obj} {num} {nouns:thing}.
    {pronany} {modal} {verb:give} {det} {noun:thing} to {obj}.
    {pronany} {modal} {verb:give} {det} {adj:color} {noun:thing} to {obj}.
    {pronany} {modal} {verb:give} {num} {nouns:thing} to {obj}.
    {detp} {noun:person} {modal} {verb:animal} {prep:near} the {adj:size} {noun:big}.
    {detp} {noun:person} {modal} {verb:animal} {adv:how} {prep:near} the {noun:big}.
    {detp} {noun:person} {modal} {verb:animal} and {verb:animal}.
    {detp} {noun:person} {modal} {verb:animal} and {verb:animal} {prep:near} the {noun:big}.
    {detp} {noun:person} {modal} {verb:animal} for {num} {nouns:clock}.
    {detp} {noun:person} {modal} {verb:animal} with {obj}.
    {detp} {noun:person} {modal} {verb:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {detp} {noun:person} {modal} {verb:see} {num} {nouns:animal}.
    {detp} {noun:person} {modal} {verb:see} {num} {adj:animal} {nouns:animal}.
    {detp} {noun:person} {modal} {verb:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {detp} {noun:person} {modal} {verb:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {detp} {noun:person} {modal} {verb:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {detp} {noun:person} {modal} {verb:see} {det} {noun:animal} and {det} {noun:animal}.
    {detp} {noun:person} {modal} {verb:see} {adj:animal} {nouns:animal}.
    {detp} {noun:person} {modal} {verb:see} {obj} {prep:near} the {noun:big}.
    {detp} {noun:person} {modal} {verb:give} {obj} {det} {noun:thing}.
    {detp} {noun:person} {modal} {verb:give} {obj} {det} {adj:color} {noun:thing}.
    {detp} {noun:person} {modal} {verb:give} {obj} {num} {nouns:thing}.
    {detp} {noun:person} {modal} {verb:give} {det} {noun:thing} to {obj}.
    {detp} {noun:person} {modal} {verb:give} {det} {adj:color} {noun:thing} to {obj}.
    {detp} {noun:person} {modal} {verb:give} {num} {nouns:thing} to {obj}.
    {detp} {adj:person} {noun:person} {modal} {verb:animal} {adv:how}.
    {detp} {adj:person} {noun:person} {modal} {verb:animal} {prep:near} the {adj:size} {noun:big}.
    {detp} {adj:person} {noun:person} {modal} {verb:animal} {adv:how} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {modal} {verb:animal} and {verb:animal}.
    {detp} {adj:person} {noun:person} {modal} {verb:animal} and {verb:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {modal} {verb:animal} for {num} {nouns:clock}.
    {detp} {adj:person} {noun:person} {modal} {verb:animal} with {obj}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {obj}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {num} {nouns:animal}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {num} {adj:animal} {nouns:animal}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {det} {noun:animal} and {det} {noun:animal}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {nouns:animal}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {adj:animal} {nouns:animal}.
    {detp} {adj:person} {noun:person} {modal} {verb:see} {obj} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} {modal} {verb:give} {obj} {det} {noun:thing}.
    {detp} {adj:person} {noun:person} {modal} {verb:give} {obj} {det} {adj:color} {noun:thing}.
    {detp} {adj:person} {noun:person} {modal} {verb:give} {obj} {num} {nouns:thing}.
    {detp} {adj:person} {noun:person} {modal} {verb:give} {det} {noun:thing} to {obj}.
    {detp} {adj:person} {noun:person} {modal} {verb:give} {det} {adj:color} {noun:thing} to {obj}.
    {detp} {adj:person} {noun:person} {modal} {verb:give} {num} {nouns:thing} to {obj}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:animal} {adv:how}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:animal} {prep:near} the {adj:size} {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:animal} {adv:how} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:animal} and {verb:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:animal} and {verb:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:animal} for {num} {nouns:clock}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:animal} with {obj}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {obj}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {det} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {num} {nouns:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {num} {adj:animal} {nouns:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {det} {noun:animal} and {det} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {nouns:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {adj:animal} {nouns:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} {modal} {verb:see} {obj} {prep:near} the {noun:big}.
    {num} {nouns:person} {modal} {verb:animal}.
    {num} {nouns:person} {modal} {verb:animal} {adv:how}.
    {num} {nouns:person} {modal} {verb:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {modal} {verb:animal} {prep:near} the {adj:size} {noun:big}.
    {num} {nouns:person} {modal} {verb:animal} {adv:how} {prep:near} the {noun:big}.
    {num} {nouns:person} {modal} {verb:animal} and {verb:animal}.
    {num} {nouns:person} {modal} {verb:animal} and {verb:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {modal} {verb:animal} for {num} {nouns:clock}.
    {num} {nouns:person} {modal} {verb:animal} with {obj}.
    {num} {nouns:person} {modal} {verb:see} {obj}.
    {num} {nouns:person} {modal} {verb:see} {det} {noun:animal}.
    {num} {nouns:person} {modal} {verb:see} {det} {adj:animal} {noun:animal}.
    {num} {nouns:person} {modal} {verb:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {num} {nouns:person} {modal} {verb:see} {num} {nouns:animal}.
    {num} {nouns:person} {modal} {verb:see} {num} {adj:animal} {nouns:animal}.
    {num} {nouns:person} {modal} {verb:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {modal} {verb:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {modal} {verb:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} {modal} {verb:see} {det} {noun:animal} and {det} {noun:animal}.
    {num} {nouns:person} {modal} {verb:see} {nouns:animal}.
    {num} {nouns:person} {modal} {verb:see} {adj:animal} {nouns:animal}.
    {num} {nouns:person} {modal} {verb:see} {obj} {prep:near} the {noun:big}.
    {num} {nouns:person} {modal} {verb:give} {obj} {det} {noun:thing}.
    {num} {nouns:person} {modal} {verb:give} {obj} {det} {adj:color} {noun:thing}.
    {num} {nouns:person} {modal} {verb:give} {obj} {num} {nouns:thing}.
    {num} {nouns:person} {modal} {verb:give} {det} {noun:thing} to {obj}.
    {num} {nouns:person} {modal} {verb:give} {det} {adj:color} {noun:thing} to {obj}.
    {num} {nouns:person} {modal} {verb:give} {num} {nouns:thing} to {obj}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:animal} {adv:how}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:animal} {prep:near} the {adj:size} {noun:big}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:animal} {adv:how} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:animal} and {verb:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:animal} and {verb:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:animal} for {num} {nouns:clock}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:animal} with {obj}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {obj}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {det} {noun:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {num} {nouns:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {num} {adj:animal} {nouns:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {det} {noun:animal} and {det} {noun:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {nouns:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {adj:animal} {nouns:animal}.
    {num} {adj:animal} {nouns:animal} {modal} {verb:see} {obj} {prep:near} the {noun:big}.
    {nouns:animal} {modal} {verb:animal}.
    {nouns:animal} {modal} {verb:animal} {adv:how}.
    {nouns:animal} {modal} {verb:animal} {prep:near} the {noun:big}.
    {nouns:animal} {modal} {verb:animal} {prep:near} the {adj:size} {noun:big}.
    {nouns:animal} {modal} {verb:animal} {adv:how} {prep:near} the {noun:big}.
    {nouns:animal} {modal} {verb:animal} and {verb:animal}.
    {nouns:animal} {modal} {verb:animal} and {verb:animal} {prep:near} the {noun:big}.
    {nouns:animal} {modal} {verb:animal} for {num} {nouns:clock}.
    {nouns:animal} {modal} {verb:animal} with {obj}.
    {nouns:animal} {modal} {verb:see} {obj}.
    {nouns:animal} {modal} {verb:see} {det} {noun:animal}.
    {nouns:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal}.
    {nouns:animal} {modal} {verb:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {nouns:animal} {modal} {verb:see} {num} {nouns:animal}.
    {nouns:animal} {modal} {verb:see} {num} {adj:animal} {nouns:animal}.
    {nouns:animal} {modal} {verb:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {nouns:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {nouns:animal} {modal} {verb:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {nouns:animal} {modal} {verb:see} {det} {noun:animal} and {det} {noun:animal}.
    {nouns:animal} {modal} {verb:see} {nouns:animal}.
    {nouns:animal} {modal} {verb:see} {adj:animal} {nouns:animal}.
    {nouns:animal} {modal} {verb:see} {obj} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {modal} {verb:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:animal} {adv:how}.
    {adj:animal} {nouns:animal} {modal} {verb:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {modal} {verb:animal} {prep:near} the {adj:size} {noun:big}.
    {adj:animal} {nouns:animal} {modal} {verb:animal} {adv:how} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {modal} {verb:animal} and {verb:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:animal} and {verb:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {modal} {verb:animal} for {num} {nouns:clock}.
    {adj:animal} {nouns:animal} {modal} {verb:animal} with {obj}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {obj}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {det} {noun:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {num} {nouns:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {num} {adj:animal} {nouns:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {det} {noun:animal} and {det} {noun:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {nouns:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {adj:animal} {nouns:animal}.
    {adj:animal} {nouns:animal} {modal} {verb:see} {obj} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:animal} {adv:how}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:animal} {prep:near} the {adj:size} {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:animal} {adv:how} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:animal} and {verb:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:animal} and {verb:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:animal} for {num} {nouns:clock}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:animal} with {obj}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {obj}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {det} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {det} {adj:size} {adj:animal_color} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {num} {nouns:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {num} {adj:animal} {nouns:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {det} {noun:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {det} {adj:animal} {noun:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {num} {nouns:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {det} {noun:animal} and {det} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {nouns:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {adj:animal} {nouns:animal}.
    {det} {noun:animal} and {det} {noun:animal} {modal} {verb:see} {obj} {prep:near} the {noun:big}.

    # Who did not
    {pronany} did not {verb:animal} {prep:near} the {noun:big}.
    {pronany} did not {verb:see} {obj}.
    {pronany} did not {verb:see} {det} {noun:animal}.
    {pronany} did not {verb:see} {det} {adj:animal} {noun:animal}.
    {pronany} did not {verb:see} {num} {nouns:animal}.
    {detp} {noun:person} did not {verb:animal} {prep:near} the {noun:big}.
    {detp} {noun:person} did not {verb:see} {obj}.
    {detp} {noun:person} did not {verb:see} {det} {adj:animal} {noun:animal}.
    {detp} {noun:person} did not {verb:see} {num} {nouns:animal}.
    {detp} {adj:person} {noun:person} did not {verb:animal}.
    {detp} {adj:person} {noun:person} did not {verb:animal} {adv:how}.
    {detp} {adj:person} {noun:person} did not {verb:animal} {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} did not {verb:see} {obj}.
    {detp} {adj:person} {noun:person} did not {verb:see} {det} {noun:animal}.
    {detp} {adj:person} {noun:person} did not {verb:see} {det} {adj:animal} {noun:animal}.
    {detp} {adj:person} {noun:person} did not {verb:see} {num} {nouns:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} did not {verb:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} did not {verb:animal} {adv:how}.
    {det} {adj:size} {adj:animal_color} {noun:animal} did not {verb:animal} {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} did not {verb:see} {obj}.
    {det} {adj:size} {adj:animal_color} {noun:animal} did not {verb:see} {det} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} did not {verb:see} {det} {adj:animal} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} did not {verb:see} {num} {nouns:animal}.
    {num} {nouns:person} did not {verb:animal}.
    {num} {nouns:person} did not {verb:animal} {adv:how}.
    {num} {nouns:person} did not {verb:animal} {prep:near} the {noun:big}.
    {num} {nouns:person} did not {verb:see} {obj}.
    {num} {nouns:person} did not {verb:see} {det} {noun:animal}.
    {num} {nouns:person} did not {verb:see} {det} {adj:animal} {noun:animal}.
    {num} {nouns:person} did not {verb:see} {num} {nouns:animal}.
    {num} {adj:animal} {nouns:animal} did not {verb:animal}.
    {num} {adj:animal} {nouns:animal} did not {verb:animal} {adv:how}.
    {num} {adj:animal} {nouns:animal} did not {verb:animal} {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} did not {verb:see} {obj}.
    {num} {adj:animal} {nouns:animal} did not {verb:see} {det} {noun:animal}.
    {num} {adj:animal} {nouns:animal} did not {verb:see} {det} {adj:animal} {noun:animal}.
    {num} {adj:animal} {nouns:animal} did not {verb:see} {num} {nouns:animal}.
    {nouns:animal} did not {verb:animal}.
    {nouns:animal} did not {verb:animal} {adv:how}.
    {nouns:animal} did not {verb:animal} {prep:near} the {noun:big}.
    {nouns:animal} did not {verb:see} {obj}.
    {nouns:animal} did not {verb:see} {det} {noun:animal}.
    {nouns:animal} did not {verb:see} {det} {adj:animal} {noun:animal}.
    {nouns:animal} did not {verb:see} {num} {nouns:animal}.
    {adj:animal} {nouns:animal} did not {verb:animal}.
    {adj:animal} {nouns:animal} did not {verb:animal} {adv:how}.
    {adj:animal} {nouns:animal} did not {verb:animal} {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} did not {verb:see} {obj}.
    {adj:animal} {nouns:animal} did not {verb:see} {det} {noun:animal}.
    {adj:animal} {nouns:animal} did not {verb:see} {det} {adj:animal} {noun:animal}.
    {adj:animal} {nouns:animal} did not {verb:see} {num} {nouns:animal}.
    {det} {noun:animal} and {det} {noun:animal} did not {verb:animal}.
    {det} {noun:animal} and {det} {noun:animal} did not {verb:animal} {adv:how}.
    {det} {noun:animal} and {det} {noun:animal} did not {verb:animal} {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} did not {verb:see} {obj}.
    {det} {noun:animal} and {det} {noun:animal} did not {verb:see} {det} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} did not {verb:see} {det} {adj:animal} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} did not {verb:see} {num} {nouns:animal}.

    # Asking about it
    Did {pronany} {verb:animal} {prep:near} the {noun:big}?
    Did {pronany} {verb:see} {det} {adj:animal} {noun:animal}?
    Did {pronany} {verb:see} {num} {nouns:animal}?
    When will {pronany} {verb:animal} {prep:near} the {noun:big}?
    Did {detp} {noun:person} {verb:animal} {adv:how}?
    Did {detp} {noun:person} {verb:animal} {prep:near} the {noun:big}?
    Did {detp} {noun:person} {verb:see} {obj}?
    Did {detp} {noun:person} {verb:see} {det} {noun:animal}?
    Did {detp} {noun:person} {verb:see} {det} {adj:animal} {noun:animal}?
    Did {detp} {noun:person} {verb:see} {num} {nouns:animal}?
    Why did {detp} {noun:person} {verb:see} {det} {noun:animal}?
    When will {detp} {noun:person} {verb:animal} {prep:near} the {noun:big}?
    Did {detp} {adj:person} {noun:person} {verb:animal}?
    Did {detp} {adj:person} {noun:person} {verb:animal} {adv:how}?
    Did {detp} {adj:person} {noun:person} {verb:animal} {prep:near} the {noun:big}?
    Did {detp} {adj:person} {noun:person} {verb:see} {obj}?
    Did {detp} {adj:person} {noun:person} {verb:see} {det} {noun:animal}?
    Did {detp} {adj:person} {noun:person} {verb:see} {det} {adj:animal} {noun:animal}?
    Did {detp} {adj:person} {noun:person} {verb:see} {num} {nouns:animal}?
    Where did {detp} {adj:person} {noun:person} {verb:animal}?
    Why did {detp} {adj:person} {noun:person} {verb:see} {det} {noun:animal}?
    When will {detp} {adj:person} {noun:person} {verb:animal} {prep:near} the {noun:big}?
    Did {det} {adj:size} {adj:animal_color} {noun:animal} {verb:animal}?
    Did {det} {adj:size} {adj:animal_color} {noun:animal} {verb:animal} {adv:how}?
    Did {det} {adj:size} {adj:animal_color} {noun:animal} {verb:animal} {prep:near} the {noun:big}?
    Did {det} {adj:size} {adj:animal_color} {noun:animal} {verb:see} {obj}?
    Did {det} {adj:size} {adj:animal_color} {noun:animal} {verb:see} {det} {noun:animal}?
    Did {det} {adj:size} {adj:animal_color} {noun:animal} {verb:see} {det} {adj:animal} {noun:animal}?
    Did {det} {adj:size} {adj:animal_color} {noun:animal} {verb:see} {num} {nouns:animal}?
    Where did {det} {adj:size} {adj:animal_color} {noun:animal} {verb:animal}?
    Why did {det} {adj:size} {adj:animal_color} {noun:animal} {verb:see} {det} {noun:animal}?
    When will {det} {adj:size} {adj:animal_color} {noun:animal} {verb:animal} {prep:near} the {noun:big}?
    Did {num} {nouns:person} {verb:animal}?
    Did {num} {nouns:person} {verb:animal} {adv:how}?
    Did {num} {nouns:person} {verb:animal} {prep:near} the {noun:big}?
    Did {num} {nouns:person} {verb:see} {obj}?
    Did {num} {nouns:person} {verb:see} {det} {noun:animal}?
    Did {num} {nouns:person} {verb:see} {det} {adj:animal} {noun:animal}?
    Did {num} {nouns:person} {verb:see} {num} {nouns:animal}?
    Where did {num} {nouns:person} {verb:animal}?
    Why did {num} {nouns:person} {verb:see} {det} {noun:animal}?
    When will {num} {nouns:person} {verb:animal} {prep:near} the {noun:big}?
    Did {num} {adj:animal} {nouns:animal} {verb:animal}?
    Did {num} {adj:animal} {nouns:animal} {verb:animal} {adv:how}?
    Did {num} {adj:animal} {nouns:animal} {verb:animal} {prep:near} the {noun:big}?
    Did {num} {adj:animal} {nouns:animal} {verb:see} {obj}?
    Did {num} {adj:animal} {nouns:animal} {verb:see} {det} {noun:animal}?
    Did {num} {adj:animal} {nouns:animal} {verb:see} {det} {adj:animal} {noun:animal}?
    Did {num} {adj:animal} {nouns:animal} {verb:see} {num} {nouns:animal}?
    Where did {num} {adj:animal} {nouns:animal} {verb:animal}?
    Why did {num} {adj:animal} {nouns:animal} {verb:see} {det} {noun:animal}?
    When will {num} {adj:animal} {nouns:animal} {verb:animal} {prep:near} the {noun:big}?
    Did {nouns:animal} {verb:animal}?
    Did {nouns:animal} {verb:animal} {adv:how}?
    Did {nouns:animal} {verb:animal} {prep:near} the {noun:big}?
    Did {nouns:animal} {verb:see} {obj}?
    Did {nouns:animal} {verb:see} {det} {noun:animal}?
    Did {nouns:animal} {verb:see} {det} {adj:animal} {noun:animal}?
    Did {nouns:animal} {verb:see} {num} {nouns:animal}?
    Why did {nouns:animal} {verb:see} {det} {noun:animal}?
    When will {nouns:animal} {verb:animal} {prep:near} the {noun:big}?
    Did {adj:animal} {nouns:animal} {verb:animal}?
    Did {adj:animal} {nouns:animal} {verb:animal} {adv:how}?
    Did {adj:animal} {nouns:animal} {verb:animal} {prep:near} the {noun:big}?
    Did {adj:animal} {nouns:animal} {verb:see} {obj}?
    Did {adj:animal} {nouns:animal} {verb:see} {det} {noun:animal}?
    Did {adj:animal} {nouns:animal} {verb:see} {det} {adj:animal} {noun:animal}?
    Did {adj:animal} {nouns:animal} {verb:see} {num} {nouns:animal}?
    Where did {adj:animal} {nouns:animal} {verb:animal}?
    Why did {adj:animal} {nouns:animal} {verb:see} {det} {noun:animal}?
    When will {adj:animal} {nouns:animal} {verb:animal} {prep:near} the {noun:big}?
    Did {det} {noun:animal} and {det} {noun:animal} {verb:animal}?
    Did {det} {noun:animal} and {det} {noun:animal} {verb:animal} {adv:how}?
    Did {det} {noun:animal} and {det} {noun:animal} {verb:animal} {prep:near} the {noun:big}?
    Did {det} {noun:animal} and {det} {noun:animal} {verb:see} {obj}?
    Did {det} {noun:animal} and {det} {noun:animal} {verb:see} {det} {noun:animal}?
    Did {det} {noun:animal} and {det} {noun:animal} {verb:see} {det} {adj:animal} {noun:animal}?
    Did {det} {noun:animal} and {det} {noun:animal} {verb:see} {num} {nouns:animal}?
    Where did {det} {noun:animal} and {det} {noun:animal} {verb:animal}?
    Why did {det} {noun:animal} and {det} {noun:animal} {verb:see} {det} {noun:animal}?
    When will {det} {noun:animal} and {det} {noun:animal} {verb:animal} {prep:near} the {noun:big}?

    # What they are like
    {prons} was {prep:near} the {adj:size} {noun:big}.
    {prons} was as {adj:size} as {det} {noun:animal}.
    {detp} {noun:person} was {adj:person} and {adj:person}.
    {detp} {noun:person} was {prep:near} the {adj:size} {noun:big}.
    {detp} {adj:person} {noun:person} was {adv:degree} {adj:person}.
    {detp} {adj:person} {noun:person} was {adj:person} and {adj:person}.
    {detp} {adj:person} {noun:person} was {prep:near} the {noun:big}.
    {detp} {adj:person} {noun:person} was {prep:near} the {adj:size} {noun:big}.
    {detp} {adj:person} {noun:person} was as {adj:size} as {det} {noun:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} was {adj:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} was {adv:degree} {adj:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} was {adj:animal} and {adj:animal}.
    {det} {adj:size} {adj:animal_color} {noun:animal} was {prep:near} the {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} was {prep:near} the {adj:size} {noun:big}.
    {det} {adj:size} {adj:animal_color} {noun:animal} was as {adj:size} as {det} {noun:animal}.
    {num} {nouns:person} were {adj:person}.
    {num} {nouns:person} were {adv:degree} {adj:person}.
    {num} {nouns:person} were {adj:person} and {adj:person}.
    {num} {nouns:person} were {prep:near} the {noun:big}.
    {num} {nouns:person} were {prep:near} the {adj:size} {noun:big}.
    {num} {nouns:person} were as {adj:size} as {det} {noun:animal}.
    {num} {adj:animal} {nouns:animal} were {adj:animal}.
    {num} {adj:animal} {nouns:animal} were {adv:degree} {adj:animal}.
    {num} {adj:animal} {nouns:animal} were {adj:animal} and {adj:animal}.
    {num} {adj:animal} {nouns:animal} were {prep:near} the {noun:big}.
    {num} {adj:animal} {nouns:animal} were {prep:near} the {adj:size} {noun:big}.
    {num} {adj:animal} {nouns:animal} were as {adj:size} as {det} {noun:animal}.
    {nouns:animal} were {adv:degree} {adj:animal}.
    {nouns:animal} were {adj:animal} and {adj:animal}.
    {nouns:animal} were {prep:near} the {noun:big}.
    {nouns:animal} were {prep:near} the {adj:size} {noun:big}.
    {nouns:animal} were as {adj:size} as {det} {noun:animal}.
    {adj:animal} {nouns:animal} were {adv:degree} {adj:animal}.
    {adj:animal} {nouns:animal} were {adj:animal} and {adj:animal}.
    {adj:animal} {nouns:animal} were {prep:near} the {noun:big}.
    {adj:animal} {nouns:animal} were {prep:near} the {adj:size} {noun:big}.
    {adj:animal} {nouns:animal} were as {adj:size} as {det} {noun:animal}.
    {det} {noun:animal} and {det} {noun:animal} were {adj:animal}.
    {det} {noun:animal} and {det} {noun:animal} were {adv:degree} {adj:animal}.
    {det} {noun:animal} and {det} {noun:animal} were {adj:animal} and {adj:animal}.
    {det} {noun:animal} and {det} {noun:animal} were {prep:near} the {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} were {prep:near} the {adj:size} {noun:big}.
    {det} {noun:animal} and {det} {noun:animal} were as {adj:size} as {det} {noun:animal}.

    # When it happened
    One {noun:good}, {pronany} {verbed:animal}.
    One {noun:good}, {pronany} {verbed:animal} {prep:near} the {noun:big}.
    In the {noun:season}, {pronany} {verbed:animal} {prep:near} the {noun:big}.
    One {noun:good}, {pronany} {verbed:see} {det} {noun:animal}.
    In the {noun:season}, {pronany} {verbed:see} {det} {noun:animal}.
    {adv:sentence}, {pronany} {verbed:see} {det} {noun:animal}.
    One {noun:good}, {pronany} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {pronany} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adv:sentence}, {pronany} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {detp} {noun:person} {verbed:animal}.
    In the {noun:season}, {detp} {noun:person} {verbed:animal} {prep:near} the {noun:big}.
    {adv:sentence}, {detp} {noun:person} {verbed:animal} {prep:near} the {noun:big}.
    One {noun:good}, {detp} {noun:person} {verbed:see} {det} {noun:animal}.
    In the {noun:season}, {detp} {noun:person} {verbed:see} {det} {noun:animal}.
    {adv:sentence}, {detp} {noun:person} {verbed:see} {det} {noun:animal}.
    One {noun:good}, {detp} {noun:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {detp} {noun:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adv:sentence}, {detp} {noun:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    One {noun:good}, {detp} {adj:person} {noun:person} {verbed:animal}.
    In the {noun:season}, {detp} {adj:person} {noun:person} {verbed:animal}.
    {adv:sentence}, {detp} {adj:person} {noun:person} {verbed:animal}.
    One {noun:good}, {detp} {adj:person} {noun:person} {verbed:animal} {prep:near} the {noun:big}.
    In the {noun:season}, {detp} {adj:person} {noun:person} {verbed:animal} {prep:near} the {noun:big}.
    {adv:sentence}, {detp} {adj:person} {noun:person} {verbed:animal} {prep:near} the {noun:big}.
    One {noun:good}, {detp} {adj:person} {noun:person} {verbed:see} {det} {noun:animal}.
    In the {noun:season}, {detp} {adj:person} {noun:person} {verbed:see} {det} {noun:animal}.
    {adv:sentence}, {detp} {adj:person} {noun:person} {verbed:see} {det} {noun:animal}.
    One {noun:good}, {detp} {adj:person} {noun:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {detp} {adj:person} {noun:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adv:sentence}, {detp} {adj:person} {noun:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    One {noun:good}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal}.
    In the {noun:season}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal}.
    {adv:sentence}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal}.
    One {noun:good}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} {prep:near} the {noun:big}.
    In the {noun:season}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} {prep:near} the {noun:big}.
    {adv:sentence}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:animal} {prep:near} the {noun:big}.
    One {noun:good}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {noun:animal}.
    In the {noun:season}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {noun:animal}.
    {adv:sentence}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {noun:animal}.
    One {noun:good}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adv:sentence}, {det} {adj:size} {adj:animal_color} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    One {noun:good}, {num} {nouns:person} {verbed:animal}.
    In the {noun:season}, {num} {nouns:person} {verbed:animal}.
    {adv:sentence}, {num} {nouns:person} {verbed:animal}.
    One {noun:good}, {num} {nouns:person} {verbed:animal} {prep:near} the {noun:big}.
    In the {noun:season}, {num} {nouns:person} {verbed:animal} {prep:near} the {noun:big}.
    {adv:sentence}, {num} {nouns:person} {verbed:animal} {prep:near} the {noun:big}.
    One {noun:good}, {num} {nouns:person} {verbed:see} {det} {noun:animal}.
    In the {noun:season}, {num} {nouns:person} {verbed:see} {det} {noun:animal}.
    {adv:sentence}, {num} {nouns:person} {verbed:see} {det} {noun:animal}.
    One {noun:good}, {num} {nouns:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {num} {nouns:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adv:sentence}, {num} {nouns:person} {verbed:see} {det} {adj:animal} {noun:animal}.
    One {noun:good}, {num} {adj:animal} {nouns:animal} {verbed:animal}.
    In the {noun:season}, {num} {adj:animal} {nouns:animal} {verbed:animal}.
    {adv:sentence}, {num} {adj:animal} {nouns:animal} {verbed:animal}.
    One {noun:good}, {num} {adj:animal} {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    In the {noun:season}, {num} {adj:animal} {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    {adv:sentence}, {num} {adj:animal} {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    One {noun:good}, {num} {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal}.
    In the {noun:season}, {num} {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal}.
    {adv:sentence}, {num} {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal}.
    One {noun:good}, {num} {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {num} {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adv:sentence}, {num} {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    One {noun:good}, {nouns:animal} {verbed:animal}.
    In the {noun:season}, {nouns:animal} {verbed:animal}.
    {adv:sentence}, {nouns:animal} {verbed:animal}.
    One {noun:good}, {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    In the {noun:season}, {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    {adv:sentence}, {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    One {noun:good}, {nouns:animal} {verbed:see} {det} {noun:animal}.
    In the {noun:season}, {nouns:animal} {verbed:see} {det} {noun:animal}.
    {adv:sentence}, {nouns:animal} {verbed:see} {det} {noun:animal}.
    One {noun:good}, {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adv:sentence}, {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    One {noun:good}, {adj:animal} {nouns:animal} {verbed:animal}.
    In the {noun:season}, {adj:animal} {nouns:animal} {verbed:animal}.
    {adv:sentence}, {adj:animal} {nouns:animal} {verbed:animal}.
    One {noun:good}, {adj:animal} {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    In the {noun:season}, {adj:animal} {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    {adv:sentence}, {adj:animal} {nouns:animal} {verbed:animal} {prep:near} the {noun:big}.
    One {noun:good}, {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal}.
    In the {noun:season}, {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal}.
    {adv:sentence}, {adj:animal} {nouns:animal} {verbed:see} {det} {noun:animal}.
    One {noun:good}, {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adv:sentence}, {adj:animal} {nouns:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    One {noun:good}, {det} {noun:animal} and {det} {noun:animal} {verbed:animal}.
    In the {noun:season}, {det} {noun:animal} and {det} {noun:animal} {verbed:animal}.
    {adv:sentence}, {det} {noun:animal} and {det} {noun:animal} {verbed:animal}.
    One {noun:good}, {det} {noun:animal} and {det} {noun:animal} {verbed:animal} {prep:near} the {noun:big}.
    In the {noun:season}, {det} {noun:animal} and {det} {noun:animal} {verbed:animal} {prep:near} the {noun:big}.
    {adv:sentence}, {det} {noun:animal} and {det} {noun:animal} {verbed:animal} {prep:near} the {noun:big}.
    One {noun:good}, {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {noun:animal}.
    In the {noun:season}, {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {noun:animal}.
    {adv:sentence}, {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {noun:animal}.
    One {noun:good}, {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    In the {noun:season}, {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    {adv:sentence}, {det} {noun:animal} and {det} {noun:animal} {verbed:see} {det} {adj:animal} {noun:animal}.
    # At home, at school and online
    {name:parent_name} can {verb:act}.
    {name:parent_name} is {verbing:act}.
    {name:parent_name} {verbs:act} {adv:how}.
    {name:parent_name} has a {adj:color} {noun:clothes}.
    {name:parent_name} made some {mass:food}.
    {name:parent_name} gave {obj} a {noun:toy}.
    {name:parent_name} and I {verbed:see} a {noun:animal}.
    Where is {name:parent_name} {verbing:move}?
    {poss} {nouns:family} can {verb:act}.
    {poss} {nouns:family} are {verbing:act}.
    {poss} {nouns:family} {verb:hold} the {adj:color} {noun:thing}.
    {poss} {nouns:family} {verbed:see} a {adj:animal} {noun:animal}.
    Thanks for the {noun:toy|thing}, {name:parent_name}!
    Hello, {name:parent_name}, here is {poss} {noun:toy}!
    Thanks for the {noun:thing}.
    Thanks for the {mass:food|drink}.
    {pronany} said thanks to {poss} {noun:family}.
    Yes, {pronany} {modal} {verb:act}.
    Yes, the {noun:animal} is {adj:animal}.
    Yes, it is a {noun:animal}.
    Okay, let's {verb:act}!
    Okay, {pronany} {modal} {verb:act}.
    I am sorry about {poss} {noun:thing}.
    Sorry, {pronany} can't {verb:act}.
    {pron} feel {adj:okay} {adv:now}.
    {poss} {noun:family} is {adj:okay}.
    The {noun:animal} is {adj:okay} now.
    It is okay to {verb:act}.
    It is fine to {verb:act} {adv:where}.
    {pronbe} are welcome to {verb:act}.
    Welcome to {poss} {noun:place}!
    {poss} favorite color is {adj:color}.
    {poss} favorite {noun:thing} is {adj:color}.
    {poss} favorite food is {mass:food}.
    {poss} favorite animal is the {noun:animal}.
    What is {poss} favorite {noun:tech}?
    The {noun:tech} is {adj:good}.
    {pronany} {verbed:see} a {noun:tech} about {nouns:animal}.
    {pronany} found the {noun:tech} online.
    {pron} {verb:act} online {adv:when}.
    {pronany} will download the {noun:tech} {adv:when}.
    {poss} {noun:machine} needs a password.
    Do not tell {poss} {noun:family} the password.
    The {noun:machine|tech} on the internet is {adj:fast} {adv:now}.
    {pronany} can read about {nouns:animal} on the internet.
    The {noun:machine} has a {adj:size} screen.
    There is a {noun:animal} on the screen.
    {pronany} will {verb:message} {obj} {adv:when}.
    Please {verb:message} {obj:others}.
    Did {pronany} {verb:message} {poss} {noun:family}?
    {pronany} did {poss} homework {adv:how}.
    {poss} homework is {adj:idea}.
    The {noun:animal} ate {poss} homework!
    On the weekend, {pron} {verb:act}.
    This weekend, {pronany} will {verb:act}.
    {pron} {verb:act} every weekend.
    Tomorrow is {poss} {noun:party_day|event}.
    Tomorrow, {pronany} will {verb:act}.
    Yesterday, {pronany} {verbed:act}.
    Yesterday, a {adj:size} {noun:animal} {verbed:animal}.
    Yesterday was {adj:weather|day}.
    Tonight, {pronany} will {verb:act}.

    # Anybody, nobody, anywhere, whenever
    Can {somebody:ask_one} {verb:act}?
    Can {somebody:ask_one} see the {noun:animal}?
    Does {somebody:ask_one} have a {noun:thing}?
    Did {somebody:ask_one} {verb:act} {adv:where}?
    {somebody} {verbed:act} {adv:how}.
    {somebody} has a {adj:color} {noun:thing}.
    {somebody} was {verbing:act} {adv:where}.
    {somebody} {verbs:food} {mass:food}.
    Nobody can {verb:act} {adv:how}.
    Nobody {verbed:see} the {adj:animal} {noun:animal}.
    {pronany} can {verb:act} anywhere.
    The {noun:animal} could be anywhere.
    Hey, look at {det} {noun:animal}!
    It was {adj:weather}, but we still {verbed:act}.
    {pron} can {verb:act} whenever {pron} want to.
    {pron} can see whoever {pron} like.
    {pron} like whoever {pron} see.
    Whoever can see {obj} can {verb:act}.
    Whoever is with {obj} can see {obj}.
    I {verb:act} whenever it is {adj:weather}.
    Whenever it {verbs:rain}, {pron} {verb:act}.
    {pron} {verb:act} wherever {pron} go.
    Wherever {pron} go, the {noun:animal} will follow.
    Whatever {pron} do, do not {verb:act}.
    {verb:act} or {verb:act}, whatever you like.
    Whoever has the {noun:thing} can {verb:act}.
    Whoever {verbs:act} {adv:how} will win.
    The {adj:color} {noun:thing} is {pronany:owner}.
    Is this {noun:thing} {pronany:owner}?
    The {adj:size} {noun:animal} is {pronany:owner}.
    We can {verb:act} by ourselves.
    We made the {noun:thing} ourselves.
    She can {verb:act} by herself.
    She made the {adj:size|color} {noun:toy} herself.

    # Big ideas: who does what about what
    {pronany} {verbed:topic_do} the {noun:topic}.
    {pronany} {modal} {verb:topic_do} the {noun:topic}.
    {pronany} {verbed:topic_do} {det} {adj:topicadj} {noun:topic}.
    {pronany} {modal} {verb:topic_do} {det} {adj:topicadj} {noun:topic}.
    {pronany} {verbed:topic_do} {dets} {nouns:topic}.
    {pronany} {modal} {verb:topic_do} {dets} {nouns:topic}.
    {detp} {noun:person} {verbed:topic_do} the {noun:topic}.
    {detp} {noun:person} {modal} {verb:topic_do} the {noun:topic}.
    {detp} {noun:person} {verbed:topic_do} {det} {adj:topicadj} {noun:topic}.
    {detp} {noun:person} {modal} {verb:topic_do} {det} {adj:topicadj} {noun:topic}.
    {detp} {noun:person} {verbed:topic_do} {dets} {nouns:topic}.
    {detp} {noun:person} {modal} {verb:topic_do} {dets} {nouns:topic}.
    The {adj:person} {noun:person} {verbed:topic_do} the {noun:topic}.
    The {adj:person} {noun:person} {modal} {verb:topic_do} the {noun:topic}.
    The {adj:person} {noun:person} {verbed:topic_do} {det} {adj:topicadj} {noun:topic}.
    The {adj:person} {noun:person} {modal} {verb:topic_do} {det} {adj:topicadj} {noun:topic}.
    The {adj:person} {noun:person} {verbed:topic_do} {dets} {nouns:topic}.
    The {adj:person} {noun:person} {modal} {verb:topic_do} {dets} {nouns:topic}.
    The {noun:job} {verbed:topic_do} the {noun:topic}.
    The {noun:job} {modal} {verb:topic_do} the {noun:topic}.
    The {noun:job} {verbed:topic_do} {det} {adj:topicadj} {noun:topic}.
    The {noun:job} {modal} {verb:topic_do} {det} {adj:topicadj} {noun:topic}.
    The {noun:job} {verbed:topic_do} {dets} {nouns:topic}.
    The {noun:job} {modal} {verb:topic_do} {dets} {nouns:topic}.
    {nouns:job} {verbed:topic_do} the {noun:topic}.
    {nouns:job} {modal} {verb:topic_do} the {noun:topic}.
    {nouns:job} {verbed:topic_do} {det} {adj:topicadj} {noun:topic}.
    {nouns:job} {modal} {verb:topic_do} {det} {adj:topicadj} {noun:topic}.
    {nouns:job} {verbed:topic_do} {dets} {nouns:topic}.
    {nouns:job} {modal} {verb:topic_do} {dets} {nouns:topic}.
    {num} {nouns:person} {verbed:topic_do} the {noun:topic}.
    {num} {nouns:person} {modal} {verb:topic_do} the {noun:topic}.
    {num} {nouns:person} {verbed:topic_do} {det} {adj:topicadj} {noun:topic}.
    {num} {nouns:person} {modal} {verb:topic_do} {det} {adj:topicadj} {noun:topic}.
    {num} {nouns:person} {verbed:topic_do} {dets} {nouns:topic}.
    {num} {nouns:person} {modal} {verb:topic_do} {dets} {nouns:topic}.
    {poss} {noun:family} {verbed:topic_do} the {noun:topic}.
    {poss} {noun:family} {modal} {verb:topic_do} the {noun:topic}.
    {poss} {noun:family} {verbed:topic_do} {det} {adj:topicadj} {noun:topic}.
    {poss} {noun:family} {modal} {verb:topic_do} {det} {adj:topicadj} {noun:topic}.
    {poss} {noun:family} {verbed:topic_do} {dets} {nouns:topic}.
    {poss} {noun:family} {modal} {verb:topic_do} {dets} {nouns:topic}.
    The {noun:org} {verbed:topic_do} the {noun:topic}.
    The {noun:org} {modal} {verb:topic_do} the {noun:topic}.
    The {noun:org} {verbed:topic_do} {det} {adj:topicadj} {noun:topic}.
    The {noun:org} {modal} {verb:topic_do} {det} {adj:topicadj} {noun:topic}.
    The {noun:org} {verbed:topic_do} {dets} {nouns:topic}.
    The {noun:org} {modal} {verb:topic_do} {dets} {nouns:topic}.
    Did {pronany} {verb:topic_do} the {noun:topic}?
    {pronany} did not {verb:topic_do} the {noun:topic}.
    Did {detp} {noun:person} {verb:topic_do} the {noun:topic}?
    {detp} {noun:person} did not {verb:topic_do} the {noun:topic}.
    Did the {adj:person} {noun:person} {verb:topic_do} the {noun:topic}?
    The {adj:person} {noun:person} did not {verb:topic_do} the {noun:topic}.
    Did the {noun:job} {verb:topic_do} the {noun:topic}?
    The {noun:job} did not {verb:topic_do} the {noun:topic}.
    Did {nouns:job} {verb:topic_do} the {noun:topic}?
    {nouns:job} did not {verb:topic_do} the {noun:topic}.
    Did {num} {nouns:person} {verb:topic_do} the {noun:topic}?
    {num} {nouns:person} did not {verb:topic_do} the {noun:topic}.
    Did {poss} {noun:family} {verb:topic_do} the {noun:topic}?
    {poss} {noun:family} did not {verb:topic_do} the {noun:topic}.
    Did the {noun:org} {verb:topic_do} the {noun:topic}?
    The {noun:org} did not {verb:topic_do} the {noun:topic}.

    # Saying that something is so
    {pronany} {verbed:that} that the {noun:topic} was {adj:topicadj}.
    {pronany} {modal} {verb:that} that the {noun:animal} is {adj:animal}.
    {pronany} {verbed:that} that {pronany} could {verb:act}.
    {detp} {noun:person} {verbed:that} that the {noun:topic} was {adj:topicadj}.
    {detp} {noun:person} {modal} {verb:that} that the {noun:animal} is {adj:animal}.
    {detp} {noun:person} {verbed:that} that {pronany} could {verb:act}.
    The {adj:person} {noun:person} {verbed:that} that the {noun:topic} was {adj:topicadj}.
    The {adj:person} {noun:person} {modal} {verb:that} that the {noun:animal} is {adj:animal}.
    The {adj:person} {noun:person} {verbed:that} that {pronany} could {verb:act}.
    The {noun:job} {verbed:that} that the {noun:topic} was {adj:topicadj}.
    The {noun:job} {modal} {verb:that} that the {noun:animal} is {adj:animal}.
    The {noun:job} {verbed:that} that {pronany} could {verb:act}.
    {nouns:job} {verbed:that} that the {noun:topic} was {adj:topicadj}.
    {nouns:job} {modal} {verb:that} that the {noun:animal} is {adj:animal}.
    {nouns:job} {verbed:that} that {pronany} could {verb:act}.
    {num} {nouns:person} {verbed:that} that the {noun:topic} was {adj:topicadj}.
    {num} {nouns:person} {modal} {verb:that} that the {noun:animal} is {adj:animal}.
    {num} {nouns:person} {verbed:that} that {pronany} could {verb:act}.
    {poss} {noun:family} {verbed:that} that the {noun:topic} was {adj:topicadj}.
    {poss} {noun:family} {modal} {verb:that} that the {noun:animal} is {adj:animal}.
    {poss} {noun:family} {verbed:that} that {pronany} could {verb:act}.
    The {noun:org} {verbed:that} that the {noun:topic} was {adj:topicadj}.
    The {noun:org} {modal} {verb:that} that the {noun:animal} is {adj:animal}.
    The {noun:org} {verbed:that} that {pronany} could {verb:act}.

    # What big ideas are like
    The {noun:topic} is {adj:topicadj}.
    The {nouns:topic} are {adj:topicadj}.
    {poss} {noun:topic} is {adj:idea}.
    {poss} {noun:topic} was {adv:degree} {adj:idea}.
    Is the {noun:topic} {adj:topicadj}?
    This is {det} {adj:topicadj} {noun:topic}.
    There are {num} {adj:topicadj} {nouns:topic}.
    {pronany} {modal} talk about the {noun:topic}.
    {pron} have {det} {noun:topic}.
    What is {poss} {noun:topic}?
    {poss} {noun:topic} is {adj:size}.
    The {noun:topic} and the {noun:topic} are {adj:topicadj}.
    The {mass:topic_mass} is {adj:topicadj}.
    {mass:topic_mass} is {adj:idea}.
    {mass:study} is {adj:idea}.
    {pron} {verb:learn} about {mass:study}.
    {mass:need} is {adj:idea}.
    {detsp} {nouns:person} need {mass:need}.
    The {noun:org} needs {mass:need}.
    {pron} {modal} seek {mass:need}.
    {poss} {mass:need} is {adj:topicadj}.
    The {noun:org} is {adj:topicadj}.
    The {adj:topicadj} {noun:org} {verbed:act}.
    The {noun:org} is near the {noun:place}.
    {prons} is a member of the {noun:org}.
    The members of the {noun:org} {verbed:act}.
    Focus on the {noun:topic}.
    The {noun:topic} is highly {adj:topicadj}.

    # People and the things they do
    The {adj:jobadj} {noun:job} {verbed:act}.
    {prons} is {poss} {adj:jobadj} {noun:job}.
    {pronany} will participate in the {noun:event}.
    {pronany} will attend the {noun:event}.
    {pronany} can contribute to the {noun:topic}.
    {pronany} will commit to the {noun:topic}.
    {pron} worry about the {noun:topic}.
    {pronany} must hire a {adj:person} {noun:job}.
    The {noun:job} will marry {poss} {noun:pal}.
    {pronany} can apply to the {noun:org}.
    {pronany} can operate the {noun:machine}.
    {pronany} must charge the {noun:machine}.
    {pronany} will feed the {noun:animal}.
    {pronany} {modal} {verb:spend} {num} {nouns:money}.
    {pronany} will sort the {nouns:thing}.
    {pronany} will combine the {mass:food} and the {mass:food}.
    {pronany} will release the {noun:animal}.
    {pron} lack {mass:need|food}.
    {pron} depend on {poss} {noun:family}.
    Please refer to the {noun:readable}.
    Do not shake the {noun:thing}.
    Hang {poss} {noun:clothes} on the wall.
    Do not forget {poss} {noun:thing}.
    Do not stare at the {noun:animal}.
    Do not destroy the {noun:thing}.
    Do not threaten the {noun:animal}.
    The {noun:org} may strike {adv:when}.
    The {noun:event} may occur {adv:when}.
    The {noun:event} will engage {obj}.
    The {noun:event} may involve {det} {noun:thing}.
    The {noun:topic} may relate to {poss} {noun:topic}.
    {det} {noun:animal} may emerge from the {noun:place}.
    The {noun:animal} may gain {num} pounds.
    The {nouns:animal} will survive the {noun:season}.
    Did the {nouns:animal} suffer in the {noun:season}?
    {prons} got a {adj:good} grade on the {noun:schooltask}.
    {prons} is in the {adj:ord} grade.
    {pronany} made a {adj:size} mistake.
    {prons} built a model of the {noun:big}.
    {pronany} {verbed:act} at dinner.
    {poss} {noun:family} made {mass:food} for dinner.
    {poss} favorite sport is {adj:good|idea}.
    Baseball is {adj:idea}.
    {poss} marriage is {adj:good|idea}.
    {poss} faith is {adj:size|idea}.
    {poss} spirit is {adj:body}.

    # Joining words and little words
    Some people like {nouns:animal}, and others like {nouns:animal}.
    {pronany} {verbed:see} {num} {nouns:animal}, including {det} {noun:animal}.
    With whom did {pronany} {verb:with}?
    {prons} cannot {verb:act}, nor can {pronany} {verb:act}.
    None of the {nouns:animal} {verbed:animal}.
    A thousand {nouns:animal} {verbed:animal}.
    A dozen {nouns:animal} {verbed:animal}.
    There are a billion {nouns:thing} in the {noun:place}.
    The {noun:animal} was {adj:animal}, and therefore it {verbed:animal}.
    Despite the {mass:weather}, {pronany} {verbed:act}.
    Despite the {noun:topic}, {pronany} {verbed:act}.
    The {noun:animal} jumped onto the {noun:big}.
    According to {poss} {noun:family}, {pronany} can {verb:act}.
    According to the {noun:readable}, the {noun:animal} is {adj:animal}.
    {pronany} {verbed:act} throughout the {noun:event}.
    Following the {noun:event}, {pronany} {verbed:act}.
    The {noun:animal} nearly {verbed:animal}.
    {pronany} simply {verbed:act}.
    {pronany} recently {verbed:see} {det} {noun:animal}.
    The {noun:thing} is worth {num} {nouns:money}.
    It is likely that the {noun:animal} will {verb:animal}.
    The {noun:thing} is available {adv:now}.
    {pronbe} are willing to {verb:act}.
    {pronbe} are supposed to {verb:act}.
    {pronbe} are aware of the {noun:topic}.
    {pronbe} are interested in the {noun:topic}.
    {pronbe} are concerned about the {noun:topic}.
    {pronbe} are responsible for the {noun:thing}.
    {pronbe} are involved in the {noun:event}.
    What will happen to {poss} {noun:thing}?
    Each individual {noun:animal} {verbed:animal}.
    The average {noun:animal} is {adj:animal}.
    The female {noun:animal} {verbed:animal}.
    {nouns:animal} are native to this {noun:place}.
    {poss} daily {noun:schooltask} is {adj:idea}.
    In the future, {nouns:animal} will {verb:animal}.

    # More people, places and things
    The majority of the {nouns:animal} {verbed:animal}.
    A quarter of {poss} {mass:food} is gone.
    What is the date of the {noun:event}?
    {pronany} liked the beginning of the {noun:event}.
    The background is {adj:size|color}.
    What is the address of the {noun:place}?
    {poss} bank account is {adj:size}.
    {poss} {noun:family} has access to the {noun:place}.
    The store has a stock of {nouns:thing}.
    The sales of {nouns:thing} are {adj:size}.
    The data is {adj:topicadj}.
    What is the source of the {mass:food|drink}?
    The media will report the {noun:topic}.
    The police {verbed:act}.
    The police {verbed:see} the {noun:animal}.
    The {noun:topic} is a {adj:size} gain.
    {poss} {noun:family} drinks {mass:drink} from a cup.
    Two of {poss} neighbors {verbed:act}.

    # Words to handle with care: kept in plain sentences of their own
    The {noun:job} stopped the crime.
    The {noun:job} stopped the attack.
    The {noun:job} stopped the violence.
    The {noun:job} helped the victim.
    The {noun:job} found a weapon near the {noun:place}.
    The prison is near the {noun:place}.
    The nuclear {noun:machine} is {adj:size}.
    The {noun:readable} is about a murder.
    The {noun:readable} is about hell.
    The {noun:job} had a glass of wine.
    The {noun:job} studied the {adj:size} drug.
    The {adj:weather} weather may kill the {nouns:plant}.
    The {noun:plant} may die in the {noun:season}.
    The {noun:job} can shoot the ball.
    The {noun:job} took a shot at the goal.

    # More things to do
    {pronany} will fill the cup with {mass:food|drink}.
    Fill the {noun:in_box} with {nouns:thing}.
    Roll the {noun:toy|thing} to {obj:others}.
    {poss} dream was about {det} {noun:animal}.
    {pronany} {verbed:act} twice {adv:then}.
    The {noun:job} will arrive {adv:when}.
    Do not burn the {mass:food|mat}.
    Cover the {noun:thing} with {mass:mat|ground_cover}.
    {pronany} may enter the {noun:building}.
    {pronany} ate a pound of {mass:food}.
    Press the {adj:size|color} key.
    Raise {poss} {noun:body} and {verb:act}.
    {pronany} can reach the {noun:thing}.
    {pronany} will settle near the {noun:place}.
    The {noun:thing} is in {adj:good|size} condition.
    {pronany} will develop {det} {noun:topic}.
    Did {nouns:animal} exist {num} {nouns:clock} ago?
    The {noun:plant} is still growing in the {noun:place}.
    Every living {noun:animal} needs food.
    This is the official {noun:thing} of {poss} {noun:org}.
    The {nouns:thing} range from {adj:size} to {adj:size}.
    What does the term "{noun:animal}" mean?
    {poss} {noun:family} is very understanding.
    {poss} {noun:topic} may reflect {poss} {noun:topic}.
`;
})(typeof window !== 'undefined' ? window : globalThis);
