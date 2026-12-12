let Wper;
let Hper;
// These are "Width Percent" and "Height Percent" variables
// used to make the game scale to any screen size
// Just about anything physical should include these variables
// Or else it'll look different from screen to screen
let gsnd123;
//"gearsound123", this allows the gear sounds to be played randomly
// and without repetition. The 123 is because those are the only
// values it could be at first. Though that might change.
let GEARDEFAULTIMAGE;
// This is the gear image
let EMPTYSLOT;
// This is the picture of a bubble of an empty slot
let cardTemplate;

let emptyMagnify;

let profileerrorimg;
//the image that'll show if no sprites for the profile are found

//Kais variable for select sound
let selectSound;

// I added a card template image you can use. :)
const gearslist = [];
// A grand list of gears. Within this list, there are objects.
// Those objects are the gears.
// Within those gear objects, there are lists.
// Within those lists, are objects. These objects are the slots.
// Don't get overwhelmed, it sounds like a lot but I promise you can keep up.
const cards = [];

// animSpeedMulti changes the speed of all animations except player profile animations vvv
const animSpeedMulti = 0.6;
let animSpeed = 1;
let animFrame = 0;
// a framecount that adjusts for framerate to instead count time ^^^

const Fnt = {
  Tough: null,
  Wrath: null,
  Reason: null,
  Creative: null,
  Panic: null,
  Sorrow: null,
}

const player = {
  health: 100,
  maxHealth: 100,
  statuses: ["mania", "fear", "bleed", "poison"],
  image: null,
  imageoverlay: null,
  imageoverlaytwo: null,
  heldcard: false,
  identity: "Reason",
  broken: false
}
const enemy = {
  health: 100,
  maxHealth: 200,
  statuses: [],
  image: null,
  imageoverlay: null,
  imageoverlaytwo: null

};

const endTurn = {
  X: 0,
  Y: 0,
  W: 0,
  H: 0
}

let profiles = {};
let objects = {};

let pas = 1;
// profile animation speed. 1 Is normal, 2 is 2x as fast, 0.5 is 50% speed

let identitychange = false;
// this will change to true if the player was a different identity last frame. For snap changes.

let lastframeidentity
// will be the identity equipped last frame, makes identitychange check work

let latestprofanim = 0

let GearSounds = {
  turn1: [],
  turn2: [],
  turn3: [],
  idx1: 0,
  idx2: 0,
  idx3: 0,
}
// an object to hold the gear sounds, and their indexes, so that they can be played without cutting.
// This thing is a mess, you don't really need to understand it
// unless you want to add more sounds, in which case just follow the format.

let white
let red

let toughName = "Tough";
let wrathName = "Wrath";
let reasonName = "Reason";
let creativeName = "Creative";
let panicName = "Panic";
let sorrowName = "Sorrow";

const magnifyLens = {
  empty: null,
  x: 0,
  y: 0,
  w: 0,
  h: 0,
}

