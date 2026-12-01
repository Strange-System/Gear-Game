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
    // This stuff here is for passive movement vvv
    push();
    translate(gearslist[i].progx, gearslist[i].progy + (Hper * 0.5 * (sin((animFrame * 1.5)+(i*72)))));
    push ();
    rotate((gearslist[i].position * 45) + sin((animFrame/2.1 + 90)+(i*72)));
    // Then this next line vvv places the image with those pieces.
  image(gearslist[i].file, 0, 0, gearslist[i].progdia, gearslist[i].progdia);
  pop ();
    push();
    noStroke();
    fill(0);
    circle(0, 0, gearslist[i].progdia/3);
    stroke(255);
    noFill();
    strokeWeight(gearslist[i].progdia/100);
    line(0, -gearslist[i].progdia/6, 0, gearslist[i].progdia/6);
    line(0, 0, -gearslist[i].progdia/6, 0);
    textAlign(CENTER, CENTER);
    textSize(gearslist[i].progdia/15);
    noStroke();
    if (gearslist[i].displayfailtopay < 0) {
      gearslist[i].displayfailtopay = 0
    }
    const white = color('white')
    const red = color('red')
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
    
    if (gearslist[i].slots[j].card === null) {
    image(gearslist[i].slots[j].file, gearslist[i].slots[j].x, gearslist[i].slots[j].y, gearslist[i].slots[j].w, gearslist[i].slots[j].h);
    }

  }
}