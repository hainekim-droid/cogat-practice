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
duckling>duck>quack,pond,web,feather
calf>cow>milk,moo,barn,hay
chick>hen>egg,nest,yellow,farm
cub>bear>fur,den,honey,claw
puppy>dog>bone,bark,leash,kitten` },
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
island>archipelago>beach,ocean,palm tree,boat
puppy>litter>bark,bone,kennel,leash
grape>bunch>vine,purple,juice,seed
student>class>desk,book,lesson,teacher
card>deck>ace,game,shuffle,player
flower>bouquet>vase,petal,bee,florist
ant>colony>tiny,hill,crumb,queen
tree>forest>leaf,bark,shade,root
mountain>range>snow,climber,peak,valley
musician>orchestra>violin,concert,song,conductor` },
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
sculptor>chisel>statue,museum,marble,art
fisher>net>fish,boat,lake,catch
doctor>stethoscope>illness,patient,hospital,appointment
writer>pen>story,book,reader,idea
barber>scissors>hair,haircut,customer,chair
firefighter>hose>smoke,station,flame,rescue
butcher>cleaver>meat,shop,steak,customer
archer>bow>target,aim,bullseye,forest
plumber>wrench>sink,leak,pipe,bathroom
weaver>loom>cloth,thread,rug,pattern
scuba diver>air tank>ocean,fish,coral,boat` },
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
waiter>restaurant>menu,tray,tip,apron
astronaut>space station>helmet,gravity,moonwalk,star
nurse>hospital>patient,medicine,uniform,bandage
baker>bakery>bread,oven,apron,dough
banker>bank>money,coin,loan,check
sailor>ship>rope,uniform,wave,compass
mechanic>garage>engine,wrench,oil,tire
lifeguard>beach>whistle,swimmer,sunscreen,rescue
cashier>store>money,receipt,coin,customer
zookeeper>zoo>animal,feed,uniform,visitor` },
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
minute>hour>clock,watch,early,late
leaf>tree>green,autumn,rake,wind
finger>hand>ring,nail,point,glove
hoof>horse>run,shoe,grass,saddle
wheel>bicycle>round,road,ride,helmet
lens>camera>glass,photo,picture,film
button>shirt>sew,round,thread,push
chapter>novel>author,read,library,title
fin>fish>swim,water,hook,scale
state>country>capital,governor,city,flag
sleeve>coat>arm,cuff,winter,long
string>guitar>music,tie,concert,player` },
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
sad>heartbroken>gloomy,cry,cheerful,unhappy
unhappy>miserable>glad,crying,lonely,joyful
surprised>astonished>bored,party,expected,calm
smart>brilliant>foolish,school,book,quiet
pretty>gorgeous>ugly,mirror,plain,nice
nibble>devour>food,snack,cookie,mouse
jog>sprint>walk,shoe,track,lazy
ask>demand>answer,reply,question,polite
dislike>hate>enjoy,love,ignore,friend
push>shove>pull,door,touch,nudge
crack>shatter>glass,repair,line,whole
worry>panic>relax,think,calm,problem
loud>deafening>quiet,music,ear,soft` },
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
begin>conclude>start,first,launch,open
increase>decrease>add,grow,number,raise
success>failure>winner,prize,effort,goal
optimistic>pessimistic>hopeful,cheerful,future,thoughtful
attack>defend>army,fight,battle,charge
lengthen>shorten>stretch,ruler,extend,rope
entrance>exit>door,gate,hallway,enter
polite>rude>kind,manners,friendly,nice
float>sink>boat,swim,water,raft
simple>complicated>easy,plain,basic,clear
rough>smooth>bumpy,sandpaper,jagged,surface
wealthy>poor>rich,money,famous,mansion
departure>arrival>airport,journey,ticket,leaving
question>answer>ask,test,wonder,teacher
majority>minority>most,vote,group,crowd
public>private>crowd,open,park,people` },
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
ascend>climb>descend,mountain,stairs,airplane
begin>start>end,finish,race,early
choose>select>refuse,option,vote,menu
difficult>hard>easy,test,simple,climb
shiny>glossy>dull,silver,coin,dark
quarrel>argue>agree,friend,laugh,enemy
imitate>copy>invent,monkey,paper,original
journey>trip>road,suitcase,home,map
frighten>scare>comfort,ghost,night,brave
repair>fix>break,tool,damage,mechanic
seldom>rarely>often,always,never,usually
leap>jump>crawl,frog,land,puddle
shout>yell>whisper,mouth,listen,crowd
gift>present>birthday,ribbon,box,surprise
damp>moist>dry,towel,water,cold
foolish>silly>wise,clown,serious,clever` },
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
bat>cave>night,wing,insect,vampire
ant>anthill>crumb,queen,picnic,leg
dog>doghouse>bone,leash,bark,tail
mole>tunnel>dirt,claw,worm,blind` },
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
microscope>magnify>cell,lens,scientist,tiny
key>unlock>door,ring,metal,pocket
pencil>write>eraser,paper,school,sharp
ladder>climb>rung,tall,roof,wood
blanket>warm>bed,soft,sleep,wool
fan>cool>summer,blade,window,electric
soap>clean>bubble,bathroom,slippery,bar
camera>photograph>lens,smile,flash,film
towel>dry>beach,bathroom,soft,fold
refrigerator>chill>kitchen,milk,door,leftovers` },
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
cream>butter>cow,white,smooth,coffee
snow>igloo>winter,cold,white,melt
bread>toast>butter,slice,bakery,loaf
tomato>ketchup>red,vine,bottle,garden
potato>french fries>ground,brown,farmer,peel
cotton>T-shirt>field,white,soft,pick
egg>omelet>chicken,shell,carton,nest
flour>bread>mill,white,sack,baker
gold>ring>mine,yellow,shiny,treasure
stone>statue>heavy,gray,quarry,mountain
apple>cider>tree,red,core,orchard` },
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
distance driven>odometer>road,mile,car,trip
rainfall>rain gauge>cloud,puddle,umbrella,weather
amount of flour>measuring cup>bread,mixing bowl,baker,sifter` },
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
overeating>stomachache>food,dinner,fork,hunger
freezing>ice>winter,water,snowman,cold
rain>puddles>umbrella,cloud,thunder,boots
bee sting>pain>honey,hive,flower,wing
kindness>friendship>birthday,school,manners,person
carelessness>accident>hurry,caution,driver,seat belt
earthquake>damage>ground,map,continent,scientist
praise>pride>teacher,word,shame,test
overwork>exhaustion>job,office,boss,paycheck` },
    covering: { d: [1, 2], why: 'an animal and what covers its body', t: `
