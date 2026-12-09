function rotateGear(i) {

//this checks what turn it is, what gear is active, and if the gear has done all its rotations for the turn. If not, it rotates the gear.
  if (Turn === "gear" && activeGear === i && gearslist[i].rotationsDone < gearslist[i].rpt &&gearslist[i].rotanimprog === -1) {
    //This is a messy system to rotate the gear in the mechanical looking way you see. vvv
    gearslist[i].initpos = gearslist[i].position;
    gearslist[i].rotanimprog = 0;
    gearslist[i].rotationsDone++;
  }
  // This turns the gears one at a time
  if (Turn === "gear") {
    let g = gearslist[activeGear]
    // if there are no more gears to rotate, it checks power and all that jazz then it goes back to the players turn, this will be switched to enemy later
    if (g === undefined) {
      addGear()
      Turn = "player"
    }
    // checks if the gear has done all its rotations and if its finished rotating, then moves on to the next gear
    else if (g.rotationsDone >= g.rpt && g.rotanimprog === -1){
      activeGear++
    }
  }

    // This system is better now, and works at all framerates!
  if (gearslist[i].rotanimprog >= 0) {

    let previousCount = gearslist[i].rotanimprog;
    let soundThreshold = 15 - 8 * animSpeedMulti;

    gearslist[i].rotanimprog = min(15,gearslist[i].rotanimprog + animSpeed)

    gearslist[i].position = gearslist[i].initpos + (gearslist[i].rotanimprog ** 2) / 225;

    if (previousCount < soundThreshold && gearslist[i].rotanimprog >= soundThreshold) {
    gearsMakeSound();
    }
    }
  if (gearslist[i].rotanimprog >= 15) {
    gearslist[i].position = gearslist[i].initpos + 1;
    gearslist[i].rotanimprog = -1;
  }
}

function shiftAndDrawGear(i) {

  let p = player.identity;
    // This stuff here is for passive movement vvv
    push();
    translate(gearslist[i].progx, gearslist[i].progy + (Hper * 0.5 * (sin((animFrame * 1.5)+(i*72)))));
    push ();
    rotate((gearslist[i].position * 45) + sin((animFrame/2.1 + 90)+(i*72)));
    // Then this next line vvv places the image with those pieces.
// image(gearslist[i].file, 0, 0, gearslist[i].progdia, gearslist[i].progdia);
    drawGearImage(gearslist[i]);
    // This does extra things, like the center display vvv
  pop ();
    push();
    noStroke();
    fill(0);
    if (p === "Tough") {
      circle(0, 0, gearslist[i].progdia/2.5);
    } else {
      circle(0, 0, gearslist[i].progdia/3);
    }
    stroke(255);
    noFill();
    strokeWeight(gearslist[i].progdia/100);
    if (p === "Tough") {
      push();
      strokeWeight(gearslist[i].progdia/200);
      line(0, -gearslist[i].progdia/5, 0, gearslist[i].progdia/5);
      line(0, 0, -gearslist[i].progdia/5, 0);
      pop();
    } else {
      line(0, -gearslist[i].progdia/6, 0, gearslist[i].progdia/6);
      line(0, 0, -gearslist[i].progdia/6, 0);
    }
    textAlign(CENTER, CENTER);
    textSize(gearslist[i].progdia/15);
    noStroke();
    if (gearslist[i].displayfailtopay < 0) {
      gearslist[i].displayfailtopay = 0
    }
    const powusedcolor = lerpColor(white, red, gearslist[i].displayfailtopay)
    fill (powusedcolor);
    if (gearslist[i].displayfailtopay > 0) {
      gearslist[i].displayfailtopay = Math.max(0, gearslist[i].displayfailtopay - 0.02 * animSpeed);
    }
    bettertext(`${gearslist[i].powused}`, -gearslist[i].progdia/13, -gearslist[i].progdia/17,);
    fill (255, 128, 13);
    bettertext(`${gearslist[i].pow}`, -gearslist[i].progdia/13, gearslist[i].progdia/17,);
    textSize(gearslist[i].progdia/8);
    fill (35, 120, 65);
    bettertext(`${gearslist[i].rpt}`, gearslist[i].progdia/11, 0,);
    pop();
  pop();
    // This makes the gear slots put in the right place while being unrotated vvv
  for (let j = 0; j < gearslist[i].slots.length; j++) {
    gearslist[i].slots[j].pos = (j + gearslist[i].position) % 8;
    gearslist[i].slots[j].w = gearslist[i].progdia / 5
    gearslist[i].slots[j].h = gearslist[i].progdia*5.6 / 20
    gearslist[i].slots[j].x = (gearslist[i].progdia / 2) * cos((gearslist[i].slots[j].pos * 45) + sin((animFrame/2.1 + 90)+(i*72))) + (gearslist[i].progx)
    gearslist[i].slots[j].y = (gearslist[i].progdia / 2) * sin((gearslist[i].slots[j].pos * 45) + sin((animFrame/2.1 + 90)+(i*72))) + (gearslist[i].progy + (Hper * 0.5 * (sin((animFrame * 1.5)+(i*72)))))
    
    if (gearslist[i].slots[j].card === null && gearslist[i].slots[j].broke === false) {
    push();
    tint(lerpColor(white, red, gearslist[i].slots[j].displayinvalidplay));
    image(gearslist[i].slots[j].file, gearslist[i].slots[j].x + (sin((gearslist[i].slots[j].displayinvalidplay ** 2)* 720) * gearslist[i].slots[j].w/20), gearslist[i].slots[j].y, gearslist[i].slots[j].w, gearslist[i].slots[j].h);
    if (gearslist[i].slots[j].displayinvalidplay > 0) {
      gearslist[i].slots[j].displayinvalidplay = Math.max(0, gearslist[i].slots[j].displayinvalidplay - 0.04 * animSpeed);
    }
    pop();
    }

  }
}