async function setup() {
  if (windowWidth * 9 / 16 < windowHeight) {
    createCanvas(windowWidth, windowWidth * 9 / 16);
  } else {
    createCanvas(windowHeight * 16 / 9, windowHeight);
  }
  drawingContext.imageSmoothingEnabled = true;
  drawingContext.imageSmoothingQuality = "high";
  noLoop();
  angleMode(DEGREES);
  imageMode(CENTER);
  Wper = width / 100;
  Hper = height / 100;
  white = color(255, 255, 255)
  red = color(255, 0, 0)
  GEARDEFAULTIMAGE = await loadImage("./assets/Gear.png");
  Fnt.Tough = await loadFont("./assets/Fonts/InstrumentSerif-Regular.ttf");
  Fnt.Wrath = await loadFont("./assets/Fonts/Caveat/Caveat-Bold.ttf");
  Fnt.Reason = await loadFont("./assets/Fonts/Tiny5Duo/Tiny5Duo-Bold.ttf");
  Fnt.Creative = await loadFont("./assets/Fonts/MedievalSharp-Regular.ttf");
  Fnt.Panic = await loadFont("./assets/Fonts/NothingYouCouldDo-Regular.ttf");
  Fnt.Sorrow = await loadFont("./assets/Fonts/ClickerScript-Regular.ttf");
  EMPTYSLOT = await loadImage("./assets/Cards/emptyslot.png");
  cardTemplate = await loadImage("./assets/Cards/cardTemplate.png");
  profileerrorimg = await loadImage("./assets/Profile/ProfileError.png")
  emptyMagnify = await loadImage("./assets/EmptyMagnify.png")

  magnifyLens.empty = emptyMagnify
  magnifyLens.x = 2 * Wper
  magnifyLens.y = 2 * Wper
  magnifyLens.w = 30 * Hper
  magnifyLens.h = 30 * Hper

  gsnd123 = floor(random(1,4));

  document.documentElement.style.cursor = 'none';
  
// Tried to do this stuff with a for loop,
// but use of loading things in a for loop makes it return an error
// because it thinks it's an infinite loop. Prob wouldn't do this anymore in local, but why bother changing it now
  let t1_a = await loadSound("/assets/Sounds/Gearturn1.mp3");
  let t1_b = await loadSound("/assets/Sounds/Gearturn1.mp3");
  let t1_c = await loadSound("/assets/Sounds/Gearturn1.mp3");
// Loading three copies to prevent cutting on repeat.
// HIGHLY situational and probably not even worth the effort
// But it will help like 1% of the time... maybe
  let t2_a = await loadSound("/assets/Sounds/Gearturn2.mp3");
  let t2_b = await loadSound("/assets/Sounds/Gearturn2.mp3");
  let t2_c = await loadSound("/assets/Sounds/Gearturn2.mp3");

  let t3_a = await loadSound("./assets/Sounds/Gearturn3.mp3");
  let t3_b = await loadSound("./assets/Sounds/Gearturn3.mp3");
  let t3_c = await loadSound("./assets/Sounds/Gearturn3.mp3");
    
  t1_a.amp(0.4); t1_b.amp(0.4); t1_c.amp(0.4);
  t2_a.amp(0.55); t2_b.amp(0.55); t2_c.amp(0.55);
  t3_a.amp(0.45); t3_b.amp(0.45); t3_c.amp(0.45);
  
  GearSounds.turn1 = [t1_a, t1_b, t1_c];
  GearSounds.turn2 = [t2_a, t2_b, t2_c];
  GearSounds.turn3 = [t3_a, t3_b, t3_c];

  initGear();

  cards.push(new Card("Test", 5, [], "Tough Ability", [], "Wrath Ability", [], "Reason Ability", [], "Creative Ability", [], "Panic Ability", [], "Sorrow Ability", [1,1,1,1,1,1,1,1], 40 * Wper, 90 * Hper, 7 * Wper));
  cards.push(new Card("Test", 25, [], "Tough Ability", [], "Wrath Ability", [], "Reason Ability", [], "Creative Ability", [], "Panic Ability", [], "Sorrow Ability", [1,1,1,1,1,1,0,1], 50 * Wper, 90 * Hper, 7 * Wper));
  cards.push(new Card("Test", 100, [], "Tough Ability", [], "Wrath Ability", [], "Reason Ability", [], "Creative Ability", [], "Panic Ability", [], "Sorrow Ability", [0,0,0,1,0,1,1,0], 60 * Wper, 90 * Hper, 7 * Wper));
  cards.push(new Card("Also a test", 10, null, null, null, null, null, null, [], "Creative Ability", [], "Panic Ability", [], "Sorrow Ability", [1,1,0,0,0,0,0,1], 70 * Wper, 90 * Hper, 7 * Wper));
  cards.push(new Card("But oh dear, what happens if you put a lot of text in?", 15, [], "Tough Ability", null, null, null, null, null, null, null, null, [], "Different Sorrow Ability", [1,1,1,0,0,0,0,1], 80 * Wper, 90 * Hper, 7 * Wper));

  selectSound = await loadSound("./assets/Sounds/CardSelect.mp3");

  await loadProfiles();
  await loadObjectsByProfile();

  loop();
}



// This stuff down here gets real crazy vvv

  async function loadProfiles() {
    const structure = await loadJSON("./assets/Profile/profiles.json");

    for (const profileName of Object.keys(structure)) {
        profiles[profileName] = {};

        for (const stateName of structure[profileName]) {
            profiles[profileName][stateName] = [];

            let imageNumber = 1;

            while (true) {
                const path = `./assets/Profile/${profileName}/${stateName}/${profileName}${stateName}${imageNumber}.png`;

                try {
                    const img = await loadImage(path);
                    profiles[profileName][stateName].push(img);
                    imageNumber++;
                } catch (error) {
                    break;
                }
            }
        }
    }
}

  async function loadObjectsByProfile() {
    const structure = await loadJSON("./assets/Objects/objects.json");

    for (const profileName of Object.keys(structure)) {
        objects[profileName] = {};

        for (const objectName of structure[profileName]) {
            objects[profileName][objectName] = [];

            let imageNumber = 1;

            while (true) {
                const path = `./assets/Objects/${profileName}/${objectName}/${profileName}${objectName}${imageNumber}.png`;

                try {
                    const img = await loadImage(path);
                    objects[profileName][objectName].push(img);
                    imageNumber++;
                } catch (error) {
                    break;
                }
            }
        }
    }
}