fish>scales>gills,water,fins,swim
bird>feathers>wings,beak,nest,fly
bear>fur>claws,cave,honey,growl
porcupine>quills>forest,claws,rodent,paws
turtle>shell>slow,pond,egg,flippers
sheep>wool>lamb,farm,shepherd,grass
person>skin>hands,house,bones,blood
lobster>hard shell>claw,ocean,trap,antenna
hedgehog>spines>garden,nose,feet,ball` },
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
baker>bread>oven,flour,apron,yeast
painter>portrait>brush,gallery,model,color
songwriter>lyrics>radio,singer,guitar,concert
potter>vase>wheel,clay,oven,shelf
carpenter>cabinet>saw,hammer,nail,lumber
jeweler>bracelet>shop,customer,tweezers,velvet
cobbler>shoe>hammer,leather,foot,shop
chef>meal>knife,apron,kitchen,stove
blacksmith>horseshoe>anvil,fire,horse,apron
inventor>invention>laboratory,notebook,patent,genius` },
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
cardiologist>hearts>cards,hospitals,stethoscopes,bones
ornithologist>birds>binoculars,trees,pilots,cages
marine biologist>sea life>boats,beaches,goggles,sailors
volcanologist>volcanoes>helmets,islands,maps,cameras
psychologist>the mind>sofa,hospital,school,notebook` },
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
clumsiness>grace>falling,accident,dancer,shoes
blindness>sight>darkness,mirror,glasses,cane
laziness>effort>sleep,couch,rest,weekend
foolishness>wisdom>jokes,clown,laughter,mistakes
injustice>fairness>court,crime,judge,anger
nervousness>calmness>sweat,stage,test,shaking
dishonesty>truth>lie,thief,trick,secret` },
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
spectator>watches>performs,competes,scores,referees
thief>steals>returns,pays,gives,earns
explorer>discovers>remains,hides,forgets,avoids
guard>protects>attacks,abandons,sleeps,ignores
critic>judges>obeys,hides,sings,agrees
guide>leads>follows,trails,wanders,lags
inventor>creates>copies,destroys,borrows,repeats
pest>annoys>pleases,helps,soothes,delights
procrastinator>delays>hurries,finishes,begins,rushes
peacemaker>reconciles>argues,provokes,divides,fights
merchant>sells>donates,steals,finds,borrows` },
    female: { d: [2, 3], why: 'the male and the female of the same animal', t: `
rooster>hen>crow,feather,chick,egg
bull>cow>horn,calf,farm,beef
stallion>mare>saddle,foal,gallop,stable
ram>ewe>wool,horn,lamb,fence
buck>doe>antler,fawn,forest,hunter
gander>goose>feather,gosling,pond,flock
drake>duck>quack,duckling,pond,bill
boar>sow>mud,piglet,tusk,sty
peacock>peahen>feather,colorful,fan,zoo
lion>lioness>mane,roar,cub,pride
tiger>tigress>stripe,jungle,cub,claw` },
    sound: { d: [1, 2], why: 'an animal and the sound it makes', t: `
dog>bark>bone,leash,tail,puppy
cow>moo>milk,barn,grass,calf
sheep>bleat>wool,lamb,farm,fleece
snake>hiss>scale,slither,venom,desert
owl>hoot>night,wing,nest,mouse
frog>croak>pond,jump,tadpole,fly
lion>roar>mane,cub,hunt,jungle
horse>neigh>saddle,gallop,stable,hoof
wolf>howl>pack,fur,den,moon
donkey>bray>cart,hoof,stubborn,farm
crow>caw>feather,black,nest,field
turkey>gobble>feather,farm,Thanksgiving,wing
mouse>squeak>cheese,tail,trap,hole
elephant>trumpet>trunk,tusk,herd,gray
duck>quack>pond,bill,feather,swim` },
    kind: { d: [1, 3], why: 'a thing and the kind of thing it is', t: `
carrot>vegetable>orange,garden,rabbit,crunchy
hammer>tool>nail,wood,toolbox,pound
violin>instrument>music,bow,string,orchestra
oak>tree>acorn,forest,wood,leaf
sparrow>bird>nest,wing,feather,worm
salmon>fish>river,pink,net,swim
copper>metal>penny,wire,shiny,brown
checkers>game>board,player,red,winner
sofa>furniture>cushion,living room,sit,soft
Mars>planet>red,space,rocket,orbit
triangle>shape>corner,three,side,pointed
soccer>sport>ball,goal,field,kick
ant>insect>hill,tiny,picnic,crawl
rose>flower>thorn,red,garden,petal
necklace>jewelry>neck,gold,pearl,clasp
jacket>clothing>zipper,warm,pocket,closet
July>month>summer,hot,calendar,fireworks
French>language>France,speak,dictionary,Paris
Africa>continent>lion,desert,map,large` },
    trait: { d: [1, 3], why: 'a thing and a word that describes it', t: `