function positionGear() {
  for (let i = 0; i < gearslist.length; i++) {
  gearslist[i].dia = 95 * Wper / (gearslist.length + 2)
  gearslist[i].x = (100/(gearslist.length+1))*(i+1) * Wper
  // this part is the most fundamental to the gear positioning.
  // It decides how big a gear SHOULD be, and where it should be,
  // based on how many there are and which of that list
  // this gear is.

  // Everything below in this function is wacky.
  // I did not yet know about the lerp function when I made this.
  // So basically I made a really messy way to create
  // a logarithmic progression of movement.
  // x and y and dia are what those things SHOULD be.
  // progx, progy, and progdia are what those things ARE.

  // This is the dia one.
  if (gearslist[i].progdia < (gearslist[i].dia - (1 * Wper))) {
    gearslist[i].progdia = min(gearslist[i].progdia + (((gearslist[i].dia - gearslist[i].progdia) / 10) + Wper / 2) * animSpeed, gearslist[i].dia);
  } else if (gearslist[i].progdia > (gearslist[i].dia + (1 * Wper))) {
    gearslist[i].progdia = max(gearslist[i].progdia + (((gearslist[i].dia - gearslist[i].progdia) / 10) - Wper / 2) * animSpeed, gearslist[i].dia);
  } else {
    gearslist[i].progdia = gearslist[i].dia
  }

  // This is the x one.
  if (gearslist[i].progx < (gearslist[i].x - (1 * Wper))) {
    gearslist[i].progx = min(gearslist[i].progx + (((gearslist[i].x - gearslist[i].progx) / 10) + Wper / 2) * animSpeed, gearslist[i].x);
  } else if (gearslist[i].progx > (gearslist[i].x + (1 * Wper))) {
    gearslist[i].progx = max(gearslist[i].progx + (((gearslist[i].x - gearslist[i].progx) / 10) - Wper / 2) * animSpeed, gearslist[i].x);
  } else {
    gearslist[i].progx = gearslist[i].x
  }
    
  // this is the y one.
  if (gearslist[i].progy < (gearslist[i].y - (1 * Hper))) {
    gearslist[i].progy = min(gearslist[i].progy + (((gearslist[i].y - gearslist[i].progy) / 10) + Hper / 2) * animSpeed, gearslist[i].y);
  } else if (gearslist[i].progy > (gearslist[i].y + (1 * Hper))) {
    gearslist[i].progy = max(gearslist[i].progy + (((gearslist[i].y - gearslist[i].progy) / 10) - Hper / 2) * animSpeed, gearslist[i].y);
  } else {
    gearslist[i].progy = gearslist[i].y
  }
  }
}


function drawGearImage(gear) {
  let p = player.identity;
  let dia = gear.progdia;

  // Find the corresponding broken animation frame.
  let current = objects[p]?.Gear?.indexOf(gear.file);
  let brokenImg = objects[p]?.GearBroke?.[current];

  // Draw normally if nothing is broken, or if the
  // identity doesn't have broken gear artwork yet.
  if (!brokenImg || !gear.slots.some(slot => slot.broke)) {
    image(gear.file, 0, 0, dia, dia);
    return;
  }

  // If every slot is broken, just draw the broken image.
  if (gear.slots.every(slot => slot.broke)) {
    image(brokenImg, 0, 0, dia, dia);
    return;
  }

  let ctx = drawingContext; 

  // Draw the intact regions, then the broken regions.
  for (let broke of [false, true]) {
    ctx.save();
    ctx.beginPath();

    for (let j = 0; j < gear.slots.length; j++) {
      if (gear.slots[j].broke === broke) {

        let angle = j * Math.PI / 4;
        let halfSlice = Math.PI / 8;

        // Create a 45-degree radial selection.
        ctx.moveTo(0, 0);
        ctx.arc(
          0, 0, dia,
          angle - halfSlice,
          angle + halfSlice
        );
        ctx.closePath();
      }
    }

    // Only draw inside the selected regions.
    ctx.clip();

    image(broke ? brokenImg : gear.file, 0, 0, dia, dia);

    ctx.restore();
  }
}
