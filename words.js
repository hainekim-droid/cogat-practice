/* Word bank for the verbal test.
   ANALOGY: each line is  first > second > four wrong answers.  All lines in a group share one relationship.
   GROUPS:  words that belong | words that are close but do not belong.
   SENTENCES: sentence | answer | four wrong answers.  "..." separates the words for two blanks. */
const WORDS = {
  ANALOGY: {
    baby: { d: [1, 2], why: 'a young one and the animal it grows into', t: `
kitten>cat>whisker,purr,puppy,mouse
foal>horse>saddle,stable,hoof,barn
cygnet>swan>lake,feather,neck,nest
gosling>goose>egg,pond,beak,flock
fawn>deer>antler,forest,hoof,hunter
joey>kangaroo>pouch,jump,Australia,tail
tadpole>frog>pond,egg,swim,lily pad
caterpillar>butterfly>leaf,cocoon,garden,crawl
lamb>sheep>wool,farm,shepherd,fence
kid>goat>horn,cheese,beard,farm
piglet>pig>mud,sty,snout,farmer
owlet>owl>night,hoot,tree,wing
eaglet>eagle>sky,nest,claw,cliff
duckling>duck>quack,pond,web,feather` },
    group: { d: [2, 3], why: 'one member and the name for a whole group of them', t: `
wolf>pack>howl,den,fur,forest
lion>pride>mane,roar,jungle,cub
bee>swarm>honey,sting,buzz,flower
fish>school>water,fin,tank,hook
cow>herd>milk,barn,grass,farmer
singer>choir>song,voice,stage,microphone
soldier>army>uniform,battle,medal,fort
ship>fleet>ocean,captain,anchor,harbor
star>constellation>night,telescope,moon,bright
actor>cast>stage,script,costume,audience
player>team>ball,coach,field,trophy
sailor>crew>ship,anchor,ocean,rope
goose>flock>wing,pond,feather,egg
island>archipelago>beach,ocean,palm tree,boat` },
    tool: { d: [1, 2], why: 'a worker and a tool that worker uses', t: `
carpenter>saw>wood,house,table,forest
painter>brush>picture,museum,color,frame
surgeon>scalpel>hospital,patient,nurse,cure
gardener>hoe>flower,soil,seed,yard
astronomer>telescope>star,night,planet,space
tailor>needle>shirt,customer,cloth,button
lumberjack>axe>tree,forest,log,cabin
photographer>camera>smile,wedding,album,picture
chef>whisk>restaurant,recipe,dinner,menu
dentist>drill>tooth,cavity,smile,patient
conductor>baton>orchestra,concert,music,violin
sculptor>chisel>statue,museum,marble,art` },
    place: { d: [1, 3], why: 'a worker and the place where that person works', t: `
judge>courtroom>gavel,law,robe,lawyer
chef>kitchen>apron,recipe,dinner,knife
pilot>cockpit>wings,uniform,cloud,passenger
scientist>laboratory>experiment,microscope,theory,coat
actor>stage>costume,script,movie star,applause
farmer>field>tractor,corn,harvest,overalls
miner>tunnel>coal,helmet,pickaxe,gold
teacher>classroom>lesson,homework,student,chalk
pharmacist>drugstore>medicine,prescription,pill,doctor
blacksmith>forge>hammer,horseshoe,iron,anvil
librarian>library>book,shelf,reader,quiet
waiter>restaurant>menu,tray,tip,apron` },
    part: { d: [1, 3], why: 'a part and the whole thing it belongs to', t: `
petal>flower>bee,smell,garden,vase
spoke>wheel>road,spin,round,travel
rung>ladder>climb,roof,tall,painter
page>book>read,author,library,shelf
key>piano>music,song,lock,concert
link>chain>metal,heavy,lock,strong
brick>wall>clay,red,builder,mortar
scene>play>actor,curtain,theater,ticket
verse>poem>poet,rhyme,write,feeling
sail>sailboat>wind,ocean,captain,harbor
toe>foot>shoe,walk,sock,nail
wick>candle>flame,light,birthday,melt
crust>pie>bake,sweet,oven,fork
stanza>poem>write,poet,rhyme,paper
letter>word>mailbox,stamp,pencil,envelope
minute>hour>clock,watch,early,late` },
    stronger: { d: [2, 4], why: 'a word and a much stronger word for the same idea', t: `
warm>scorching>cool,sunny,summer,mild
cool>freezing>warm,mild,winter,fan
big>enormous>small,wide,size,little
angry>furious>calm,upset,annoyed,sorry
tired>exhausted>rested,sleepy,bed,awake
hungry>starving>full,food,snack,thirsty
scared>terrified>brave,nervous,monster,safe
wet>drenched>dry,damp,rain,water
funny>hilarious>serious,joke,silly,clown
old>ancient>new,aged,grandparent,young
dirty>filthy>clean,dusty,soap,mud
happy>overjoyed>sad,pleased,smile,content
interesting>fascinating>boring,book,curious,dull
breeze>gale>calm,air,kite,fan
drizzle>downpour>cloud,umbrella,sprinkle,puddle
tap>pound>touch,finger,pat,water
sip>gulp>taste,cup,straw,thirsty
like>adore>dislike,friend,enjoy,similar
bright>dazzling>dim,sun,lamp,dark
sad>heartbroken>gloomy,cry,cheerful,unhappy` },
    opposite: { d: [2, 4], why: 'two words with opposite meanings', t: `
generous>selfish>kind,giving,rich,gift
ancient>modern>old,history,ruin,antique
expand>shrink>grow,stretch,balloon,widen
victory>defeat>win,trophy,contest,triumph
arrive>depart>come,airport,travel,reach
scarce>plentiful>rare,few,missing,hidden
permanent>temporary>lasting,marker,steady,forever
shallow>deep>pool,wide,narrow,water
guilty>innocent>crime,ashamed,judge,sorry
borrow>lend>library,take,keep,own
accept>refuse>receive,agree,gift,approve
flexible>rigid>bendy,rubber,stretchy,soft
create>destroy>invent,artist,build,imagine
admit>deny>confess,enter,truth,allow
humble>boastful>modest,quiet,shy,polite
visible>hidden>clear,eyes,seen,glass
reward>punishment>prize,medal,earn,gift
combine>separate>mix,join,recipe,blend
praise>criticize>compliment,admire,cheer,thank
cautious>reckless>careful,slow,safe,worried
begin>conclude>start,first,launch,open` },
    same: { d: [2, 4], why: 'two words that mean almost the same thing', t: `
courageous>brave>afraid,soldier,strong,rescue
assist>help>hurt,nurse,ask,follow
conceal>hide>show,costume,secret,find
weary>tired>energetic,bed,strong,wake
peculiar>strange>normal,familiar,person,plain
purchase>buy>sell,store,money,price
vanish>disappear>appear,magician,smoke,ghost
sincere>honest>false,promise,polite,funny
error>mistake>correct,eraser,test,answer
rapid>fast>slow,river,runner,race
reply>answer>question,letter,ask,voice
gather>collect>scatter,crowd,basket,search
ordinary>common>unusual,order,boring,famous
fragile>delicate>sturdy,glass,broken,package
grateful>thankful>rude,gift,great,polite
silent>quiet>noisy,library,listen,whisper
observe>watch>ignore,scientist,eyes,clock
beneath>under>above,floor,beside,between
sufficient>enough>lacking,extra,amount,full
ascend>climb>descend,mountain,stairs,airplane` },
    home: { d: [1, 2], why: 'an animal and the home it lives in', t: `
bee>hive>honey,flower,sting,buzz
spider>web>fly,leg,silk,bite
beaver>lodge>teeth,tail,branch,log
rabbit>burrow>carrot,hop,ear,fur
horse>stable>saddle,race,hoof,hay
pig>sty>mud,bacon,snout,farmer
bird>nest>feather,worm,wing,sky
bear>den>fur,honey,claw,growl
chicken>coop>egg,rooster,feather,corn
bat>cave>night,wing,insect,vampire` },
    use: { d: [1, 3], why: 'an object and what it is used to do', t: `
scissors>cut>paper,sharp,handle,glue
shovel>dig>hole,dirt,garden,beach
needle>sew>thread,sharp,button,cloth
ruler>measure>inch,straight,wood,line
broom>sweep>dirt,floor,handle,kitchen
scale>weigh>heavy,number,bathroom,doctor
oven>bake>hot,bread,kitchen,timer
lamp>illuminate>bulb,dark,desk,shade
anchor>hold>ship,heavy,sea,sail
sponge>absorb>water,soft,sink,soap
hammer>pound>nail,heavy,toolbox,carpenter
magnet>attract>metal,iron,pole,refrigerator
kettle>boil>tea,steam,stove,hot
eraser>remove>pencil,mistake,rubber,write
microscope>magnify>cell,lens,scientist,tiny` },
    made: { d: [2, 3], why: 'a material and something made from it', t: `
wool>sweater>sheep,warm,shear,farm
milk>cheese>cow,white,drink,glass
clay>pottery>mud,wet,oven,shape
sand>glass>beach,desert,ocean,grain
rubber>tire>car,bounce,stretch,tree
grape>raisin>vine,purple,juicy,bunch
cucumber>pickle>green,vine,garden,crunchy
cocoa bean>chocolate>brown,tropics,sweet,tree
wheat>flour>farmer,field,golden,grain
silk>scarf>worm,soft,smooth,expensive
leather>belt>cow,tough,brown,buckle
wood pulp>paper>forest,sawmill,pencil,tree
corn>popcorn>yellow,husk,field,movie
cream>butter>cow,white,smooth,coffee` },
    measure: { d: [2, 4], why: 'something you measure and the tool that measures it', t: `
temperature>thermometer>hot,degree,weather,fever
weight>scale>heavy,pound,muscle,feather
speed>speedometer>fast,car,race,mile
angle>protractor>corner,triangle,degree,sharp
direction>compass>north,map,lost,road
time>stopwatch>minute,late,tomorrow,past
length>ruler>long,inch,width,distance
air pressure>barometer>storm,balloon,wind,sky
earthquake strength>seismograph>shaking,ground,damage,volcano
distance driven>odometer>road,mile,car,trip` },
    cause: { d: [3, 4], why: 'a cause and what it leads to', t: `
practice>improvement>coach,sport,effort,schedule
fire>smoke>match,wood,water,firefighter
joke>laughter>clown,comedian,story,riddle
virus>illness>doctor,tiny,medicine,germ
spark>fire>match,wood,water,candle
studying>knowledge>desk,school,library,pencil
rainfall>flood>cloud,umbrella,drought,sky
heat>melting>oven,ice cube,summer,thermometer
insult>anger>word,bully,name,compliment
exercise>fitness>gym,sneakers,treadmill,coach
mystery>curiosity>detective,clue,novel,secret
overeating>stomachache>food,dinner,fork,hunger` },
    covering: { d: [1, 2], why: 'an animal and what covers its body', t: `
fish>scales>gills,water,fins,swim
bird>feathers>wings,beak,nest,fly
bear>fur>claws,cave,honey,growl
porcupine>quills>forest,claws,rodent,paws
turtle>shell>slow,pond,egg,flippers
sheep>wool>lamb,farm,shepherd,grass
person>skin>hands,house,bones,blood` },
    maker: { d: [2, 4], why: 'a person and something that person creates', t: `
author>novel>library,reader,pencil,bookstore
sculptor>statue>chisel,museum,marble,hammer
composer>symphony>piano,orchestra,concert hall,musician
architect>blueprint>ruler,bricklayer,office,hard hat
poet>poem>pencil,feeling,reader,notebook
tailor>suit>needle,thread,customer,sewing machine
cartographer>map>explorer,compass,country,traveler
choreographer>dance>ballerina,stage,music,ballet shoes
playwright>script>theater,actor,curtain,audience
programmer>software>computer,keyboard,office,internet
weaver>cloth>loom,wool,thread,sheep
baker>bread>oven,flour,apron,yeast` },
    studies: { d: [3, 5], why: 'an expert and what that expert studies', t: `
astronomer>stars>telescope,night,observatory,rocket
geologist>rocks>hammers,lamps,climbers,backpacks
botanist>plants>greenhouses,microscopes,gardeners,raincoats
zoologist>animals>zoo,cages,safari,veterinarian
meteorologist>weather>meteors,umbrella,television,satellite
paleontologist>fossils>shovel,museum,desert,patients
archaeologist>artifacts>shovel,arches,tent,architects
entomologist>insects>nets,jars,words,elephants
linguist>languages>tongue,dictionary,pasta,teacher
historian>the past>library,the future,museum,professor
mathematician>numbers>calculator,chalkboard,pencil,classroom
cardiologist>hearts>cards,hospitals,stethoscopes,bones` },
    without: { d: [4, 5], why: 'a word for not having enough of something, and the thing that is missing', t: `
darkness>light>night,shadow,cave,fear
silence>sound>library,quiet,ear,sleep
poverty>money>poor,hunger,house,worker
drought>rain>desert,dust,heat,farmer
famine>food>hunger,famous,poor,sickness
ignorance>knowledge>rudeness,mistake,silence,school
loneliness>companionship>sadness,quiet,island,crying
baldness>hair>head,old age,hat,comb
boredom>excitement>yawning,waiting,sleep,classroom
dehydration>water>thirst,desert,sweat,heat
chaos>order>noise,crowd,confusion,storm
weakness>strength>illness,muscle,tiredness,small
cowardice>courage>fear,danger,running,lion
clumsiness>grace>falling,accident,dancer,shoes` },
    does: { d: [3, 5], why: 'a kind of person and what that person always does', t: `
liar>deceives>trusts,believes,confesses,listens
miser>hoards>donates,spends,shares,misses
coward>flees>rescues,challenges,fights,leads
rebel>disobeys>follows,agrees,obeys,copies
hermit>withdraws>gathers,visits,celebrates,invites
optimist>hopes>doubts,complains,despairs,sees
bully>threatens>protects,apologizes,befriends,comforts
wanderer>roams>settles,stays,waits,builds
tutor>instructs>learns,forgets,graduates,plays
spectator>watches>performs,competes,scores,referees` },
  },

  GROUPS: [
    [1, 'fruits', 'peach,plum,cherry,apple,banana,grape,pear', 'carrot,lettuce,potato,celery,onion,cabbage'],
    [1, 'tools for eating', 'fork,spoon,chopsticks,knife', 'plate,napkin,table,bowl,oven,recipe'],
    [1, 'insects', 'ant,beetle,moth,grasshopper,wasp,cricket,dragonfly', 'spider,worm,snail,hummingbird,web,scorpion'],
    [1, 'things you wear on your feet', 'boot,sandal,slipper,sneaker,moccasin,sock', 'glove,scarf,belt,mitten,bracelet,helmet'],
    [1, 'parts of a tree', 'trunk,branch,root,leaf,bark,twig', 'soil,nest,forest,grass,ladder,axe'],
    [1, 'musical instruments with strings', 'violin,guitar,harp,cello,banjo,ukulele', 'flute,drum,trumpet,tambourine,clarinet,xylophone'],
    [1, 'furniture to sit on', 'chair,bench,sofa,stool,recliner,rocker', 'table,lamp,shelf,rug,dresser,mirror'],
    [2, 'instruments you play by blowing', 'flute,trumpet,clarinet,tuba,saxophone,trombone,oboe', 'violin,drum,piano,cymbal,harp,guitar'],
    [2, 'baby animals', 'cub,foal,fawn,calf,gosling,joey,kitten', 'mare,rooster,goose,stallion,bull,herd'],
    [2, 'bodies of water', 'lake,river,ocean,pond,bay,stream,lagoon', 'island,bridge,beach,valley,boat,shore'],
    [2, 'buildings that people live in', 'house,apartment,cabin,cottage,mansion,igloo', 'bank,library,factory,museum,airport,barn'],
    [2, 'things that you read', 'novel,magazine,newspaper,letter,poem,comic book', 'pencil,library,author,movie,radio,painting'],
    [2, 'units of time', 'second,decade,hour,century,week,month', 'clock,birthday,early,watch,calendar,soon'],
    [2, 'things that give light', 'lantern,candle,flashlight,sun,torch,headlight', 'mirror,window,curtain,shadow,eyeglasses,switch'],
    [2, 'reptiles', 'snake,turtle,lizard,crocodile,gecko,iguana', 'frog,salamander,shark,penguin,toad,eel'],
    [2, 'mammals that live in the ocean', 'whale,dolphin,seal,walrus,porpoise,manatee', 'shark,octopus,penguin,tuna,jellyfish,sea turtle'],
    [4, 'birds that cannot fly', 'penguin,ostrich,emu,kiwi,dodo', 'eagle,parrot,owl,bat,swan,pelican'],
    [3, 'vegetables that grow underground', 'carrot,potato,beet,radish,turnip,parsnip', 'lettuce,pumpkin,corn,celery,cabbage,tomato'],
    [2, 'things made by people that fly', 'airplane,rocket,glider,helicopter,blimp,kite', 'robin,butterfly,bat,submarine,train,mosquito'],
    [2, 'people in a family', 'aunt,cousin,nephew,grandmother,uncle,niece', 'neighbor,classmate,teacher,friend,dentist,mayor'],
    [2, 'containers for liquid', 'pitcher,bottle,jug,canteen,mug,thermos', 'basket,envelope,wallet,birdcage,net,crate'],
    [3, 'words that mean "very big"', 'huge,enormous,gigantic,immense,colossal,massive', 'tiny,heavy,strong,loud,narrow,average'],
    [3, 'ways of moving fast on foot', 'sprint,dash,race,bolt,gallop,run', 'stroll,crawl,march,limp,tiptoe,swim'],
    [3, 'ways of walking slowly', 'stroll,saunter,amble,plod,trudge,shuffle', 'sprint,dash,leap,gallop,skate,rush'],
    [3, 'words for quiet talking', 'whisper,murmur,mumble,mutter', 'shout,shriek,listen,announce,cheer,bellow'],
    [3, 'words for being happy', 'joyful,cheerful,delighted,merry,glad,jolly', 'gloomy,calm,friendly,jealous,sleepy,polite'],
    [3, 'words that mean "to look"', 'stare,gaze,peek,glance,glimpse,peer', 'listen,chew,touch,whisper,grasp,sniff'],
    [3, 'tools for cutting', 'saw,scissors,axe,knife,razor,cleaver', 'hammer,wrench,pliers,shovel,screwdriver,glue'],
    [3, 'things that hold other things together', 'glue,tape,staple,nail,paper clip,screw', 'scissors,ruler,eraser,saw,paint,pencil'],
    [3, 'kinds of storms or wind', 'tornado,hurricane,blizzard,typhoon,cyclone,monsoon', 'earthquake,rainbow,volcano,avalanche,drought,sunrise'],
    [3, 'metals', 'copper,silver,iron,aluminum,tin,nickel,gold', 'diamond,marble,plastic,granite,rubber,ruby'],
    [3, 'precious stones', 'ruby,emerald,sapphire,diamond,topaz,opal', 'silver,necklace,gold,brick,crown,pebble'],
    [3, 'words for very loud sounds', 'blaring,deafening,thunderous,booming,earsplitting', 'silent,gentle,bright,hushed,rapid,distant'],
    [3, 'animals that are active at night', 'owl,bat,raccoon,firefly,opossum,moth', 'rooster,squirrel,eagle,butterfly,chicken,robin'],
    [3, 'people who perform', 'actor,singer,dancer,magician,comedian,juggler', 'audience,author,usher,plumber,ticket,farmer'],
    [4, 'words that name a group', 'flock,herd,swarm,pack,crowd,team,fleet', 'shepherd,captain,member,stadium,leader,lonely'],
    [4, 'feelings of fear', 'terror,dread,panic,fright,alarm,horror', 'anger,envy,pride,sorrow,courage,boredom'],
    [4, 'words for a very small amount', 'crumb,speck,drop,pinch,trace,dab', 'heap,bucket,load,pile,mountain,half'],
    [4, 'words that mean "to make bigger"', 'expand,enlarge,inflate,magnify,widen,increase', 'reduce,repair,trim,compress,measure,polish'],
    [4, 'words that mean "to stop or end"', 'cease,halt,quit,finish,conclude,discontinue', 'begin,delay,continue,hurry,repeat,launch'],
    [4, 'things that are cold', 'glacier,icicle,snowflake,iceberg,frost,sleet', 'waterfall,volcano,raindrop,campfire,ember,steam'],
    [4, 'words about being brave', 'bold,courageous,fearless,daring,heroic,valiant', 'timid,clever,gentle,honest,wealthy,weary'],
    [4, 'places where money or valuables are kept', 'bank,vault,safe,wallet,purse,treasury', 'mailbox,garage,pantry,banker,coin,closet'],
    [4, 'people who travel from place to place', 'explorer,pioneer,voyager,wanderer,nomad,adventurer', 'landlord,librarian,gardener,hermit,cashier,shopkeeper'],
    [4, 'words that mean "to confuse"', 'puzzle,baffle,bewilder,perplex,mystify,confound', 'explain,clarify,annoy,solve,teach,frighten'],
    [4, 'words for the highest point', 'summit,peak,crest,pinnacle,apex', 'valley,base,slope,canyon,cave,shore'],
    [5, 'words that mean "to say that something is true"', 'claim,assert,declare,insist,maintain', 'question,deny,wonder,doubt,ignore,request'],
    [5, 'words for things that do not last', 'temporary,brief,fleeting,momentary,passing', 'eternal,ancient,steady,permanent,endless,reliable'],
    [5, 'words about using few words', 'brief,concise,short,terse,compact', 'talkative,wordy,loud,lengthy,rude,chatty'],
    [5, 'words that mean "to make less strong or severe"', 'soften,ease,lessen,weaken,soothe,relieve', 'sharpen,worsen,strengthen,imitate,intensify,harden'],
    [5, 'words about being stubborn', 'obstinate,headstrong,unyielding,inflexible,willful', 'agreeable,flexible,curious,forgetful,obedient,cooperative'],
    [5, 'documents that prove something', 'receipt,passport,license,diploma,certificate,ticket', 'novel,recipe,newspaper,poem,postcard,diary'],
    [5, 'people who settle disagreements or make rulings', 'judge,referee,umpire,mediator,arbitrator', 'lawyer,athlete,witness,coach,spectator,criminal'],
    [5, 'words that mean "to give up or give in"', 'surrender,yield,submit,quit,concede', 'resist,persist,compete,insist,defend,attack'],
    [5, 'things that come before the main part', 'preface,introduction,overture,prologue,appetizer', 'conclusion,dessert,encore,intermission,sequel,epilogue'],
  ],

  SENTENCES: {
    2: `
Although the path was steep, the hikers ___ to the top.|climbed|refused,slept,fell,forgot
Maya forgot her umbrella, so she got ___ in the storm.|soaked|dry,warm,lost,early
The library is a place where people should speak ___.|softly|angrily,loudly,rudely,noisily
Because the ice was thin, it was ___ to skate on the pond.|dangerous|safe,polite,delicious,easy
The puppy was so ___ that it chewed through every shoe in the house.|destructive|sleepy,obedient,shy,quiet
Instead of arguing, the two friends decided to ___ the last cookie.|share|drop,bake,burn,lose
The desert gets very little rain, so most plants there need little ___.|water|sunlight,sand,air,heat
Leo saved his allowance for months because the bicycle was ___.|expensive|broken,free,cheap,small
The movie was so long that some people ___ before it ended.|left|arrived,clapped,began,paid
After the power went out, we used candles to ___ the room.|light|cool,clean,paint,lock
The tiny seed will ___ grow into a tall sunflower.|eventually|never,backward,yesterday,angrily
Grandpa's stories are never boring; in fact, they are ___.|exciting|dull,sleepy,short,sad
Please ___ your answers carefully before you hand in the test.|check|erase,hide,guess,forget
The baby stopped crying when her mother sang a ___ song.|soothing|frightening,noisy,broken,furious
We could not see the mountains because of the thick ___.|fog|sunshine,road,view,map
A good detective notices ___ that other people miss.|details|excuses,holidays,snacks,birthdays
The bridge was closed for repairs, so we took a different ___.|route|picture,nap,class,seat
Since the store was out of bread, we had to ___ dinner without it.|make|spill,refuse,steal,wash
Everyone laughed because the clown looked so ___.|silly|serious,tired,invisible,strict
The teacher repeated the directions so that no one would be ___.|confused|helpful,early,certain,proud
Snow is ___ in Hawaii except on the highest mountains.|rare|common,hot,sweet,loud
Ben is ___ of heights, so he will not ride the Ferris wheel.|afraid|fond,proud,sure,full
The kitten hid under the bed because the thunder ___ it.|frightened|fed,amused,washed,invited
Jada practiced the piano every day, and her playing steadily ___.|improved|worsened,stopped,shrank,vanished
We packed extra blankets because the nights in the mountains are ___.|chilly|sunny,noisy,short,crowded
The bakery smelled so good that customers kept ___ in.|coming|sleeping,barking,melting,shouting
Turn off the lights when you leave so that we do not ___ electricity.|waste|save,make,taste,borrow
The elephant is the ___ animal that lives on land.|largest|smallest,quietest,newest,lightest
My shoelace was ___, so I stopped to tie it.|loose|tight,new,clean,short
The class was ___ when the field trip was canceled by rain.|disappointed|thrilled,relieved,punished,early
Birds have hollow bones, which makes them ___ enough to fly.|light|heavy,old,loud,hungry
The sign warned drivers to slow down because the curve ahead was ___.|sharp|straight,pretty,painted,distant`,
    3: `
Even though the team was losing, the players ___ gave up.|never|always,quickly,gladly,soon
The scientist repeated the experiment to make sure her results were ___.|accurate|exciting,secret,colorful,borrowed
Carlos is usually ___, but today he talked nonstop.|quiet|talkative,noisy,friendly,late
The old bridge looked ___, yet it safely carried heavy trucks every day.|weak|sturdy,new,crowded,safe
Unlike her messy brother, Nina keeps her room ___.|tidy|cluttered,dirty,disorganized,sloppy
The instructions were so ___ that nobody could follow them.|unclear|simple,helpful,exact,easy
The museum guard asked visitors not to ___ the priceless paintings.|touch|admire,enjoy,notice,discuss
The runner was exhausted, but she was ___ to finish the race.|determined|unwilling,unable,afraid,forbidden
Because camels store fat in their humps, they can ___ for days without food.|survive|starve,shiver,vanish,complain
The twins look identical, but their personalities are completely ___.|different|alike,equal,matching,twin
The ___ driver slowed down when he saw children near the road.|cautious|careless,sleepy,speeding,angry
Rosa ___ her mistake right away and apologized.|admitted|denied,repeated,ignored,hid
Few people came to the show, so there were ___ of empty seats.|plenty|none,pairs,pieces,few
The medicine tasted ___, but it made him feel better.|awful|wonderful,sweet,delicious,pleasant
Before airplanes were invented, a trip across the ocean was ___.|slow|brief,instant,modern,simple
The mayor promised to ___ the park by planting trees and fixing the benches.|improve|abandon,shrink,avoid,sell
Honeybees are ___ insects because they help plants make fruit and seeds.|useful|harmful,lazy,worthless,rare
The witness could not describe the thief because she had only ___ him for a second.|glimpsed|studied,known,trusted,invited
Our cat is ___; she investigates every box and bag we bring home.|curious|lazy,bored,timid,ordinary
The farmer was worried because the lack of rain would ___ his crops.|ruin|water,ripen,protect,sell
Wearing a helmet can ___ serious injuries.|prevent|cause,invite,increase,enjoy
The book was so ___ that Omar stayed up all night to finish it.|gripping|dull,heavy,ordinary,dusty
You must be ___ when you carry glass, because it breaks easily.|careful|hasty,clumsy,strong,cheerful
The road was so ___ that the car bounced the whole way.|bumpy|smooth,narrow,straight,empty
Although Priya had never skated before, she learned ___.|quickly|badly,never,yesterday,rarely
The path through the woods was so narrow that we had to walk in single ___.|file|pair,crowd,circle,group
The storm ___ our plans for a picnic, so we played board games instead.|spoiled|improved,planned,celebrated,completed
Unlike a real diamond, a glass copy is worth very ___.|little|much,often,highly,far
Sam's handwriting was so messy that his note was nearly ___.|unreadable|perfect,neat,printed,flawless
A chameleon can ___ its color to match its surroundings.|change|lose,forget,taste,hear
The team celebrated because its victory was completely ___; no one had thought it could win.|unexpected|predictable,ordinary,certain,planned
Sunscreen helps ___ your skin from harmful rays.|protect|burn,expose,darken,remove
The hallway was so ___ that we could hear a pin drop.|quiet|noisy,long,bright,crowded
Dad ___ the instructions twice because the first time he was not paying attention.|read|lost,wrote,sang,sold`,
    4: `
Even though the puzzle seemed ___ at first, Ana solved it with ___.|impossible ... patience|easy ... trouble,simple ... difficulty,fun ... anger,broken ... pieces
The ___ student always double-checked her work, so she ___ made mistakes.|careful ... rarely|careful ... often,lazy ... never,careless ... seldom,hasty ... rarely
The soup was too ___ to eat, so we let it ___.|hot ... cool|cold ... freeze,hot ... boil,salty ... burn,tasty ... spoil
Instead of ___ the old barn, the family decided to ___ it.|destroying ... repair|repairing ... fix,painting ... color,selling ... sell,saving ... rescue
Kim was ___ about the trip until she learned that her best friend would ___ too.|nervous ... come|excited ... go,worried ... stay home,glad ... refuse,happy ... attend
The lake was once ___, but after the cleanup the water is now ___.|polluted ... clear|clean ... pure,dirty ... filthy,deep ... wet,clear ... clean
Although the turtle is ___ on land, it is a ___ swimmer.|slow ... graceful|fast ... quick,slow ... clumsy,clumsy ... poor,quick ... speedy
Because the evidence was ___, the jury could not reach a ___.|weak ... decision|clear ... problem,strong ... verdict,new ... courtroom,certain ... answer
The recipe is ___ enough for beginners, yet the result looks ___.|simple ... impressive|hard ... difficult,easy ... plain,tricky ... complicated,simple ... ordinary
The explorers had to ___ their food because their supplies were running ___.|ration ... low|waste ... out,share ... over,cook ... fast,ration ... high
Some people find spiders ___, but scientists find them ___.|frightening ... fascinating|scary ... terrifying,interesting ... amazing,small ... tiny,ugly ... horrible
The more you ___ a new language, the more ___ you will feel speaking it.|practice ... confident|forget ... sure,study ... nervous,avoid ... comfortable,practice ... doubtful
The ___ of the volcano forced thousands of villagers to ___ their homes.|eruption ... abandon|eruption ... enter,beauty ... leave,silence ... flee,height ... build
Her speech was ___, but it was so powerful that everyone ___ it.|brief ... remembered|long ... forgot,short ... ignored,boring ... praised,quiet ... missed
He seemed ___ on the outside, but inside he was ___.|calm ... panicking|calm ... relaxed,brave ... fearless,nervous ... worried,happy ... joyful
The coach praised Dev not for his ___ but for the ___ he put into every practice.|talent ... effort|laziness ... rest,effort ... work,trophy ... prize,height ... size
The desert fox has large ears that ___ heat and help it stay ___.|release ... cool|trap ... cool,release ... warm,make ... cold,hold ... chilly
Coral reefs are ___; even a small change in temperature can ___ them.|fragile ... damage|fragile ... strengthen,tough ... harm,colorful ... paint,sturdy ... destroy
The king was ___ by his people because he ruled with ___.|loved ... fairness|hated ... kindness,admired ... cruelty,loved ... greed,feared ... mercy
Since the two maps ___ each other, we did not know which one to ___.|contradicted ... trust|matched ... believe,copied ... follow,contradicted ... fold,agreed with ... choose
The company ___ the toy after learning that it was ___.|recalled ... unsafe|recalled ... popular,advertised ... dangerous,praised ... broken,made ... finished
Although some plants ___ in the shade, they ___ in bright sun.|thrive ... wither|thrive ... flourish,die ... wilt,grow ... bloom,suffer ... shrivel
The clues seemed ___, but the detective discovered how they were ___.|unrelated ... connected|connected ... linked,useful ... helpful,unrelated ... separate,clear ... obvious
An island nation often depends on ___ because it is ___ by water.|ships ... surrounded|trucks ... covered,trains ... divided,ships ... untouched,roads ... circled
The first snow was ___, but by morning a ___ blanket covered the town.|light ... thick|heavy ... deep,light ... thin,late ... warm,brief ... tiny
Although the two brothers often ___, they always ___ each other in an emergency.|argued ... supported|argued ... ignored,agreed ... helped,laughed ... liked,fought ... blamed
Because the path was poorly ___, several hikers became ___.|marked ... lost|marked ... certain,lit ... brighter,hidden ... found,paved ... faster
The more carefully you ___, the fewer ___ you will make.|work ... mistakes|rush ... errors,work ... successes,sleep ... dreams,write ... letters
Mushrooms may look ___, but some of them are quite ___.|harmless ... poisonous|harmless ... safe,dangerous ... deadly,tasty ... delicious,strange ... odd
The library ___ its hours so that people who work late could ___ it.|extended ... visit|extended ... avoid,shortened ... enjoy,reduced ... use,changed ... close
Her excuse sounded ___, so her teacher did not ___ it.|unlikely ... believe|true ... accept,honest ... trust,unlikely ... doubt,reasonable ... allow
The runner took an early ___, but she ___ near the end and finished third.|lead ... tired|lead ... accelerated,rest ... won,fall ... quit,lead ... triumphed
Gold is ___ because it is both beautiful and ___.|valuable ... rare|worthless ... scarce,valuable ... common,cheap ... shiny,heavy ... ugly
The audience was ___ at first, but the comedian soon had everyone ___.|silent ... laughing|silent ... sleeping,noisy ... shouting,cheerful ... smiling,bored ... yawning`,
    5: `
Far from being ___, the new student was so outgoing that she made ten friends the first day.|shy|friendly,bold,popular,talkative
The senator's answer was so ___ that reporters still did not know what he believed.|vague|direct,honest,exact,specific
Although critics ___ the film, audiences loved it.|ridiculed|praised,admired,watched,recommended
His ___ remark hurt her feelings, though he had not meant to be unkind.|thoughtless|gentle,considerate,flattering,silent
The ancient manuscript was so ___ that it could be handled only with gloves.|delicate|durable,common,modern,readable
Rather than ___ the problem, the new rule made it worse.|solving|causing,creating,increasing,spreading
The hikers were ___ to turn back, but the approaching storm left them no choice.|reluctant|eager,happy,ready,quick
Wolves were once ___ in the region, but today they are seldom seen.|abundant|scarce,absent,unknown,rare
The ___ of the evidence supports her theory, although a few facts do not fit.|bulk|absence,least,weakness,loss
A ___ person does not brag, no matter how much he has ___.|modest ... accomplished|proud ... done,modest ... failed,boastful ... won,humble ... boasted
The inventor's early designs were ___, but each failure ___ her next attempt.|unsuccessful ... improved|successful ... ruined,perfect ... helped,unsuccessful ... prevented,brilliant ... delayed
Because the witness kept ___ his story, the judge doubted his ___.|changing ... honesty|repeating ... hearing,telling ... name,changing ... clothing,forgetting ... lies
Critics called the plan ___, but its supporters insisted it was ___.|foolish ... wise|foolish ... silly,clever ... smart,risky ... dangerous,bold ... daring
The drought was so ___ that even plants that normally ___ dry weather died.|severe ... tolerate|mild ... survive,severe ... avoid,brief ... enjoy,harsh ... fear
The two scientists worked ___ for years, yet they reached ___ conclusions.|separately ... identical|together ... the same,separately ... different,apart ... opposite,alone ... unrelated
Her ___ nature made her a fine judge: she listened to both sides and favored ___.|impartial ... neither|unfair ... no one,impartial ... friends,curious ... lawyers,biased ... none
Many inventions that we now take for ___ were once considered ___.|granted ... impossible|granted ... ordinary,free ... cheap,use ... useful,sale ... common
Although the general was ___ in battle, he was surprisingly ___ at home.|fierce ... gentle|fierce ... aggressive,brave ... courageous,weak ... timid,calm ... peaceful
If you ___ your homework until midnight, you will probably be too ___ to do it well.|postpone ... tired|finish ... sleepy,postpone ... alert,do ... energetic,start ... early
The evidence did not ___ the theory; on the contrary, it ___ it.|support ... disproved|support ... confirmed,weaken ... damaged,oppose ... challenged,prove ... verified
Because resources were ___, the villagers learned to be ___ and never wasted anything.|limited ... thrifty|plentiful ... stingy,limited ... wasteful,endless ... frugal,scarce ... careless
The painting was so ___ that experts could hardly ___ it from the original.|realistic ... distinguish|poor ... separate,different ... tell,realistic ... paint,famous ... steal
The guide's ___ knowledge of the forest ___ the lost campers that they would get home.|thorough ... reassured|thorough ... frightened,limited ... comforted,poor ... convinced,vast ... warned
What seemed at first to be a ___ turned out to be a ___, for it led her to a better job.|setback ... blessing|victory ... success,setback ... disaster,gift ... reward,problem ... trouble
Tension in the room ___ when the principal smiled and said that no one was in ___.|eased ... trouble|grew ... danger,eased ... luck,rose ... trouble,vanished ... school
Although the medicine offered ___ relief, the pain always returned.|temporary|permanent,lasting,complete,endless
The author's early books were largely ___, but today they are read all over the world.|overlooked|celebrated,popular,famous,translated
The scientist remained ___ about the claim until she had seen the proof herself.|skeptical|convinced,certain,trusting,positive
The judge's decision was ___; no one could appeal it.|final|unfair,temporary,early,uncertain
Even his rivals ___ that he was the finest player of his time.|conceded|denied,doubted,forgot,disputed
The two accounts of the accident were so ___ that the officer suspected one driver was ___.|different ... lying|similar ... dishonest,alike ... mistaken,different ... truthful,equal ... hurt
Far from ___ the crowd, the announcement made people even more ___.|calming ... upset|calming ... peaceful,angering ... furious,scaring ... afraid,helping ... useful
The factory was ___ because its machines were too old to be ___.|inefficient ... productive|modern ... useful,inefficient ... slow,busy ... broken,successful ... profitable
A species that cannot ___ to changes in its environment may become ___.|adapt ... extinct|adapt ... common,object ... rare,adjust ... stronger,refuse ... endangered
The treaty was meant to ___ the fighting, but instead it ___ new arguments.|end ... sparked|end ... settled,stop ... prevented,start ... caused,continue ... began`,
  },
};