ice>cold>water,cube,winter,melt
lemon>sour>juice,fruit,tree,peel
knife>sharp>cut,kitchen,fork,blade
feather>light>bird,wing,nest,pillow
diamond>hard>ring,jewel,mine,necklace
fire>hot>smoke,log,match,camp
honey>sweet>bee,hive,jar,spoon
pillow>soft>bed,sleep,feather,case
desert>dry>sand,camel,cactus,oasis
skyscraper>tall>city,elevator,office,window
thunder>loud>storm,lightning,cloud,rain
glass>breakable>window,drink,cup,mirror
turtle>slow>shell,pond,egg,reptile
steel>strong>bridge,metal,factory,beam
night>dark>moon,star,sleep,owl
snow>white>winter,flake,shovel,sled
needle>pointed>thread,sew,cloth,thimble` },
    holds: { d: [1, 3], why: 'a container and what it is meant to hold', t: `
wallet>money>leather,pocket,store,thief
quiver>arrows>bow,archer,target,hunter
vase>flowers>glass,table,shelf,window
bookcase>books>wood,room,library,reader
aquarium>fish>glass,filter,ocean,net
envelope>letter>stamp,mailbox,glue,address
jewelry box>earrings>velvet,lid,key,mirror
silo>grain>farm,tower,cow,tractor
garage>car>door,driveway,house,roof
pitcher>lemonade>handle,glass,kitchen,pour
closet>clothes>door,bedroom,hall,dark
birdcage>parrot>bars,door,metal,feather
suitcase>clothing>handle,wheels,airport,trip
piggy bank>coins>slot,pig,hammer,shelf
toolbox>wrench>handle,garage,mechanic,lid` },
    eats: { d: [1, 2], why: 'an animal and a food it eats', t: `
