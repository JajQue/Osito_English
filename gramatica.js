/* Osito English · frases para el repaso espaciado de gramática. Contenido original.
   Por cada tema: frase con hueco | respuesta | opciones incorrectas. No repiten las frases de la lección. */
const FRASES_GRAMATICA = {
/* ----- A1 ----- */
'saludos': `It is 8 in the morning. ___!|Good morning|Good night|Goodbye
You go to bed. You say: ___|Good night|Good morning|Hello
Here is your water. — ___!|Thank you|Please|Goodbye
Water, ___.|please|goodbye|hello
I go home now. ___!|Goodbye|Please|Hello`,
'yo-y-tu': `I ___ a teacher.|am|is|are
Ana is my friend. ___ is happy.|She|He|You
You ___ my teacher.|are|am|is
Luis ___ my friend.|is|am|are
Hello, Pedro! ___ are my friend.|You|He|I`,
'mi-dia': `I ___ time today.|have|has|am
I am not at work. I am in my ___.|house|water|time
You ___ food.|want|wants|are
I drink ___.|water|house|work
I have ___ friend.|a|am|have`,
'abecedario': `C - A - ___ spells «cat».|T|D|G
The ___ is yellow and hot.|sun|bed|dog
I sleep in my ___.|bed|sun|cat
D - O - ___ spells «dog».|G|J|T
An apple is ___.|red|bed|big dog`,
'sonidos-nuevos': `One, two, ___.|three|tree|this
I sit on a ___.|chair|hat|shoe
I call my friend on the ___.|phone|hat|chair
A ___ goes on your head.|hat|shoe|chair
___ is my house.|This|Think|Three`,
'numeros': `Four, five, ___.|six|seven|ten
Two and two is ___.|four|five|eight
Seven, eight, ___.|nine|six|ten
Three and four is ___.|seven|six|nine
A cat has ___ legs.|four|two|ten`,
'colores': `I have a ___.|blue chair|chair blue|blue a chair
Milk is ___.|white|black|green
She has two ___ cats.|black|blacks|a black
Coffee is ___.|brown|pink|blue
This is a ___.|green hat|hat green|green a hat`,
'orden': `___ tea in the morning.|I drink|Drink I|Drink
You ___ a letter.|read|eat|drink
I ___ this song. It is good!|like|eat|drink
Which is correct? ___|I eat an egg|Eat I an egg|An egg I eat
We ___ milk.|drink|read|book`,
'decir-no': `I ___ eat meat.|don't|not|no
I ___ not hungry.|am|do|don't
You ___ need a car.|don't|aren't|not
She is ___ here.|not|don't|no
I like tea, ___ I don't like coffee.|but|or|not`,
'mas-acciones': `I ___ in a big city.|live|play|need
It is cold. I ___ a hat.|need|live|know
You ___ my brother. His name is Luis.|know|go|play
I ___ my family very much.|love|come|go
Come ___, please.|here|play|see`,
'unir-ideas': `Do you want tea ___ coffee?|or|and|too
I have a dog ___ a cat.|and|or|but
She likes music. I like music ___.|too|and|or
I live ___ my sister.|with|or|too
I sleep ten hours. I am ___ happy.|very|with|or`,
'a-an': `I have ___ old book.|an|a|two
She has ___ bag.|a|an|and
He eats ___ orange.|an|a|some an
This is ___ window.|a|an|are
You have ___ idea!|an|a|am`,
'the': `I have a cat. ___ cat is black.|The|A|An
We cook in the ___.|kitchen|street|park
___ sun is hot today.|The|A|An
The children play ___ the park.|in|a|the
___ books are on my bed.|The|A|An`,
'plural': `I have three ___.|dogs|dog|a dog
Two ___ are in the room.|women|woman|womans
The ___ play in the park.|children|childs|child
One man, four ___.|men|mans|man
Many ___ live here.|people|person|peoples`,
'cerca-lejos': `___ shoes here are new.|These|This|That
___ house over there is big.|That|These|Those
___ is my cup, here.|This|These|Those
___ boys over there are my friends.|Those|This|That
These ___ my keys.|are|is|am`,
'como-es': `She lives in a ___.|small house|house small|small a house
My grandfather is ___. He is 80.|old|young|long
I have two ___ cars.|old|olds|an old
The tea is very ___. Wait!|hot|tall|young
He is a ___.|tall man|man tall|tall`,
'como-estas': `I ___ cold. I want a coffee.|am|have|do
She has no time today. She is ___.|busy|cold|ready
You are late. — I am ___.|sorry|sure|fine
He ___ angry with me.|is|has|does
I am ___. I need a doctor.|sick|ready|fine`,
'como-lo-haces': `I ___ in the morning.|always read|read always|always am read
He doesn't like meat. He ___ eats it.|never|always|often
The bus is very ___. Hold on!|fast|slowly|late at
You walk ___. Come on!|slowly|always|never
I get up at five. I get up ___.|early|late|never`,
'mucho-poco': `How ___ water do you want?|much|many|some of
I have ___ friends at school.|many|much|every
I read ___ day.|every|all|many
I am hungry. I want ___ food.|more|many|every
You and I have the ___ name!|same|only|every`,
'it-we-they': `My dog is small. ___ is black.|It|They|We
Ana and I ___ sisters.|are|is|am
Luis and Pedro are here. ___ are ready.|They|He|We
You and I are friends. ___ are happy.|We|They|It
It ___ a big city.|is|are|am`,
'de-quien': `Maria is here. This is ___ bag.|her|his|their
Pedro has a son. ___ son is five.|His|Her|Our
We live here. This is ___ house.|our|their|her
They have a dog. ___ dog is old.|Their|His|Our
My ___ is Ana.|name|son|baby is`,
'me-him-us': `She is my friend. I like ___.|her|she|hers
We are here! Wait for ___.|us|we|our
Luis is late. Call ___.|him|he|his
These are my keys. Give ___ to me.|them|they|their
Can you help ___? I am tired.|me|I|my`,
'alguien-nadie': `___ is at the door.|Someone|Something|Nothing
I am hungry. I want to eat ___.|something|someone|nobody
The house is empty. ___ is here.|Nobody|Everyone|Someone
This phone is not yours. It is ___.|mine|my|me
___ is your teacher?|Who|Something|Mine`,
'la-s': `My mother ___ in a school.|works|work|working
He ___ to school by bus.|goes|go|gos
Ana ___ two brothers.|has|have|haves
My cat ___ milk.|likes|like|liking
They ___ in Quito.|live|lives|living`,
'rutina': `I ___ at six every day.|get up|gets up|getting up
My father ___ breakfast on Sunday.|cooks|cook|cooking
We sleep at ___.|night|morning|dinner
I eat ___ at seven in the morning.|breakfast|dinner|night
She ___ English every day.|studies|study|studys`,
'doesnt': `He ___ eat fish.|doesn't|don't|isn't
She doesn't ___ Spanish.|speak|speaks|speaking
We ___ have a car.|don't|doesn't|aren't
My phone doesn't ___.|work|works|working
It ___ open. It is broken.|doesn't|don't|not`,
'ahora-mismo': `Be quiet! The baby ___.|is sleeping|sleeps|sleep
I ___ dinner now.|am cooking|cook|cooking
Look! They ___ football.|are playing|plays|is playing
She is ___ TV right now.|watching|watch|watches
What are you ___?|doing|do|does`,
'preguntas-be': `___ they your friends?|Are|Is|Do
___ is the park?|Where|What|Who
___ she a doctor?|Is|Are|Does
___ are you? — I am fine.|How|What|Where
Where ___ your brothers?|are|is|do`,
'preguntas-do': `___ your sister speak English?|Does|Do|Is
___ do you go to school? — At seven.|When|Why|Which
Does he ___ in Quito?|live|lives|living
How ___ cats do you have?|many|much|more
___ are you sad? — Because I am tired.|Why|When|Which`,
'respuestas': `Does he work here? — Yes, he ___.|does|do|is
Are they ready? — Yes, they ___.|are|do|is
Can she swim? — No, she ___.|can't|doesn't|isn't
Do you have a pen? — No, I ___.|don't|am not|can
This book is ___ you.|for|at|about`,
'conocer': `___ old are you?|How|What|Who
I ___ thirty years old.|am|have|is
___ is your phone number?|What|How|Who
Do you ___ English?|speak|speaks|speaking
Where ___ you from?|are|do|is`,
/* ----- A2 ----- */
'was-were': `We ___ at the park last Sunday.|were|was|are
My coffee ___ cold.|was|were|did
___ you at home yesterday?|Were|Was|Did
I ___ born in May.|was|were|am
They ___ happy with the food.|weren't|wasn't|didn't`,
'pasado-ed': `She ___ TV last night.|watched|watch|watches
We ___ to music yesterday.|listened|listen|listening
He ___ his mother last week.|visited|visits|visiting
I ___ my homework an hour ago.|finished|finish|finishing
The bus ___ late this morning.|arrived|arrive|arriving`,
'irregulares': `I ___ a big dog in the street yesterday.|saw|see|seed
She ___ a cake for my birthday.|made|maked|makes
They ___ to the beach last summer.|went|goed|go
He ___ «hello» and left.|said|sayed|say
I ___ a letter from Ana yesterday.|got|get|getted`,
'did': `Did you ___ the milk?|bring|brought|brings
We ___ pay for the coffee.|didn't|weren't|wasn't
What time ___ they leave?|did|was|were
She didn't ___ my name.|forget|forgot|forgets
___ he find his phone?|Did|Was|Does he`,
'can-could': `My brother ___ drive a bus. It is his job.|can|cans|is can
When I was five, I ___ read.|couldn't|can't|am not
Can you ___ this song?|sing|sings|to sing
She could ___ very fast at school.|run|ran|running
We want to ___ English.|learn|learned|learns`,
'must': `The light is red. You ___ stop.|must|has to|are
He ___ wear a uniform.|has to|have to|must to
We must ___ quiet here.|be|are|to be
I ___ get up early tomorrow.|have to|has to|must to
Turn ___ here, please.|left|must|rule`,
'should': `You look tired. You ___ rest.|should|shouldn't|are
You ___ smoke. It is bad for you.|shouldn't|should|aren't
She should ___ to the doctor.|go|goes|to go
Can you give me some ___?|advice|advices|an advice
Exercise is good. It keeps you ___.|healthy|problem|medicine`,
'permiso': `___ I use your phone, please?|May|Am|Would
___ you open the window, please?|Would|May|Might to
Take a coat. It ___ rain.|might|would|lets
Let me ___ you.|help|to help|helping
Can I ___ your bike for a day?|borrow|enter|sit`,
'lugar': `The shoes are ___ the bed. I can't see them.|under|on|between
The bank is ___ the park and the school.|between|inside|on
It is raining. Come ___!|inside|outside|under
There is a cup ___ the table.|on|between|inside
We live ___ the beach. We can walk there.|near|behind to|out`,
'tiempo': `The class starts ___ nine.|at|on|in
My birthday is ___ May.|in|on|at
See you ___ Monday.|on|in|at
We rest ___ the weekend.|on|in|between
I study ___ the evening.|in|on|at`,
'movimiento': `She walked ___ the shop and bought milk.|into|out of|down
The cat ran ___ the box and hid.|into|up|away
Take your hands ___ your pockets.|out of|into|across
We swam ___ the river.|across|up of|away
Go ___ the stairs to the second floor.|up|away|into`,
'antes-despues': `Wash your hands ___ you eat.|before|until|since
I wait here ___ six.|until|since|during
Don't use your phone ___ the film.|during|until|since
He has lived here ___ 2010.|since|until|during
It is ten and she is ___ sleeping.|still|already to|soon`,
'mas-que': `My bag is ___ than yours.|bigger|big|more big
A plane is ___ than a car.|faster|fast|more fast
She is two years older ___ me.|than|that|as
This phone is ___ than that one: only $50.|cheaper|cheap|expensive
Today is ___ than yesterday.|colder|cold|more cold`,
'more-than': `English is ___ than Chinese for me.|easier|easy|more easy
This chair is ___ comfortable than that one.|more|most|much
The book is more ___ than the film.|interesting|interest|interestinger
This test is ___ difficult. I finished in five minutes!|less|more|much
Please be ___. The baby is sleeping.|quiet|popular|dangerous`,
'el-mas': `This is the ___ pizza in the city.|best|better|good
Mount Everest is the ___ mountain in the world.|highest|higher|high
It was the ___ day of my life. I lost everything.|worst|worse|bad
She is the most ___ person I know.|interesting|interestinger|interest
My cooking is ___ than yours. Sorry!|better|best|good`,
'igual-que': `My sister is as tall ___ me.|as|than|like as
Your idea is ___ from mine.|different|same|similar
There isn't ___ milk for two.|enough|both|each
___ my parents are teachers.|Both|Each|Almost
I am not as fast ___ you.|as|than|that`,
'en-orden': `___, open the box. Then read the paper.|First|Finally|So
I missed the bus, ___ I walked.|so|also|next
He speaks English. He ___ speaks French.|also|then|first
We ate, and ___ we went home.|then|so that|example
After two hours, we ___ arrived.|finally|first|next`,
'if': `___ you are hungry, eat something.|If|Unless|So
If it ___, we stay at home.|rains|rain|rained
I walk to work ___ it rains. Then I take the bus.|unless|if|because
What ___ if you press this button?|happens|happen|happening
If you ___ tired, go to bed.|are|is|will`,
'aunque': `___ he was tired, he finished the work.|Although|While|Except
I listen to music ___ I cook.|while|except|without
She left ___ saying goodbye.|without|although|while
I like all fruit ___ bananas.|except|although|even
I don't want tea. I want water ___.|instead|although|while`,
'opinion': `I think you are right. I ___ with you.|agree|am agree|mean
What does this word ___?|mean|means|meaning
In my ___, the film was bad.|opinion|reason|true
Can you ___ it again? I don't understand.|explain|agree|believe
It is ___ that fish live in water.|true|false|reason`,
/* ----- B1 ----- */
'will': `Don't worry, I ___ carry your bag.|will|am|do
I promise I ___ tell anyone.|won't|don't|am not
___ you be here tomorrow?|Will|Do|Are
Perhaps she ___ call later.|will|is|does
I hope he ___ the job.|will get|gets to|getting`,
'going-to': `Look at the clouds! It ___ rain.|is going to|will to|goes to
We ___ visit Peru next summer. We have the tickets.|are going to|going to|will going to
What are you ___ do tonight?|going to|will|go to
She is going to ___ a new house.|buy|buys|buying
I ___ going to travel by bus.|am not|don't|won't`,
'fechas-futuras': `We ___ Ana tonight at eight.|are meeting|meet to|meeting
Christmas is ___ December.|in|on|at
I ___ working tomorrow. It is a holiday.|am not|don't|won't
It snows a lot in ___.|winter|birthday|tonight
What are you doing ___ your birthday?|on|in|at the`,
'predicciones': `I don't think it ___ snow this year.|will|is|going
Look out! You ___ fall!|are going to|will to|go to
Children ___ fast.|grow|grows|growing to
She will ___ win. She is the best.|definitely|possible|chance
It is ___ to live without water.|impossible|definitely|become`,
'is-made': `Cheese ___ from milk.|is made|makes|is making
Spanish ___ in many countries.|is spoken|speaks|is speaking
These toys ___ in a small factory.|are made|is made|make
A pen is used ___ writing.|for|of|by
Coffee is ___ in this shop.|sold|sell|selling`,
'was-built': `This house ___ in 1950.|was built|is build|built was
The windows ___ by the storm.|were broken|was broken|broke
My bike ___ last night.|was stolen|stole|is stealing
The pictures ___ by my sister.|were taken|took|was taken
Who ___ the telephone invented by?|was|did|were`,
'by': `The song was written ___ a famous singer.|by|of|from by
My shirt is made of ___.|cotton|machine|glass maker
The cake was ___ by my grandmother.|made|make|making
This ring is made of ___.|gold|leather by|goldly
Bottles are made of glass ___ plastic.|or|by|for`,
'noticias': `Two men ___ by the police last night.|were arrested|arrested|was arrested
Nobody ___ in the accident.|was hurt|hurt was|were hurting
The fire ___ at midnight.|was reported|reported|is report
Ten people ___ from the building.|were rescued|rescued|was rescued
Many houses were ___ by the water.|damaged|damage|damaging`,
'siempre-verdad': `If you mix blue and yellow, you ___ green.|get|got|will got
Water ___ at 100 degrees.|boils|boil|is boil
If you don't eat, you ___ hungry.|get|got|getting
Ice ___ if you leave it in the sun.|melts|melt|melted
Plants die if they ___ water.|don't get|won't get|didn't got`,
'si-puede-pasar': `If you don't hurry, you ___ the train.|will miss|missed|miss will
If she ___ the exam, she will be very happy.|passes|will pass|passed
We ___ go out if it stops raining.|will|would|did
If I see him, I ___ him.|will tell|told|tell will
What will you do if you ___ the bus?|miss|will miss|missed`,
'imaginar': `If I ___ you, I would say sorry.|were|am|will be
If we had more money, we ___ a bigger house.|would buy|will buy|bought
What would you do if you ___ the lottery?|won|win|will win
She would travel if she ___ time.|had|has|will have
If he knew the answer, he ___ us.|would tell|will tell|told`,
'a-menos-que': `Take a map in ___ you get lost.|case|unless|condition
You can use my car as ___ as you are careful.|long|far|soon
Study now; ___ you will fail.|otherwise|unless|provided
I will come unless I ___ sick.|am|will be|was
It ___ on the price.|depends|depend|is depend`,
'deducir': `The lights are off. They ___ be at home.|can't|must|should to
She has three cars. She ___ be rich.|must|can't|mustn't
I'm not sure. He ___ be at work.|might|must to|can't
Is that Ana? No, it ___ be Ana. She is in Peru.|can't|must|might
There is no ___ about it. It is true.|doubt|clue|guess`,
'tuve-que': `The bus didn't come, so we ___ walk.|had to|must|have to
You ___ to park here. Look at the sign!|are not allowed|don't allow|not allowed
Did you ___ work last Sunday?|have to|had to|must
It was free. We ___ pay.|didn't have to|hadn't to|mustn't
Smoking is ___ in the hospital.|forbidden|allowed|necessary`,
'sugerir': `It's late. We ___ go now.|had better|better had|had best to
Let's ___ a taxi.|take|to take|taking
You ought ___ see a doctor.|to|—|for
I ___ the soup. It is delicious.|recommend|avoid|warn
Why don't we ___ to the cinema?|go|going|to go`,
'ser-capaz': `One day I will ___ speak English well.|be able to|can|able to
The door was stuck, but he ___ open it.|managed to|manages|could to
She has ___ a lot since last year.|improved|improve|improving
If you ___ every day, you will learn.|practice|practiced|will practice
They weren't ___ to find the hotel.|able|can|manage`,
'phrasal-casa': `It's hot. Take ___ your coat.|off|on|up
It's dark. Can you turn ___ the light?|on|off|down
Please ___ your toys from the floor.|pick up|sit down|put on
The bus was full, so we had to ___.|stand up|turn on|take off
It's cold outside. Put ___ your hat.|on|off|up`,
'phrasal-movimiento': `She went to Spain and never ___.|came back|got in|set off
Hello! Please ___ and have a seat.|come in|go away|get out
The dog ___ when it heard the noise.|ran away|came in|moved in
We ___ on Friday nights: dinner or the cinema.|go out|get in|move in
They bought a house and ___ last week.|moved in|came back|got out`,
'phrasal-personas': `Can you ___ my cat this weekend?|look after|find out|hang up
I don't know the answer, but I will ___.|find out|grow up|give up
He was angry and ___ the phone.|hung up|looked for|went on
I ___ in a small town.|grew up|gave up|got along
Do you ___ with your boss?|get along|look for|find out`,
'phrasal-trabajo': `Please ___ this form with your name.|fill in|run out|put off
The meeting was ___ until Monday.|put off|filled in|checked in
We've ___ of paper. Buy some, please.|run out|worked out|set up
Let me ___ your phone number.|write down|carry on|check in
You must ___ at the airport two hours early.|check in|deal with|run out`,
'say-tell': `She ___ me her name.|told|said|says
He ___ that he was hungry.|said|told|tell
They told us they ___ lost.|were|are|be
Don't ___ lies.|tell|say|speak
He said he ___ like fish.|didn't|doesn't to|not`,
'preguntas-contadas': `She asked me where the bank ___.|was|is it|was it
He asked ___ I spoke English.|if|that|did
They asked what time it ___.|was|is it|did
I wonder where she ___.|is|is she|does
He asked me why I ___ late.|was|was I|did`,
'ordenes-contadas': `The doctor told him ___ smoking.|to stop|stop|stopping
She asked me ___ the door.|to close|close|that close
He told us not ___ late.|to be|be|being
They ___ me to their wedding.|invited|said|refused
Please ___ me to buy milk.|remind|remember|thank`,
'tiempo-contado': `He said he would call me the ___ day.|next|tomorrow|last
She said she had seen him the day ___.|before|yesterday|ago
They told me they were tired ___ day.|that|today|this
We were eating when, ___, the lights went out.|suddenly|recently|previous
It took years, but ___ she became a doctor.|eventually|suddenly|the day before`,
/* ----- B2 ----- */
'have-done': `Have you ever ___ sushi?|eaten|ate|eat
I ___ this film three times.|have seen|saw have|am seen
He ___ finished his homework yet.|hasn't|didn't|isn't
We have ___ arrived. The bags are still in the car.|just|yet|ever
She has ___ to London twice.|been|be|was`,
'for-since': `I have known her ___ ten years.|for|since|ago
He has been ill ___ Friday.|since|for|from
How long ___ you had this car?|have|did|are
We ___ here since 2015.|have lived|live|lived have
I haven't eaten ___ this morning.|since|for|during`,
'had-done': `When we got there, the film ___.|had started|has started|starts
She was sad because she ___ her keys.|had lost|has lost|loses
By the time he arrived, we ___ dinner.|had finished|have finished|finish
I didn't go because I ___ already seen it.|had|have|was
He realized he ___ his wallet at home.|had left|has left|leaves`,
'will-have': `By 2030, they ___ the new bridge.|will have built|will built|have build
I'm tired. I ___ all day.|have been working|am work|will have work
How long have you ___ here?|been waiting|be waiting|waited been
By June, she ___ here for a year.|will have lived|will lived|has live
It ___ raining since last night.|has been|is|was been`,
'habria': `If you had called me, I ___ helped you.|would have|will have|had
If she ___ earlier, she would have caught the bus.|had left|left has|would leave
You ___ have told me! Now it's too late.|should|will|must to
They would have won if they ___ harder.|had tried|try|would try
I'm sorry. I ___ have said that.|shouldn't|mustn't to|don't`,
'ojala': `I wish I ___ speak five languages.|could|can|will
It's raining. I wish it ___ sunny.|were|is|will be
I wish I ___ that cake. I feel sick.|hadn't eaten|didn't ate|don't eat
If only we ___ a map with us now!|had|have|will have
She wishes she ___ so far away.|didn't live|doesn't live|won't live`,
'mezclados': `If I had studied medicine, I ___ a doctor now.|would be|will be|had been
If he were more careful, he ___ broken it.|wouldn't have|won't have|didn't
What ___ we don't find a hotel?|if|even|only
I wouldn't go even ___ you paid me.|if|though if|what
If we had taken the map, we ___ be lost now.|wouldn't|won't|hadn't`,
'formales': `___ you have any questions, please contact us.|Should|Would|Do
___ I known about the problem, I would have helped.|Had|Have|If had
___ I in your position, I would accept.|Were|Was if|Am
Please do not ___ to call us.|hesitate|require|inquire
Should you ___ further help, write to us.|need|needs|needed`,
'pasiva-modales': `This medicine must ___ twice a day.|be taken|take|be took
The report should ___ by Friday.|be finished|finish|be finish
The mountains can ___ from here.|be seen|see|be saw
The meeting may ___ .|be cancelled|cancel|being cancelled
Your order will ___ tomorrow.|be delivered|deliver|be deliver`,
'mandar-a-hacer': `I don't cut my own hair. I ___ it cut.|have|do|make
We ___ our roof repaired last month.|had|did|were
She is having her kitchen ___.|painted|paint|painting
You should have your eyes ___.|checked|check|checking
He had his phone ___ at the shop.|fixed|fix|fixing`,
'se-dice': `It ___ that the house is very old.|is said|says|said is
He ___ to be the richest man in town.|is believed|believes|is believing
You are ___ to wear a helmet.|supposed|suppose|supposing
___ to my doctor, I should rest.|According|Agree|Considered
She ___ considered a great writer.|is|has|does`,
'get-pasiva': `A new school is ___ in my street.|being built|been built|building
We took the wrong bus and ___ lost.|got|did|had
How often do you get ___?|paid|pay|paying
They are ___ married in June.|getting|doing|making
The lift is being ___. Use the stairs.|repaired|repair|repairing`,
'modismos-diarios': `This exercise is easy. It's a piece of ___.|cake|bread|cheese
I'm not going out. I feel under the ___.|weather|table|rain
He told a joke to break the ___.|ice|glass|door
That car must cost a ___.|fortune|weather|blue moon
We rarely see her: once in a blue ___.|moon|sun|sky`,
'sentimientos': `The lesson was long and ___.|boring|bored|bore
I am ___ about the trip. I can't wait!|excited|exciting|excite
The map was ___ . We got lost.|confusing|confused|confuse
She was ___ with her low grade.|disappointed|disappointing|disappoint
He is proud ___ his daughter.|of|with|for`,
'van-juntas': `You should ___ a break.|take|do|make to
Could you ___ me a favor?|do|make|take
I need to ___ a decision today.|make|do|take place
The concert will ___ place in the park.|take|make|do
Children must ___ their homework.|do|make|take`,
'formar-palabras': `Be careful! That was a ___ mistake.|careless|careful|carely
Only one child got a prize. It was ___.|unfair|disfair|fairless
Thank you. This map is very ___.|useful|useless|usely
We don't think the same. We ___.|disagree|unagree|agreeless
I will never forget her ___.|kindness|kindful|unkind`,
'contraste': `___ being tired, she went to the party.|Despite|Although|Even though
___ it was raining, they played outside.|Even though|Despite|In spite of
He is tall, ___ his brother is short.|whereas|despite|rather
In ___ of the noise, I slept well.|spite|despite|though
___ her sister, Ana hates coffee.|Unlike|Whereas|Although`,
'causa-resultado': `The road was closed ___ the snow.|because of|because|therefore
It rained all night. ___, the river rose.|As a result|Due to|Thanks to
The delay was ___ a technical problem.|due to|therefore|consequently
I had no money; ___, I walked home.|therefore|because of|owing to
___ your help, we finished early.|Thanks to|As a result|Thus`,
'sumar-ordenar': `The hotel is cheap. ___, it is near the beach.|Moreover|Lastly of|As well
He plays the piano as ___ as the guitar.|well|good|much
I can't go. ___, I don't like parties.|Besides|In conclusion|Secondly
___, let me thank everyone for coming. Then we will start.|Firstly|Lastly|Besides
In ___, the plan was a success.|conclusion|addition of|secondly`,
'proposito': `She left early ___ to catch the train.|in order|so that|such as
Write it down ___ you don't forget.|so that|in order to|such as
I love cold countries, ___ Norway.|such as|so that|in fact
He looks young, but ___ he is fifty.|actually|for instance|so as to
He is my mother's brother. In ___ words, my uncle.|other|another|others`,
/* ----- C1 ----- */
'inversion': `Seldom ___ such a beautiful place.|have I seen|I have seen|I saw
Not only ___ late, but he also forgot the tickets.|was he|he was|he were
No sooner had we sat down ___ the phone rang.|than|when|that
Under no circumstances ___ open this door.|should you|you should|you must
Hardly ___ arrived when it started to rain.|had we|we had|have we`,
'resaltar': `___ I love about this city is the food.|What|That|Which
It was in Paris ___ they met.|that|what|which
___ I want is a quiet weekend.|All|Which|That
The reason ___ I'm calling is to say sorry.|why|what|which for
It ___ my brother who broke the window.|was|were|did`,
'enfasis': `It was ___ good that I read it twice.|so|such|very
They are ___ nice people.|such|so|such a
I ___ believe you. Honestly!|do|am|so
She is by ___ the best player.|far|much|long
I'm not tired at ___.|all|once|least that`,
'acortar': `___ the letter, she began to cry.|Having read|Have read|Had read
___ from the plane, the city looks tiny.|Seen|Seeing|Saw
Not ___ what to say, he kept quiet.|knowing|known|knew
___ by the noise, the baby is awake.|Judging|Judged|Judge
Generally ___, cats are quiet animals.|speaking|spoken|speak`,
'modismos-trabajo': `We've done enough. Let's call it a ___.|day|night off|week
The plan failed. We are back to square ___.|one|zero|two
Do it properly. Don't cut ___.|corners|ropes|pages
She is new, but she is learning the ___.|ropes|corners|boxes
We need new ideas. Think outside the ___.|box|page|square`,
'modismos-gente': `He was nervous before the wedding. He got cold ___.|feet|hands|eyes
We argue a lot. We never see eye to ___.|eye|face|hand
That noise gets on my ___.|nerves|legs|feet
Don't worry, he is only pulling your ___.|leg|hand|heart
They ___ it off the first time they met.|hit|made|took`,
'modismos-tiempo': `The hospital is open around the ___.|clock|hour|day
Save some money for a ___ day.|rainy|cold|black
We arrived in the ___ of time.|nick|end|long run
With this salary it's hard to make ends ___.|meet|join|pay
For the time ___, I'm staying with my sister.|being|be|been`,
'frases-naturales': `You didn't sleep? ___ wonder you are tired!|No|Not|Any
I forgot your book. — ___ mind.|Never|No|Don't
By the ___, did you call Ana?|way|road|fact
She made the cake from ___.|scratch|zero|nothing to
He moved to Canada for ___.|good|ever good|well`,
'formal': `We regret to ___ you that the store is closed.|inform|say|tell to
Tickets may be ___ online.|purchased|bought up|got
The ceremony will ___ at noon.|commence|kick off|get going
Please ___ the form at reception.|obtain|get hold|grab
Our staff will be happy to ___ you.|assist|give a hand|sort`,
'suavizar': `Young children ___ to get tired quickly.|tend|are tend|tending
She ___ to be right.|appears|is appear|appearing
It is ___ the best film of the year.|arguably|argue|roughly
There were ___ 200 people there.|roughly|arguably|apparently of
To some ___, I understand his decision.|extent|general|point of`,
'no-repetir': `I have a cat and a dog. The ___ barks a lot.|latter|former|later
The steps are as ___: open, press, close.|follows|follow|following
Bring two things, ___ a pen and paper.|namely|likewise|former
He thanked us, and we did ___.|likewise|namely|respectively
Ana and Leo are 8 and 10 ___.|respectively|namely|similarly`,
'escribir': `Start a new ___ for each new idea.|paragraph|audience|tone
This is only a first ___; I will improve it.|draft|summary of|statement
A ___ tells the main ideas in a few words.|summary|paragraph|tone
Think about your ___: who will read this?|audience|outline|draft
Make an ___ before you write: list your main points.|outline|introduction of|argue`,
'solia': `I ___ to have long hair, but now it's short.|used|use|am used
She isn't used to ___ on the left.|driving|drive|drove
You'll soon ___ used to the cold.|get|be get|do
Did you ___ to play here as a child?|use|used|using
He ___ longer works for us.|no|not|any`,
'pasado-o-perfecto': `I ___ my keys. I can't get in!|have lost|lost ago|was losing
When ___ you buy that car?|did|have|has
We ___ to Peru in 2018.|went|have gone|have been
This is the best soup I ___ ever eaten.|have|did|was
She ___ here since January.|has worked|worked|works`,
'iba-a': `I was ___ to call you when you rang.|about|going|bound
The plane is ___ to land at 6:30.|due|meant for|verge
We ___ going to go out, but it rained.|were|are|did
He never studies. He is ___ to fail.|bound|about of|postpone
I'm sorry, I didn't ___ to hurt you.|mean|meant|bound`,
'estados': `I ___ what you mean now.|understand|am understanding|understanding
This book ___ to my sister.|belongs|is belonging|belong
She ___ tea to coffee.|prefers|is preferring|prefer
They ___ three houses.|own|are owning|owns
The job ___ working at night.|involves|is involving|involve`,
'conceder': `It was a useful, ___ long, meeting.|albeit|despite|even so
The hotel was noisy. ___, we slept well.|Nonetheless|Albeit|Much as
___ as I respect him, I can't agree.|Much|Even|However
___, I made some mistakes, but I learned.|Admittedly|Albeit|Notwithstanding of
It's risky. Even ___, I want to try.|so|though|if`,
'limites': `As ___ as I'm concerned, the case is closed.|far|long|much
___ from the rain, it was a perfect day.|Apart|Except|Other
Everyone is welcome, ___ of age.|regardless|instead|other
You can go on ___ that you call me.|condition|event|case
In the ___ of a fire, use the stairs.|event|condition|regard`,
'resumir': `To ___ up, we need more time.|sum|short|whole
On the ___, I enjoyed the course.|whole|all|total
In a ___, the plan failed.|nutshell|essence of|whole
All in ___, it was a good trip.|all|total|whole
In ___, buy less and save more.|short|brief of|sum up`,
'opinar': `___, we had an umbrella when it rained.|Luckily|Sadly|Hopefully
___, the old man died last night.|Sadly|Luckily|Hopefully
___, we will finish by Friday, if all goes well.|Hopefully|Sadly|Surprisingly
He never studied. ___, he got the best grade!|Surprisingly|Obviously|Basically
___, I didn't like it, to tell you the truth.|Honestly|Hopefully|Luckily`
};
