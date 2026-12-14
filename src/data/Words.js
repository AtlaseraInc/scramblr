/**
 * words.js
 *
 * Word bank grouped by difficulty (100 words each), plus helpers for
 * picking random words and scrambling them.
 *
 * Word lengths: EASY = 3-4 letters, MEDIUM = 5-6 letters, HARD = 7-9 letters.
 */

export const WORD_BANK = {
  EASY: [
    // Animals
    { word: 'CAT', hint: 'A furry feline pet', category: 'Animals' },
    { word: 'DOG', hint: "Man's best friend", category: 'Animals' },
    { word: 'BEE', hint: 'Makes honey', category: 'Animals' },
    { word: 'FOX', hint: 'Cunning orange animal', category: 'Animals' },
    { word: 'FISH', hint: 'Lives in water', category: 'Animals' },
    { word: 'BEAR', hint: 'Loves honey', category: 'Animals' },
    { word: 'FROG', hint: 'Jumps and croaks', category: 'Animals' },
    { word: 'BIRD', hint: 'Flies in the sky', category: 'Animals' },
    { word: 'HEN', hint: 'Female chicken', category: 'Animals' },
    { word: 'COW', hint: 'Gives milk', category: 'Animals' },
    { word: 'PIG', hint: 'Pink farm animal', category: 'Animals' },
    { word: 'OWL', hint: 'Hoots at night', category: 'Animals' },
    { word: 'ANT', hint: 'Tiny hard worker', category: 'Animals' },
    {
      word: 'BAT',
      hint: 'Flies at night and hangs upside down',
      category: 'Animals',
    },
    { word: 'RAT', hint: 'Small rodent with a long tail', category: 'Animals' },
    { word: 'EEL', hint: 'Slippery snake-like fish', category: 'Animals' },
    { word: 'YAK', hint: 'Shaggy mountain ox', category: 'Animals' },
    { word: 'LION', hint: 'King of the jungle', category: 'Animals' },
    { word: 'DUCK', hint: 'Quacks on the pond', category: 'Animals' },
    {
      word: 'GOAT',
      hint: 'Farm animal that loves to climb',
      category: 'Animals',
    },
    { word: 'DEER', hint: 'Has antlers', category: 'Animals' },
    { word: 'WOLF', hint: 'Howls at the moon', category: 'Animals' },
    { word: 'CRAB', hint: 'Walks sideways', category: 'Animals' },
    { word: 'SEAL', hint: 'Barks and balances balls', category: 'Animals' },
    { word: 'SWAN', hint: 'Graceful white bird', category: 'Animals' },
    { word: 'MOTH', hint: 'Drawn to flames', category: 'Animals' },
    { word: 'LAMB', hint: 'Baby sheep', category: 'Animals' },
    { word: 'TOAD', hint: 'Warty hopper', category: 'Animals' },

    // Food
    { word: 'CAKE', hint: 'Birthday dessert', category: 'Food' },
    { word: 'PEA', hint: 'Small green veggie in a pod', category: 'Food' },
    { word: 'EGG', hint: 'Laid by a hen', category: 'Food' },
    { word: 'HAM', hint: 'Pork meat', category: 'Food' },
    { word: 'PIE', hint: 'Baked dessert with a crust', category: 'Food' },
    { word: 'JAM', hint: 'Fruit spread for toast', category: 'Food' },
    { word: 'TEA', hint: 'Hot drink made from leaves', category: 'Food' },
    { word: 'FIG', hint: 'Sweet purple fruit', category: 'Food' },
    { word: 'NUT', hint: "A squirrel's snack", category: 'Food' },
    { word: 'BUN', hint: 'Holds a burger', category: 'Food' },
    { word: 'RICE', hint: 'Grain eaten all over Asia', category: 'Food' },
    { word: 'CORN', hint: 'Yellow vegetable on a cob', category: 'Food' },
    { word: 'MILK', hint: 'White drink from cows', category: 'Food' },
    { word: 'SOUP', hint: 'Served hot in a bowl', category: 'Food' },
    { word: 'PEAR', hint: 'Fruit shaped like a bell', category: 'Food' },
    { word: 'LIME', hint: 'Green citrus fruit', category: 'Food' },
    { word: 'BEAN', hint: 'Chili ingredient', category: 'Food' },
    { word: 'TACO', hint: 'Folded Mexican shell', category: 'Food' },
    { word: 'SALT', hint: 'Seasoning that goes with pepper', category: 'Food' },
    { word: 'PLUM', hint: 'Purple stone fruit', category: 'Food' },

    // Nature
    { word: 'SUN', hint: 'It rises in the east', category: 'Nature' },
    { word: 'OAK', hint: 'A sturdy tree', category: 'Nature' },
    { word: 'ICE', hint: 'Frozen water', category: 'Nature' },
    { word: 'MOON', hint: 'Orbits the Earth', category: 'Nature' },
    { word: 'ROSE', hint: 'A thorny flower', category: 'Nature' },
    { word: 'STAR', hint: 'Shines at night', category: 'Nature' },
    { word: 'SKY', hint: 'The blue above you', category: 'Nature' },
    { word: 'SEA', hint: 'Large body of salty water', category: 'Nature' },
    { word: 'FOG', hint: 'Thick cloud near the ground', category: 'Nature' },
    { word: 'MUD', hint: 'Wet, sticky soil', category: 'Nature' },
    { word: 'RAIN', hint: 'Falls from clouds', category: 'Nature' },
    { word: 'SNOW', hint: 'White flakes in winter', category: 'Nature' },
    { word: 'WIND', hint: 'Moving air', category: 'Nature' },
    { word: 'LEAF', hint: 'Green part of a tree', category: 'Nature' },
    { word: 'TREE', hint: 'Has branches and roots', category: 'Nature' },
    { word: 'HILL', hint: 'A small mountain', category: 'Nature' },
    { word: 'LAKE', hint: 'Inland body of water', category: 'Nature' },
    { word: 'SAND', hint: 'Found on beaches', category: 'Nature' },
    { word: 'FIRE', hint: 'Hot, bright and dangerous', category: 'Nature' },
    { word: 'WAVE', hint: 'Rolls onto the shore', category: 'Nature' },
    { word: 'PINE', hint: 'Evergreen tree with needles', category: 'Nature' },

    // Objects
    { word: 'MAP', hint: 'Used for navigation', category: 'Objects' },
    { word: 'JAR', hint: 'Glass container with a lid', category: 'Objects' },
    { word: 'AXE', hint: "Woodcutter's tool", category: 'Objects' },
    { word: 'LAMP', hint: 'Gives off light', category: 'Objects' },
    { word: 'SHIP', hint: 'Sails the ocean', category: 'Objects' },
    { word: 'BOX', hint: 'Cardboard container', category: 'Objects' },
    { word: 'KEY', hint: 'Opens a lock', category: 'Objects' },
    { word: 'PEN', hint: 'Writes in ink', category: 'Objects' },
    { word: 'CUP', hint: 'Holds your drink', category: 'Objects' },
    { word: 'BED', hint: 'You sleep in it', category: 'Objects' },
    { word: 'HAT', hint: 'Worn on the head', category: 'Objects' },
    { word: 'BAG', hint: 'Carries your stuff', category: 'Objects' },
    { word: 'BELL', hint: 'Rings when struck', category: 'Objects' },
    { word: 'BOOK', hint: 'Has pages to read', category: 'Objects' },
    { word: 'DOOR', hint: 'Opens into a room', category: 'Objects' },
    { word: 'SOCK', hint: 'Worn on your foot', category: 'Objects' },
    { word: 'RING', hint: 'Worn on a finger', category: 'Objects' },
    { word: 'COIN', hint: 'Small round money', category: 'Objects' },
    { word: 'FORK', hint: 'Eating tool with prongs', category: 'Objects' },
    { word: 'SHOE', hint: 'Footwear with laces', category: 'Objects' },
    { word: 'ROPE', hint: 'Thick twisted cord', category: 'Objects' },
    { word: 'TENT', hint: 'Camping shelter', category: 'Objects' },
    { word: 'SOFA', hint: 'Another word for couch', category: 'Objects' },

    // Music
    { word: 'DRUM', hint: 'You hit it to make music', category: 'Music' },
    { word: 'SONG', hint: 'A sung melody', category: 'Music' },
    { word: 'BASS', hint: 'Low-pitched sound', category: 'Music' },
    { word: 'HARP', hint: 'Plucked strings, angelic sound', category: 'Music' },
    { word: 'TUNE', hint: 'A catchy melody', category: 'Music' },
    { word: 'BAND', hint: 'Group of musicians', category: 'Music' },

    // Places
    { word: 'TOWN', hint: 'Smaller than a city', category: 'Places' },
    { word: 'FARM', hint: 'Where crops and cows live', category: 'Places' },
  ],

  MEDIUM: [
    // Animals
    { word: 'TIGER', hint: 'Striped big cat', category: 'Animals' },
    { word: 'SPIDER', hint: 'Eight-legged arachnid', category: 'Animals' },
    { word: 'DONKEY', hint: 'Stubborn pack animal', category: 'Animals' },
    { word: 'LIZARD', hint: 'Scaly reptile', category: 'Animals' },
    {
      word: 'ZEBRA',
      hint: 'Black and white striped horse relative',
      category: 'Animals',
    },
    { word: 'HORSE', hint: 'You can ride it', category: 'Animals' },
    { word: 'SHEEP', hint: 'Gives wool', category: 'Animals' },
    { word: 'MOUSE', hint: 'Loves cheese', category: 'Animals' },
    { word: 'EAGLE', hint: 'Majestic bird of prey', category: 'Animals' },
    { word: 'SHARK', hint: 'Ocean predator with fins', category: 'Animals' },
    { word: 'WHALE', hint: 'Largest ocean mammal', category: 'Animals' },
    { word: 'SNAKE', hint: 'Slithers with no legs', category: 'Animals' },
    {
      word: 'PARROT',
      hint: 'Colorful bird that can mimic speech',
      category: 'Animals',
    },
    { word: 'RABBIT', hint: 'Hops and loves carrots', category: 'Animals' },
    { word: 'TURTLE', hint: 'Slow animal with a shell', category: 'Animals' },
    {
      word: 'MONKEY',
      hint: 'Swings from trees and loves bananas',
      category: 'Animals',
    },
    { word: 'CAMEL', hint: 'Desert animal with humps', category: 'Animals' },
    {
      word: 'OTTER',
      hint: 'Playful swimmer that floats on its back',
      category: 'Animals',
    },
    {
      word: 'PANDA',
      hint: 'Black and white bamboo eater',
      category: 'Animals',
    },
    {
      word: 'KOALA',
      hint: 'Sleepy Australian tree hugger',
      category: 'Animals',
    },

    // Food
    { word: 'LEMON', hint: 'Sour yellow fruit', category: 'Food' },
    { word: 'BREAD', hint: 'Baked from dough', category: 'Food' },
    { word: 'BUTTER', hint: 'Spread it on toast', category: 'Food' },
    {
      word: 'PIZZA',
      hint: 'An Italian dish with cheese and toppings',
      category: 'Food',
    },
    { word: 'APPLE', hint: 'Keeps the doctor away', category: 'Food' },
    {
      word: 'GRAPE',
      hint: 'Grows in bunches and makes wine',
      category: 'Food',
    },
    { word: 'MANGO', hint: 'Sweet tropical fruit', category: 'Food' },
    { word: 'PEACH', hint: 'Fuzzy orange fruit', category: 'Food' },
    { word: 'BACON', hint: 'Crispy breakfast strips', category: 'Food' },
    { word: 'CHEESE', hint: 'Made from milk, loved by mice', category: 'Food' },
    { word: 'COOKIE', hint: 'Sweet baked treat with chips', category: 'Food' },
    { word: 'SUGAR', hint: 'Makes things sweet', category: 'Food' },
    { word: 'HONEY', hint: 'Golden syrup from bees', category: 'Food' },
    { word: 'ONION', hint: 'Makes you cry when chopped', category: 'Food' },
    { word: 'PASTA', hint: 'Spaghetti and macaroni', category: 'Food' },
    { word: 'SALAD', hint: 'A bowl of leafy greens', category: 'Food' },
    { word: 'CARROT', hint: 'Orange root vegetable', category: 'Food' },
    { word: 'POTATO', hint: 'Becomes fries or mash', category: 'Food' },

    // Nature
    { word: 'CLOUD', hint: 'Floats in the sky', category: 'Nature' },
    { word: 'CACTUS', hint: 'Desert spiky plant', category: 'Nature' },
    { word: 'FOREST', hint: 'Dense area of trees', category: 'Nature' },
    { word: 'FROZEN', hint: 'Turned to ice', category: 'Nature' },
    { word: 'PLANET', hint: 'Orbits a star', category: 'Nature' },
    { word: 'RIVER', hint: 'Flowing body of water', category: 'Nature' },
    { word: 'OCEAN', hint: 'Vast salty water', category: 'Nature' },
    { word: 'BEACH', hint: 'Sandy shore by the sea', category: 'Nature' },
    { word: 'STORM', hint: 'Wind, rain and thunder', category: 'Nature' },
    { word: 'DESERT', hint: 'Hot, dry and sandy', category: 'Nature' },
    { word: 'JUNGLE', hint: 'Dense tropical rainforest', category: 'Nature' },
    { word: 'ISLAND', hint: 'Land surrounded by water', category: 'Nature' },
    { word: 'VALLEY', hint: 'Low land between hills', category: 'Nature' },
    { word: 'FLOWER', hint: 'Blooms with colorful petals', category: 'Nature' },
    {
      word: 'GARDEN',
      hint: 'Where flowers and vegetables grow',
      category: 'Nature',
    },

    // Objects
    { word: 'SWORD', hint: 'Medieval weapon', category: 'Objects' },
    { word: 'CANDLE', hint: 'Burns with a flame', category: 'Objects' },
    { word: 'ROCKET', hint: 'Goes to outer space', category: 'Objects' },
    { word: 'MIRROR', hint: 'Shows your reflection', category: 'Objects' },
    { word: 'CHAIR', hint: 'You sit on it', category: 'Objects' },
    { word: 'TABLE', hint: 'Dinner is served on it', category: 'Objects' },
    { word: 'CLOCK', hint: 'Tells the time', category: 'Objects' },
    { word: 'PHONE', hint: 'Used to call people', category: 'Objects' },
    {
      word: 'BRUSH',
      hint: 'Used to tidy your hair or teeth',
      category: 'Objects',
    },
    { word: 'WALLET', hint: 'Holds cash and cards', category: 'Objects' },
    { word: 'BOTTLE', hint: 'Holds water or soda', category: 'Objects' },
    {
      word: 'BASKET',
      hint: 'Woven container for picnics',
      category: 'Objects',
    },
    { word: 'HAMMER', hint: 'Drives in nails', category: 'Objects' },
    { word: 'PENCIL', hint: 'Writes and has an eraser', category: 'Objects' },
    { word: 'WINDOW', hint: 'Glass opening in a wall', category: 'Objects' },
    { word: 'PILLOW', hint: 'Rests under your head', category: 'Objects' },
    {
      word: 'SCARF',
      hint: 'Wrapped around your neck in winter',
      category: 'Objects',
    },
    {
      word: 'TICKET',
      hint: 'Gets you into a movie or concert',
      category: 'Objects',
    },
    { word: 'ANCHOR', hint: 'Keeps a ship from drifting', category: 'Objects' },
    { word: 'CAMERA', hint: 'Takes photographs', category: 'Objects' },

    // Music
    { word: 'PIANO', hint: 'Has 88 keys', category: 'Music' },
    { word: 'GUITAR', hint: 'Six-stringed instrument', category: 'Music' },
    {
      word: 'FLUTE',
      hint: 'Wind instrument you blow across',
      category: 'Music',
    },
    { word: 'VIOLIN', hint: 'Played with a bow', category: 'Music' },
    { word: 'CHOIR', hint: 'Group of singers', category: 'Music' },
    { word: 'MELODY', hint: 'The tune of a song', category: 'Music' },
    { word: 'RHYTHM', hint: 'The beat of the music', category: 'Music' },
    {
      word: 'CELLO',
      hint: 'Large string instrument played seated',
      category: 'Music',
    },
    { word: 'BANJO', hint: 'Twangy string instrument', category: 'Music' },
    {
      word: 'ORGAN',
      hint: 'Keyboard instrument found in churches',
      category: 'Music',
    },

    // Places
    { word: 'BRIDGE', hint: 'Spans over water', category: 'Places' },
    { word: 'CASTLE', hint: 'Where a king lives', category: 'Places' },
    { word: 'SCHOOL', hint: 'Where students learn', category: 'Places' },
    { word: 'MARKET', hint: 'Where vendors sell goods', category: 'Places' },
    {
      word: 'CIRCUS',
      hint: 'Clowns and acrobats perform here',
      category: 'Places',
    },
    { word: 'TEMPLE', hint: 'A place of worship', category: 'Places' },
    { word: 'TOWER', hint: 'Tall, narrow building', category: 'Places' },
    { word: 'PALACE', hint: 'Royal residence', category: 'Places' },
    {
      word: 'HOTEL',
      hint: 'Where travelers stay overnight',
      category: 'Places',
    },
    { word: 'CHURCH', hint: 'Christian place of worship', category: 'Places' },
    { word: 'MUSEUM', hint: 'Displays art and artifacts', category: 'Places' },
    { word: 'HARBOR', hint: 'Where boats dock', category: 'Places' },

    // Other
    { word: 'ROBOT', hint: 'A machine that mimics people', category: 'Other' },
    {
      word: 'PIRATE',
      hint: 'Sails the seas hunting treasure',
      category: 'Other',
    },
    { word: 'WIZARD', hint: 'Casts spells with a wand', category: 'Other' },
    {
      word: 'DRAGON',
      hint: 'Fire-breathing mythical beast',
      category: 'Other',
    },
    { word: 'MAGIC', hint: 'Spells and tricks', category: 'Other' },
  ],

  HARD: [
    // Animals
    { word: 'DOLPHIN', hint: 'Intelligent marine mammal', category: 'Animals' },
    { word: 'PENGUIN', hint: 'Flightless Antarctic bird', category: 'Animals' },
    { word: 'BUFFALO', hint: 'Large horned bovine', category: 'Animals' },
    { word: 'GORILLA', hint: 'Largest great ape', category: 'Animals' },
    { word: 'LOBSTER', hint: 'Red crustacean', category: 'Animals' },
    {
      word: 'ELEPHANT',
      hint: 'Largest land animal, has a trunk',
      category: 'Animals',
    },
    {
      word: 'GIRAFFE',
      hint: 'Tallest animal with a long neck',
      category: 'Animals',
    },
    { word: 'LEOPARD', hint: 'Spotted big cat', category: 'Animals' },
    { word: 'CHEETAH', hint: 'Fastest land animal', category: 'Animals' },
    {
      word: 'HAMSTER',
      hint: 'Small pet that runs on a wheel',
      category: 'Animals',
    },
    {
      word: 'OCTOPUS',
      hint: 'Eight arms and lots of ink',
      category: 'Animals',
    },
    {
      word: 'SCORPION',
      hint: 'Desert arachnid with a stinging tail',
      category: 'Animals',
    },
    {
      word: 'KANGAROO',
      hint: 'Hops and carries a joey in a pouch',
      category: 'Animals',
    },
    { word: 'PORCUPINE', hint: 'Covered in sharp quills', category: 'Animals' },
    {
      word: 'SQUIRREL',
      hint: 'Buries acorns and climbs trees',
      category: 'Animals',
    },
    { word: 'BUTTERFLY', hint: 'Starts as a caterpillar', category: 'Animals' },
    {
      word: 'CROCODILE',
      hint: 'Large reptile with powerful jaws',
      category: 'Animals',
    },
    {
      word: 'FLAMINGO',
      hint: 'Pink bird that stands on one leg',
      category: 'Animals',
    },
    {
      word: 'PELICAN',
      hint: 'Bird with a big throat pouch',
      category: 'Animals',
    },
    { word: 'OSTRICH', hint: 'Largest bird, cannot fly', category: 'Animals' },
    {
      word: 'HEDGEHOG',
      hint: 'Small spiky garden visitor',
      category: 'Animals',
    },

    // Food
    { word: 'PUMPKIN', hint: 'Carved at Halloween', category: 'Food' },
    {
      word: 'SANDWICH',
      hint: 'Filling between two slices of bread',
      category: 'Food',
    },
    {
      word: 'PANCAKE',
      hint: 'Flat breakfast treat with syrup',
      category: 'Food',
    },
    { word: 'SPAGHETTI', hint: 'Long thin Italian noodles', category: 'Food' },
    {
      word: 'CHOCOLATE',
      hint: 'Sweet treat made from cocoa',
      category: 'Food',
    },
    {
      word: 'BROCCOLI',
      hint: 'Green vegetable shaped like a tiny tree',
      category: 'Food',
    },
    {
      word: 'CUCUMBER',
      hint: 'Cool green vegetable that makes pickles',
      category: 'Food',
    },
    {
      word: 'MUSHROOM',
      hint: 'A fungus often found on pizza',
      category: 'Food',
    },
    {
      word: 'AVOCADO',
      hint: 'Green fruit used to make guacamole',
      category: 'Food',
    },
    {
      word: 'CABBAGE',
      hint: 'Leafy round vegetable used in coleslaw',
      category: 'Food',
    },
    { word: 'PINEAPPLE', hint: 'Spiky tropical fruit', category: 'Food' },
    {
      word: 'BLUEBERRY',
      hint: 'Small blue fruit in muffins',
      category: 'Food',
    },
    {
      word: 'COCONUT',
      hint: 'Hairy tropical shell with milk inside',
      category: 'Food',
    },
    { word: 'LASAGNA', hint: 'Layered Italian pasta bake', category: 'Food' },
    { word: 'SAUSAGE', hint: 'Ground meat in a casing', category: 'Food' },

    // Nature
    { word: 'VOLCANO', hint: 'Erupts with lava', category: 'Nature' },
    { word: 'ECLIPSE', hint: 'Moon blocks the sun', category: 'Nature' },
    { word: 'THUNDER', hint: 'Follows lightning', category: 'Nature' },
    { word: 'CRYSTAL', hint: 'Clear mineral structure', category: 'Nature' },
    { word: 'MOUNTAIN', hint: 'Very tall landform', category: 'Nature' },
    { word: 'RAINBOW', hint: 'Seven colors after a storm', category: 'Nature' },
    {
      word: 'WATERFALL',
      hint: 'Water plunging over a cliff',
      category: 'Nature',
    },
    { word: 'TORNADO', hint: 'Spinning funnel of wind', category: 'Nature' },
    { word: 'HURRICANE', hint: 'Giant tropical storm', category: 'Nature' },
    { word: 'GLACIER', hint: 'Slow-moving river of ice', category: 'Nature' },
    { word: 'SUNSHINE', hint: 'Bright light from the sun', category: 'Nature' },
    {
      word: 'LIGHTNING',
      hint: 'Flash of electricity in the sky',
      category: 'Nature',
    },
    {
      word: 'BLIZZARD',
      hint: 'Severe snowstorm with strong winds',
      category: 'Nature',
    },
    {
      word: 'SEASHORE',
      hint: 'Where the land meets the ocean',
      category: 'Nature',
    },
    { word: 'SUNRISE', hint: 'When the day begins', category: 'Nature' },
    { word: 'MOONLIGHT', hint: 'Soft glow at night', category: 'Nature' },

    // Objects
    { word: 'BLANKET', hint: 'Keeps you warm at night', category: 'Objects' },
    { word: 'COMPASS', hint: 'Points to the north', category: 'Objects' },
    { word: 'CHIMNEY', hint: 'Smoke rises through it', category: 'Objects' },
    { word: 'LANTERN', hint: 'Portable light source', category: 'Objects' },
    {
      word: 'UMBRELLA',
      hint: 'Keeps you dry in the rain',
      category: 'Objects',
    },
    {
      word: 'TELEPHONE',
      hint: 'Old-fashioned device for calling',
      category: 'Objects',
    },
    { word: 'KEYBOARD', hint: 'You type on it', category: 'Objects' },
    {
      word: 'BACKPACK',
      hint: 'Carried on your shoulders to school',
      category: 'Objects',
    },
    {
      word: 'SCISSORS',
      hint: 'Cuts paper with two blades',
      category: 'Objects',
    },
    { word: 'TELESCOPE', hint: 'Used to view the stars', category: 'Objects' },
    {
      word: 'NOTEBOOK',
      hint: 'Paper pages bound together for writing',
      category: 'Objects',
    },
    { word: 'CALENDAR', hint: 'Shows days and months', category: 'Objects' },
    {
      word: 'ELEVATOR',
      hint: 'Carries you between floors',
      category: 'Objects',
    },
    { word: 'SUITCASE', hint: 'Packed for a trip', category: 'Objects' },
    {
      word: 'BLENDER',
      hint: 'Kitchen appliance that makes smoothies',
      category: 'Objects',
    },
    { word: 'MATTRESS', hint: 'Soft part of a bed', category: 'Objects' },
    { word: 'TREASURE', hint: 'Buried by pirates', category: 'Objects' },
    {
      word: 'TRACTOR',
      hint: 'Farm vehicle with big wheels',
      category: 'Objects',
    },

    // Places
    { word: 'KINGDOM', hint: 'Land ruled by a king', category: 'Places' },
    { word: 'PYRAMID', hint: 'Ancient Egyptian structure', category: 'Places' },
    { word: 'LIBRARY', hint: 'Full of books', category: 'Places' },
    {
      word: 'HOSPITAL',
      hint: 'Where doctors treat patients',
      category: 'Places',
    },
    {
      word: 'AIRPORT',
      hint: 'Where planes take off and land',
      category: 'Places',
    },
    { word: 'STADIUM', hint: 'Where fans watch big games', category: 'Places' },
    { word: 'CATHEDRAL', hint: 'Large, grand church', category: 'Places' },
    {
      word: 'FORTRESS',
      hint: 'Heavily fortified stronghold',
      category: 'Places',
    },
    { word: 'VILLAGE', hint: 'A small rural community', category: 'Places' },
    { word: 'THEATRE', hint: 'Where plays are performed', category: 'Places' },
    { word: 'ORCHARD', hint: 'Field of fruit trees', category: 'Places' },
    { word: 'KITCHEN', hint: 'Where meals are cooked', category: 'Places' },
    { word: 'BEDROOM', hint: 'Where you sleep', category: 'Places' },
    {
      word: 'BALCONY',
      hint: 'Small platform jutting from an upper floor',
      category: 'Places',
    },
    {
      word: 'PHARMACY',
      hint: 'Where you pick up medicine',
      category: 'Places',
    },

    // Music
    {
      word: 'TRUMPET',
      hint: 'Brass instrument with three valves',
      category: 'Music',
    },
    {
      word: 'TROMBONE',
      hint: 'Brass instrument with a slide',
      category: 'Music',
    },
    {
      word: 'CLARINET',
      hint: 'Woodwind instrument with a single reed',
      category: 'Music',
    },
    { word: 'SAXOPHONE', hint: 'Curved jazz instrument', category: 'Music' },
    {
      word: 'SYMPHONY',
      hint: 'Long piece for a full orchestra',
      category: 'Music',
    },
    {
      word: 'ORCHESTRA',
      hint: 'Large group of classical musicians',
      category: 'Music',
    },
    {
      word: 'HARMONY',
      hint: 'Notes sounding pleasant together',
      category: 'Music',
    },
    { word: 'CONCERT', hint: 'Live musical performance', category: 'Music' },

    // Other
    { word: 'TRIUMPH', hint: 'A great victory', category: 'Other' },
    { word: 'PHANTOM', hint: 'A ghost or apparition', category: 'Other' },
    { word: 'EMPEROR', hint: 'Ruler of an empire', category: 'Other' },
    {
      word: 'ADVENTURE',
      hint: 'An exciting and daring journey',
      category: 'Other',
    },
    { word: 'MYSTERY', hint: 'Something puzzling to solve', category: 'Other' },
    { word: 'CHAMPION', hint: 'The winner of a contest', category: 'Other' },
    { word: 'SORCERER', hint: 'Practitioner of dark magic', category: 'Other' },
  ],
};

/**
 *
 * This function retrieves a specified number of random words from the word bank based
 * on the given difficulty level.
 *
 * @param difficulty
 * @param count
 * @returns {*[]}
 */
export function getWordsForDifficulty(difficulty, count = 5) {
  const pool = [...WORD_BANK[difficulty]];
  const selected = [];
  while (selected.length < count && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    selected.push(pool.splice(idx, 1)[0]);
  }
  return selected;
}

/**
 *
 * This function scrambles the letters of a given word to create a new arrangement.
 * It ensures that the scrambled version is different from the original word, attempting
 * up to 20 times to achieve this.
 *
 * @param word
 * @returns {*}
 */
export function scrambleWord(word) {
  const letters = word.split('');
  // Guarantee it's different from the original
  let scrambled;
  let attempts = 0;
  do {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    scrambled = letters.join('');
    attempts++;
  } while (scrambled === word && attempts < 20);
  return scrambled;
}