panda>bamboo>China,forest,fur,cub
squirrel>acorns>tail,tree,nest,fur
koala>eucalyptus leaves>Australia,tree trunk,fur,nap
cow>grass>milk,barn,calf,moo
anteater>ants>snout,claws,jungle,tail
robin>worms>nest,egg,wing,spring
bear>salmon>den,fur,claw,cub
hummingbird>nectar>wing,nest,feather,hover
frog>flies>pond,croak,tadpole,jump
monkey>bananas>tree,tail,jungle,swing
mosquito>blood>swamp,itch,wing,summer
shark>smaller fish>ocean,fin,tooth,gills
owl>mice>night,hoot,tree,wing
horse>hay>saddle,hoof,stable,gallop` },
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
    [1, 'school supplies', 'pencil,crayon,eraser,marker,notebook,glue stick', 'teacher,student,classroom,recess,lesson,principal'],
    [1, 'drinks', 'milk,juice,lemonade,tea,cocoa,soda', 'sandwich,straw,ice cream,cup,thirst,bread'],
    [1, 'parts of the face', 'nose,chin,cheek,forehead,mouth,eyebrow', 'elbow,knee,ankle,mask,shoulder,thumb'],
    [1, 'vehicles that travel on roads', 'bus,car,truck,van,motorcycle,taxi', 'sailboat,canoe,airplane,driver,sidewalk,submarine'],
    [1, 'farm animals', 'cow,pig,sheep,goat,hen,donkey', 'wolf,tiger,zebra,whale,barn,farmer'],
    [1, 'kinds of weather', 'rain,snow,fog,hail,wind,thunderstorm', 'umbrella,puddle,raincoat,sky,winter,thermometer'],
    [1, 'desserts', 'cake,pie,pudding,cookie,brownie,ice cream', 'soup,salad,omelet,sandwich,oven,spaghetti'],
    [1, 'colors', 'purple,green,yellow,blue,pink,gray', 'paint,rainbow,crayon,bright,artist,striped'],
    [1, 'toys', 'doll,yo-yo,puzzle,spinning top,jump rope,teddy bear', 'playground,child,birthday,blanket,toothbrush,classroom'],
    [2, 'sports played with a ball', 'soccer,basketball,tennis,baseball,volleyball,golf', 'karate,swimming,skiing,wrestling,archery,gymnastics'],
    [2, 'flowers', 'tulip,daisy,rose,lily,sunflower,daffodil', 'oak,fern,garden,vase,moss,seed'],
    [2, 'trees', 'maple,oak,pine,willow,birch,elm', 'tulip,leaf,vine,moss,forest,fern'],
    [2, 'grains', 'wheat,rice,oats,corn,barley,rye', 'spinach,apple,peanut,bread,carrot,cheese'],
    [2, 'foods made from milk', 'cheese,yogurt,butter,cream,ice cream', 'egg,bread,honey,jam,peanut butter'],
    [2, 'parts of a house', 'roof,wall,floor,ceiling,chimney,attic', 'sofa,neighbor,street,carpenter,blanket,mailbox'],
    [2, 'big wild cats', 'lion,tiger,leopard,jaguar,cheetah,cougar', 'wolf,hyena,bear,zebra,fox,gorilla'],
    [2, 'tools for gardening', 'rake,hoe,shovel,trowel,watering can,pruning shears', 'wrench,seed,pliers,stapler,screwdriver,soil'],
    [2, 'things worn on the head', 'hat,helmet,crown,bonnet,beret,cap', 'glove,scarf,hair,collar,boot,necklace'],
    [2, 'people who take care of your health', 'doctor,nurse,dentist,surgeon,paramedic,pharmacist', 'patient,hospital,bandage,lawyer,florist,pilot'],
    [2, 'vehicles that travel on water', 'canoe,ferry,raft,kayak,sailboat,yacht', 'helicopter,trolley,paddle,harbor,truck,anchor'],
    [2, 'words that describe tastes', 'sweet,sour,bitter,salty,spicy,tangy', 'loud,shiny,hungry,round,tongue,dim'],
    [3, 'words that mean "very small"', 'tiny,miniature,microscopic,teeny,minuscule', 'gigantic,narrow,light,weak,ordinary,hollow'],
    [3, 'words for crying', 'sob,weep,wail,bawl,whimper', 'giggle,whisper,tissue,frown,chuckle,yawn'],
    [3, 'words for laughing', 'giggle,chuckle,snicker,cackle,guffaw,chortle', 'sob,joke,sigh,frown,clown,yawn'],
    [3, 'words for being angry', 'furious,irate,enraged,livid,outraged,fuming', 'gloomy,nervous,embarrassed,jealous,tired,lonely'],
    [3, 'words for being tired', 'weary,exhausted,drowsy,sleepy,fatigued', 'energetic,hungry,clumsy,alert,nervous,thirsty'],
    [3, 'ways of cooking with heat', 'bake,boil,fry,roast,steam,grill', 'chew,slice,serve,stir,recipe,freeze'],
    [3, 'landforms', 'mountain,valley,canyon,plateau,hill,mesa', 'river,forest,city,storm,farm,bridge'],
    [3, 'kinds of made-up stories', 'fable,myth,legend,fairy tale,folktale,tall tale', 'dictionary,atlas,recipe,map,calendar,menu'],
    [3, 'books you use to look things up', 'dictionary,atlas,encyclopedia,almanac,thesaurus', 'novel,diary,comic book,poem,fairy tale,library'],
    [3, 'punctuation marks', 'comma,period,colon,hyphen,apostrophe,question mark', 'sentence,noun,letter,paragraph,verb,word'],
    [3, 'ways of giving off light', 'shine,glow,sparkle,glitter,twinkle,gleam', 'fade,darken,crackle,sink,rattle,drip'],
    [3, 'kinds of cloth', 'cotton,silk,wool,velvet,denim,linen', 'thread,sweater,paper,needle,straw,tailor'],
    [3, 'kinds of dances', 'waltz,tango,ballet,polka,salsa', 'opera,music,stage,guitar,partner,marathon'],
    [3, 'parts of a book', 'chapter,index,title page,glossary,cover,table of contents', 'author,library,reader,bookcase,magazine,shelf'],
    [3, 'animals with hard shells', 'turtle,crab,snail,clam,lobster,oyster', 'octopus,frog,jellyfish,eel,worm,squid'],
    [3, 'rodents', 'mouse,squirrel,beaver,hamster,chipmunk,gerbil', 'rabbit,fox,weasel,cat,raccoon,bat'],
    [3, 'birds that hunt other animals', 'eagle,hawk,falcon,owl,osprey', 'duck,hummingbird,pigeon,parrot,swan,canary'],
    [3, 'words that mean "fast"', 'rapid,swift,speedy,quick,hasty,brisk', 'sluggish,steady,strong,early,loud,sleepy'],
    [3, 'ways of throwing', 'toss,hurl,pitch,fling,lob', 'catch,kick,carry,squeeze,drop,hold'],
    [4, 'words for being sad', 'sorrowful,gloomy,miserable,dejected,downcast', 'furious,curious,content,bashful,fearful,grateful'],
    [4, 'words about being rich', 'wealthy,affluent,prosperous,well-off', 'generous,greedy,famous,needy,thrifty,polite'],
    [4, 'words that mean "old"', 'ancient,aged,antique,elderly,vintage', 'recent,broken,cheap,brave,dusty,fancy'],
    [4, 'words for a disagreement', 'quarrel,dispute,argument,feud,squabble,conflict', 'treaty,enemy,victory,apology,rumor,bargain'],
    [4, 'words that mean "to destroy"', 'demolish,wreck,ruin,shatter,devastate', 'repair,abandon,steal,remove,build,lend'],
    [4, 'words that mean "to get something"', 'obtain,acquire,gain,earn,receive', 'lose,donate,spend,request,envy,lend'],
    [4, 'words that mean "to get in the way of"', 'hinder,block,obstruct,impede,hamper', 'assist,invite,follow,encourage,observe,hire'],
    [4, 'words about being careful', 'cautious,wary,prudent,watchful,attentive', 'careless,fearless,clever,friendly,hasty,bold'],
    [4, 'people who are in charge', 'captain,principal,mayor,president,manager,chief', 'passenger,student,citizen,voter,worker,guest'],
    [4, 'people who are learning', 'student,pupil,apprentice,trainee,novice', 'expert,professor,coach,tutor,master,inventor'],
    [4, 'things that warn you of danger', 'siren,fire alarm,caution sign,smoke detector,red flag', 'doorbell,bandage,hospital,ladder,campfire,helmet'],
    [4, 'words that mean "to wander"', 'roam,ramble,rove,drift,stray,meander', 'hurry,arrive,settle,chase,depart,halt'],
    [4, 'words for smells', 'aroma,scent,odor,fragrance,stench,whiff', 'flavor,noise,texture,nose,taste,breath'],
    [5, 'words that mean "to scold or blame"', 'scold,rebuke,reprimand,condemn,chide', 'praise,forgive,advise,question,imitate,reward'],
    [5, 'words that mean "to copy"', 'imitate,duplicate,reproduce,mimic,replicate', 'invent,improve,correct,conceal,erase,design'],
    [5, 'words about talking a lot', 'talkative,chatty,wordy,gabby,long-winded', 'silent,honest,brief,shy,musical,sleepy'],
    [5, 'people with little experience', 'beginner,novice,amateur,rookie,newcomer', 'expert,veteran,champion,professional,retiree,employer'],
    [5, 'words that mean "necessary"', 'essential,vital,crucial,required,needed', 'optional,helpful,extra,pleasant,ordinary,possible'],
    [5, 'words for things that can hurt you', 'toxic,poisonous,damaging,hazardous,dangerous', 'healthy,unpleasant,ugly,bitter,worthless,noisy'],
    [5, 'words that mean "to become less"', 'shrink,dwindle,decrease,diminish,decline', 'expand,remain,multiply,wobble,begin,swell'],
    [5, 'words about telling the truth', 'honest,sincere,truthful,frank,candid', 'polite,deceitful,clever,loyal,sly,cheerful'],
    [5, 'words that mean "to praise"', 'applaud,compliment,commend,acclaim,honor', 'criticize,remind,obey,tease,invite,envy'],
    [5, 'words for things that are hard to understand', 'puzzling,baffling,confusing,mysterious,perplexing', 'obvious,boring,simple,harmful,lengthy,clear'],
    [5, 'works of art', 'sculpture,painting,mural,portrait,mosaic,sketch', 'gallery,artist,easel,paintbrush,frame,audience'],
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
The sign warned drivers to slow down because the curve ahead was ___.|sharp|straight,pretty,painted,distant
The soup was too salty, so Dad added more ___.|water|salt,spoons,steam,bowls
Owls hunt at night and ___ during the day.|sleep|swim,bark,glow,hatch
The box was so heavy that it took three people to ___ it.|lift|see,count,lose,read
Mia whispered because the baby was ___.|asleep|awake,crawling,hungry,noisy
The glass fell off the table and ___ into tiny pieces.|shattered|floated,melted,bounced,grew
We watered the garden every evening so the plants would not ___.|wilt|grow,bloom,drink,sprout
The kite would not fly because there was no ___.|wind|rain,snow,noise,shade
Ravi is very tall, so he can easily ___ the top shelf.|reach|taste,miss,hear,follow
The store was closed, so we came back the next ___.|day|door,street,price,shelf
The baker woke up ___ because the bread had to be ready by sunrise.|early|late,angrily,slowly,never
A turtle can pull its head into its shell to stay ___.|safe|lost,tall,loud,dangerous
The trail was muddy, so our boots got ___.|dirty|clean,shiny,lighter,dry
Ella could not open the jar because the lid was too ___.|tight|loose,tasty,empty,quiet
The dog wagged its tail because it was ___ to see us.|happy|sorry,afraid,angry,unable
If you do not wear a coat in winter, you may feel ___.|cold|warm,cozy,tall,smart
The batteries were dead, so the flashlight did not ___.|work|break,fall,sink,roll
The hungry children ate every ___ of pizza.|slice|fork,oven,smell,napkin
The lifeguard blew a whistle to ___ the swimmers of danger.|warn|thank,hide,wash,trick
The stars are hard to see in the city because the lights are too ___.|bright|dark,dim,quiet,far
Noah tied the boat to the dock so that it would not ___ away.|drift|walk,stay,melt,park
The magician made the coin ___, and nobody could find it.|disappear|shine,appear,spin,jingle
Because Lily was the first to finish, she had to ___ for the others.|wait|race,hurry,lose,hide
The ice cream began to ___ in the hot sun.|melt|freeze,harden,boil,grow
My grandmother lives far away, so we only ___ her twice a year.|visit|forget,build,send,borrow
The cat crept so ___ that the mouse never heard it.|silently|loudly,noisily,proudly,clumsily
The farmer built a fence to ___ the sheep from wandering off.|keep|help,let,teach,count
The new shoes were too small, so they ___ my feet.|hurt|fit,tickled,washed,cooled
Put the milk back in the refrigerator so that it does not ___.|spoil|cool,chill,sing,drink
The road sign was covered with snow, so the driver could not ___ it.|read|paint,drive,hear,build
Tom was late because his alarm clock did not ___.|ring|sleep,shine,hurry,dress
After a long day of hiking, everyone was ready to ___.|rest|hike,march,race,climb
The nest was hidden so well that we almost did not ___ it.|notice|hide,lay,hatch,fly
The painter let the first coat dry before adding a ___ one.|second|first,broken,noisy,sleepy
Bees buzz, but snakes ___.|hiss|bark,buzz,chirp,roar
The puzzle was missing a piece, so we could not ___ it.|complete|begin,drop,see,touch`,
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
Dad ___ the instructions twice because the first time he was not paying attention.|read|lost,wrote,sang,sold
The cave was so dark that we could ___ see our own hands.|barely|clearly,easily,always,brightly
Since the map was out of date, several of the roads were shown ___.|incorrectly|perfectly,correctly,clearly,politely
The crowd grew ___ as they waited hours for the delayed concert.|impatient|cheerful,grateful,satisfied,delighted
Nadia ___ the last piece of cake, even though she wanted it, so that her cousin could have it.|refused|ate,grabbed,finished,swallowed
The cactus stores water in its thick stem, which helps it live in ___ places.|dry|rainy,snowy,crowded,flooded
Marcus is so ___ that he always returns money that is not his.|honest|greedy,wealthy,sneaky,forgetful
A polar bear's thick fur keeps it warm even in the ___ weather.|coldest|hottest,mildest,driest,calmest
The old photograph had ___ so much that we could hardly see the faces.|faded|improved,sharpened,developed,brightened
Vaccines help ___ people from getting certain diseases.|keep|let,make,watch,cure
The two roads ___ at the edge of town, where the new traffic light stands.|meet|sleep,speak,drive,grow
The judge listened to both sides before making a ___.|decision|crime,costume,promise,joke
The explorers left a trail of stones so that they could find their way ___.|back|lost,never,apart,under
Although the car was old, it was very ___ and never broke down.|reliable|unsafe,useless,worthless,dangerous
Hannah was ___ to hear that her lost dog had been found.|relieved|sorry,furious,ashamed,unhappy
The ___ river swept the raft quickly downstream.|rushing|frozen,shallow,calm,still
Water expands when it freezes, so a full glass bottle in the freezer may ___.|crack|shrink,boil,evaporate,melt
The teacher asked Owen to ___ because his first answer was hard to understand.|explain|whisper,leave,forget,nap
Many birds ___ south in the fall to escape the cold.|migrate|hibernate,sing,remain,freeze
The chef ___ the sauce before serving it to be sure it was not too spicy.|tasted|spilled,painted,ordered,hid
The speaker's voice was so ___ that people in the back row could not hear her.|faint|loud,booming,clear,shrill
It is ___ to look directly at the sun because it can damage your eyes.|unwise|helpful,safe,healthy,smart
Kofi was a ___ winner who shook hands with every player on the other team.|gracious|rude,boastful,selfish,bitter
The tent was ___, so we stayed dry all night even though it poured.|waterproof|torn,leaky,colorful,tiny
The scientist used a microscope because the cells were too ___ to see.|tiny|large,noisy,heavy,ordinary
The shop owner ___ the price so that more people would buy the lamp.|lowered|raised,doubled,hid,increased
Some insects look like twigs, which helps them ___ from hungry birds.|hide|sing,eat,borrow,learn
The bus was so ___ that many riders had to stand.|crowded|empty,quiet,modern,roomy
Elena was not used to the city, so the noise of the traffic ___ her awake.|kept|fell,woke,slept,let
The dog ___ to come inside even though it was raining.|refused|hurried,begged,agreed,wanted
The hikers carried a compass so that they would not get ___.|lost|home,ready,warm,hungry
The bridge can hold only ten tons, so heavier trucks must ___ it.|avoid|cross,use,enter,visit
After the volcano had been quiet for centuries, people believed it was no longer ___.|active|silent,asleep,tall,peaceful
Jin practiced his speech until he could say it from ___.|memory|mistakes,silence,school,nowhere
The desert is hot during the day, but at night the temperature ___ quickly.|drops|rises,climbs,burns,warms
Because the instructions were in another language, we needed someone to ___ them.|translate|memorize,fold,hide,erase
The lighthouse ___ ships away from the rocks.|guides|paints,invites,sinks,follows
Zoe is allergic to peanuts, so she checks the ___ on every snack.|label|shape,color,price,crumbs
The statue was so ___ that you could see it from miles away.|enormous|tiny,narrow,smooth,ancient
The goalie blocked every shot, so the other team never ___.|scored|lost,played,kicked,tried
It rained all week, and the river ___ over its banks.|spilled|dried,shrank,froze,sank
Keep your receipt in case you need to ___ the jacket.|return|wear,sew,admire,hang
Fish fossils in the desert showed that the land had ___ been covered by the sea.|once|never,not,hardly,rarely
The actor was so nervous that he ___ his lines.|forgot|remembered,perfected,mastered,enjoyed
Wash your hands often to stop germs from ___.|spreading|leaving,dying,helping,sleeping
The recipe calls for fresh tomatoes, but canned ones are a good ___.|substitute|mistake,dessert,garden,weather
The soccer field was ___ after the storm, so the game was moved to another day.|flooded|perfect,dry,ready,sunny
The parrot could ___ the doorbell so well that we kept running to the door.|imitate|ignore,repair,fear,dislike
Lucas gave a ___ answer instead of explaining everything in detail.|short|long,complete,lengthy,thorough
In many old stories the fox is a ___ animal that tricks the others.|sly|foolish,loyal,honest,clumsy
A good friend stays ___ even when times are hard.|loyal|unkind,selfish,distant,jealous`,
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
The audience was ___ at first, but the comedian soon had everyone ___.|silent ... laughing|silent ... sleeping,noisy ... shouting,cheerful ... smiling,bored ... yawning
The ___ puppy would not sit still, so the vet had trouble ___ it.|restless ... examining|calm ... holding,sleepy ... waking,restless ... losing,quiet ... hearing
Because the museum was nearly ___, we could look at each painting without ___.|empty ... hurrying|empty ... eyes,crowded ... waiting,closed ... tickets,full ... pushing
The ___ winter lasted so long that the farmers planted their crops ___.|harsh ... late|harsh ... early,brief ... late,short ... late,warm ... never
Grandmother's directions were ___, so we found her house without any ___.|precise ... trouble|confusing ... problem,precise ... address,wrong ... difficulty,missing ... delay
Although the jacket was ___, it was so well made that it was worth the ___.|expensive ... price|torn ... cost,expensive ... trash,free ... money,ugly ... color
The magician's trick was so ___ that even the adults were ___.|clever ... amazed|clever ... bored,obvious ... fooled,dull ... delighted,poor ... impressed
Rather than ___ about the rain, the campers decided to ___ it.|complain ... enjoy|complain ... hate,cheer ... love,worry ... fear,sing ... celebrate
The small shop is ___ for selling only bread that is baked ___.|known ... fresh|blamed ... well,known ... stale,famous ... never,sorry ... daily
The young bird was too ___ to fly, so its parents ___ food to the nest.|weak ... brought|strong ... carried,weak ... denied,ready ... sent,old ... dropped
Because the two teams were evenly ___, the score stayed ___ until the last minute.|matched ... close|matched ... silent,dressed ... high,divided ... finished,tired ... loud
The doctor ___ him to rest, but he ___ went to work.|advised ... still|advised ... never,forbade ... also,thanked ... still,refused ... quickly
The more ___ the rope became, the more ___ it was to climb.|worn ... dangerous|worn ... sensible,strong ... risky,sturdy ... unsafe,frayed ... safe
Plants ___ sunlight to make food, so few plants can ___ on the dark ocean floor.|need ... live|need ... die,avoid ... grow,fear ... bloom,block ... hide
Ms. Ortiz was ___ with the students who worked hard and ___ with those who wasted time.|pleased ... annoyed|pleased ... delighted,angry ... upset,annoyed ... pleased,bored ... thrilled
The town grew ___ after the factory closed and most workers ___.|quiet ... moved away|busy ... left,quiet ... arrived,crowded ... quit,larger ... disappeared
When the power failed, the ___ nurse kept everyone calm by speaking in a ___ voice.|sensible ... steady|panicked ... quiet,sensible ... shaking,nervous ... frightened,rude ... harsh
The story's ending was so ___ that no reader could have ___ it.|surprising ... predicted|surprising ... finished,obvious ... guessed,expected ... foreseen,ordinary ... imagined
The inventor ___ hundreds of designs before she ___ found one that worked.|tested ... finally|tested ... never,ignored ... quickly,burned ... always,lost ... seldom
Our neighbor is ___ with his time: he ___ helps anyone who asks.|generous ... gladly|generous ... never,selfish ... always,stingy ... happily,greedy ... often
The river looks ___, but its hidden currents are ___.|peaceful ... powerful|peaceful ... gentle,dangerous ... deadly,calm ... still,wild ... fierce
The detective had a ___ that the butler was lying, but she had no proof.|suspicion|fact,denial,confession,witness
The mountain village is so ___ that mail arrives only once a month.|remote|nearby,busy,popular,central
The king's power was not ___; even he had to obey certain laws.|unlimited|limited,weak,legal,restricted
The speaker used so many good examples that her main point was perfectly ___.|clear|hidden,doubtful,confusing,missing
The critic's review was ___; she could not find one good thing to say.|harsh|glowing,kind,balanced,favorable
The ring is not worth much money, but it has great ___ value to our family because it was Great-Grandma's.|sentimental|financial,cash,market,false
The crew had to ___ the ship when it began to sink.|abandon|board,admire,launch,anchor
Some animals are ___ to one island and live nowhere else on Earth.|native|harmful,allergic,strange,similar
Reading the last page first will ___ the mystery for you.|spoil|deepen,improve,create,lengthen
The lake ___ the mountains so clearly that the picture looked the same upside down.|reflected|covered,moved,hid,crossed
Jamal's quick thinking ___ what could have been a terrible accident.|prevented|caused,worsened,welcomed,celebrated
The ___ in the old house made it impossible to keep the rooms warm.|drafts|furnaces,blankets,fireplaces,heaters
The company hired more workers to keep up with the growing ___ for its bicycles.|demand|boredom,dislike,damage,silence
The new law applies to everyone, without ___.|exception|agreement,success,comfort,courage
By ___ the work among six people, the class finished the mural in one day.|dividing|doubling,hiding,delaying,refusing
The fire spread ___ because the grass was dry and the wind was strong.|rapidly|slowly,safely,politely,barely
The bread was ___ on the outside but ___ in the middle.|crisp ... soft|hard ... solid,soft ... mushy,crisp ... crunchy,warm ... hot
The senator ___ the mistake instead of trying to ___ it.|admitted ... hide|admitted ... confess,denied ... cover up,hid ... bury,repeated ... make
Astronauts must exercise daily because their muscles ___ when they are not ___.|weaken ... used|strengthen ... used,weaken ... lost,grow ... moved,shrink ... asleep
The ___ hikers ignored the warning signs, while the ___ ones turned back.|reckless ... cautious|cautious ... careful,reckless ... careless,wise ... foolish,sensible ... bold
The old map was ___, so historians kept it in a ___ case.|priceless ... locked|worthless ... guarded,priceless ... broken,useless ... safe,fake ... precious
Sharks have a ___ reputation, but most kinds are actually ___ to people.|fearsome ... harmless|fearsome ... deadly,friendly ... kind,gentle ... helpful,terrible ... dangerous
At first the twins ___ sharing a room, but in time they came to ___ it.|disliked ... enjoy|liked ... love,disliked ... hate,hated ... dread,loved ... adore
We planned to ___ early, but a flat tire ___ us.|leave ... delayed|leave ... helped,arrive ... hurried,stay ... carried,wait ... rushed
The garden was ___ in spring, but by late summer the heat had left it ___.|lush ... brown|lush ... green,bare ... empty,dry ... dusty,dead ... lifeless
Since the witness was ___, the lawyer spoke to her ___.|frightened ... gently|frightened ... harshly,cheerful ... sadly,helpful ... rudely,brave ... fearfully
The player's injury was ___, so she returned to the game after a ___ rest.|minor ... brief|serious ... quick,minor ... yearlong,severe ... short,terrible ... tiny
The bridge was built to ___ strong winds, so it barely ___ during the storm.|withstand ... moved|withstand ... stood,cause ... shook,enjoy ... swayed,fear ... lasted
A ___ of bees can ___ thousands of flowers in a single day.|colony ... visit|colony ... build,herd ... paint,pile ... visit,school ... eat
Our team was ___ by three points, but we ___ and won.|behind ... rallied|behind ... quit,ahead ... lost,ahead ... surrendered,leading ... failed`,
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
The treaty was meant to ___ the fighting, but instead it ___ new arguments.|end ... sparked|end ... settled,stop ... prevented,start ... caused,continue ... began
The lecture was so ___ that several students struggled to stay awake.|tedious|thrilling,lively,fascinating,startling
The teacher was careful not to show ___ toward any student, even her own nephew.|favoritism|fairness,justice,equality,honesty
Since the fossil was ___, the museum hired guards to watch over it.|irreplaceable|ordinary,worthless,artificial,common
The ___ climber checked every rope twice before she left the ground.|prudent|reckless,hasty,careless,daring
His apology seemed ___; he was grinning the whole time.|insincere|heartfelt,genuine,honest,sorrowful
The rumor was entirely ___; not a single part of it was true.|false|accurate,partial,factual,proven
The chess champion could ___ her opponent's moves before he made them.|anticipate|forget,regret,copy,ignore
The explorers' supplies ___ as the weeks passed, until almost nothing was left.|dwindled|multiplied,expanded,accumulated,recovered
The soldier was honored for his ___ in rescuing three strangers from the flood.|valor|cowardice,hesitation,carelessness,greed
The instructions were ___: each step could be understood in only one way.|explicit|vague,puzzling,misleading,incomplete
The bright orange vest made the worker ___ even in heavy fog.|conspicuous|invisible,obscure,colorless,hidden
The two neighbors finally settled their ___ over the fence and shook hands.|dispute|friendship,agreement,celebration,harvest
The old king was a ___ who would not allow anyone to question his orders.|tyrant|servant,diplomat,peasant,volunteer
Because the cat was ___ by nature, it ran from every visitor.|timid|sociable,affectionate,fearless,trusting
The scientist's discovery was no ___; it came after twenty years of careful work.|accident|achievement,triumph,success,victory
The desert seems ___, yet thousands of creatures live there.|lifeless|crowded,fertile,lively,populated
The storm's ___ surprised everyone; it was over in five minutes.|brevity|length,slowness,endurance,delay
Her ___ for music was obvious when she played a difficult piece after hearing it once.|gift|distaste,dislike,fear,excuse
The professor's explanation was meant to ___ the problem, but it only ___ us further.|clarify ... confused|clarify ... enlightened,hide ... informed,simplify ... helped,confuse ... baffled
The ___ ruler was mourned by the people, who remembered his many acts of ___.|benevolent ... kindness|cruel ... mercy,benevolent ... greed,wicked ... charity,foolish ... wisdom
Although the evidence was ___, the detective refused to jump to ___.|strong ... conclusions|strong ... ropes,weak ... proof,clear ... crimes,missing ... facts
The young pianist was ___ before the concert, but her playing showed no trace of ___.|anxious ... nerves|anxious ... talent,calm ... peace,confident ... skill,ill ... music
A ___ reader, Hugo ___ a new book almost every day.|voracious ... devoured|reluctant ... finished,voracious ... avoided,lazy ... completed,slow ... raced through
The committee's decision was ___: all nine members voted the ___ way.|unanimous ... same|unanimous ... opposite,divided ... same,secret ... loudest,split ... identical
The river has ___ a deep canyon, ___ away the rock over millions of years.|carved ... wearing|carved ... building,filled ... washing,covered ... giving,dug ... adding
The plan looked good in ___, but in ___ it failed completely.|theory ... practice|theory ... thought,practice ... reality,paper ... pencil,color ... weight
Instead of ___ the argument, his sarcastic remark only ___ it.|ending ... prolonged|ending ... stopped,starting ... began,worsening ... inflamed,winning ... won
The island's isolation ___ its wildlife: with no ___, some birds lost their ability to fly.|shaped ... predators|shaped ... feathers,ignored ... enemies,destroyed ... eggs,copied ... water
The general, who cared deeply about his troops, chose to ___ rather than ___ their lives.|retreat ... risk|attack ... save,retreat ... protect,advance ... spare,surrender ... rescue
Once a ___ city of a million people, it is now a ___ ruin in the jungle.|bustling ... deserted|bustling ... crowded,quiet ... silent,tiny ... lonely,busy ... lively
The doctor was ___ about the new treatment, since early results were very ___.|optimistic ... encouraging|optimistic ... disappointing,doubtful ... promising,hopeful ... poor,worried ... excellent
His ___ lifestyle surprised people who knew how ___ he was.|simple ... wealthy|lavish ... rich,simple ... poor,luxurious ... wealthy,humble ... modest
The law was ___ because it was no longer ___.|repealed ... needed|repealed ... useless,kept ... useful,passed ... necessary,praised ... fair
The diplomat's ___ words ___ the angry crowd.|soothing ... pacified|soothing ... enraged,insulting ... calmed,harsh ... comforted,gentle ... infuriated
The witness gave such a ___ account that the artist could draw the thief exactly.|detailed|vague,brief,faulty,careless
The scholar's theory was ___ at first, but it is now accepted everywhere.|rejected|embraced,approved,proven,popular
Even a ___ change in the recipe can ruin the cake.|slight|drastic,huge,complete,major
The speaker ___ from her topic so often that we forgot what the speech was about.|strayed|learned,benefited,borrowed,read
The orphanage depended on the ___ of strangers, who gave money and clothes.|charity|cruelty,envy,poverty,suspicion
Unlike his ___ brother, who spends every penny, Abel saves most of what he earns.|extravagant|thrifty,frugal,economical,cautious
The mountain's peak is usually ___ by clouds, so we were lucky to see it.|obscured|revealed,lit,uncovered,displayed
The old customs are ___: fewer people follow them every year.|vanishing|spreading,flourishing,thriving,increasing
The captain's orders must be obeyed ___; there is no time for questions.|immediately|eventually,reluctantly,someday,partially
The two companies decided to ___, forming one large business.|merge|compete,separate,quarrel,divide
The evidence was ___: the footprints proved that he had been there.|conclusive|doubtful,flimsy,questionable,weak`,
  },
};
