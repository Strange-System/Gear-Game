let selectedCard = -1;
let draggingCard = -1;
// not sure if these variables still do anything but I'm scared to touch them ^^^

function keyPressed() {
if (key === 'n') {
  initGear();
}

if (key === 'h') {
  player.health -= 1;
}

if (key === 't') {
  player.identity = "Tough"
}

if (key === 'w') {
  player.identity = "Wrath"
}

if (key === 'r') {
  player.identity = "Reason"
}

if (key === 's') {
  player.identity = "Sorrow"
}

if (key === 'c') {
  player.identity = "Creative"
}

if (key === 'p') {
  player.identity = "Panic"
}

if (key === 'm') {
  if (player.statuses.includes("manic")) {
    player.statuses = [];
  } else {
    player.statuses = ["manic"]
  }
}

if (key === 'f') {
  if (player.statuses.includes("fear")) {
    player.statuses = [];
  } else {
    player.statuses = ["fear"]
  }
}
if (key === '1' && keyIsDown(SHIFT)){
  Turn = "player"
}

if (key === '1' && keyIsDown(ALT)) {
  frameRate(60); // 60 FPS
}

if (key === '2' && keyIsDown(ALT)) {
  frameRate(30); // 30 FPS
}

if (key === '3' && keyIsDown(ALT)) {
  frameRate(15); // 15 FPS
}

if (key === '4' && keyIsDown(ALT)) {
  frameRate(10); // 10 FPS
}

if (key === 'b') {
  for (let slot of gearslist[0].slots) {
    slot.broke = random() < 0.5;
  }
}
}








