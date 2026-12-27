

function renderplayerUI(health, maxHealth, statuses, playerImage) {
        const propalscl = 9
        // proportional scale. Was used to fix when the initial measurements weren't made in terms of Wper and Hper

        let margin= 20/propalscl * Wper; 

        let portraitSize= 90/propalscl * Wper; 

        // health bar 
        let healthX= margin +portraitSize + (12/propalscl * Wper); 
        let healthY= height - margin - portraitSize + (115/propalscl * Hper); 
        let healthW= 190/propalscl * Wper * sqrt(player.maxHealth) / 10; 
        let healthH= 25/propalscl * Wper; 

        const visibleStatuses = [...new Set(statuses)].sort();

        //status box
        let statusX= margin + portraitSize + (12/propalscl * Wper);
        let statusY= height - margin - portraitSize + (65/propalscl * Hper); 
        let statusW= 110/propalscl * Wper; 
        let statusH= max(36, visibleStatuses.length * 24 + 12)/propalscl * Wper;

      
        
         push();
        //End Turn Button
    push();
    endTurn.X = margin;
    endTurn.Y = height - margin - portraitSize - (90/propalscl * Hper);
    endTurn.W = portraitSize;
    endTurn.H = portraitSize/4;
    // I thought it might be more efficient to check if the values are different before
    // changing them: but apparently not! It's more efficient to change it to itself
    // than to check it first.

    // I also can't just do this upfront at the opener because these variables don't exist yet.
    if (Turn === "player") {
      fill("red")
    }
    else if (Turn === "gear"){
      fill("grey")
    }
    stroke(150,150,170)
    strokeWeight(2/9.29 * Hper)
    rect(endTurn.X, endTurn.Y, endTurn.W, endTurn.H, 8/propalscl * Wper)
    // text on button

    fill("white")
    textSize(14/9.29 * Hper)
    rectMode(CENTER)
    textAlign(CENTER, CENTER)
    // TODO: Add MANUAL adjustments BY IDENTITY to this vvv
    // Unless you are smarter than me, I promise there is NOT a neat and easy trick to fix it. I have no clue why it's offset. I tackled it for two hours
    // and basically ended up going back to the original thing.
    // Unless you're smarter than me, DO IT MANUALLY I SWEAR vvv
    bettertext("End Turn", endTurn.X+endTurn.W/2, endTurn.Y + endTurn.H/2, endTurn.W*.8, endTurn.H*.8, true, true, true, true)
   pop()
    


    // status box 
        //background 
        fill(20,20,30,230); 
        stroke(150, 150, 170); 
        strokeWeight(2/9.29 * Hper);
        rect(statusX, statusY - statusH, statusW, statusH, 8/propalscl * Wper);

        // status text
        noStroke();
        fill(255);

  textSize(14/9.29 * Hper);
  textAlign(LEFT, TOP);

  push();
  textAlign(LEFT, CENTER);
  if (statuses.length === 0) {
    bettertext("No Status Effects", statusX + statusW/10 , statusY - statusH/2, statusW*8/10, statusH*8/10, true);
  } else {
    for (let i = 0; i < visibleStatuses.length; i++) {

        const status = visibleStatuses[i];
        const statusDefinition = statusDefinitions[status];

        const count = statuses.filter(s => s === status).length;

        push();
        fill(statusDefinition?.color ?? "#ffffff");

        bettertext(
            `${statusDefinition?.name ?? status} ${count}`,
            statusX + statusW/10,
            statusY - statusH/2 + (i - (visibleStatuses.length - 1)/2) * 24/propalscl * Wper,
            statusW*8/10,
            (statusH*7/10)/visibleStatuses.length,
            true
        );

        pop();
    }
  }
  pop();
 
 // player portrait box
  fill (0);
  stroke(180);
  strokeWeight(2/9.29 * Hper);
  const portx = margin
  const porty = height - margin - portraitSize
  const portw = portraitSize
  const porth = portraitSize
  rect(portx, porty,
       portw, porth, 8/propalscl * Wper);

  // player profile name
  rect(margin, height - margin - portraitSize - (45/propalscl * Hper),
       portraitSize, portraitSize/4, 8/propalscl * Wper);
  push();
  noStroke();
  textAlign(CENTER, CENTER)
  if (player.identity === "Tough") {
    fill('#3d3d3d');
    bettertext(toughName, margin+portraitSize/9, height - margin - portraitSize - (45/propalscl * Hper) + portraitSize/8, portraitSize*.8, portraitSize/4*.8, true)
  } else if (player.identity === "Wrath") {
    fill('#ff0000');
    bettertext(wrathName, margin+portraitSize/9, height - margin - portraitSize - (45/propalscl * Hper) + portraitSize/8, portraitSize*.8, portraitSize/4*.8, true)
  } else if (player.identity === "Reason") {
    fill('#8400ff');
    bettertext(reasonName, margin+portraitSize/9, height - margin - portraitSize - (45/propalscl * Hper) + portraitSize/8, portraitSize*.8, portraitSize/4*.8, true)
  } else if (player.identity === "Creative") {
    fill('#074e00');
    bettertext(creativeName, margin+portraitSize/9, height - margin - portraitSize - (45/propalscl * Hper) + portraitSize/8, portraitSize*.8, portraitSize/4*.8, true)
  } else if (player.identity === "Panic") {
    fill('#ffee00');
    bettertext(panicName, margin+portraitSize/9, height - margin - portraitSize - (45/propalscl * Hper) + portraitSize/8, portraitSize*.8, portraitSize/4*.8, true)
  } else if (player.identity === "Sorrow") {
    fill('#1100ff');
    stroke('#1100ff');
    strokeWeight(2/9.29 * Hper);
    bettertext(sorrowName, margin+portraitSize/9, height - margin - portraitSize - (45/propalscl * Hper) + portraitSize/8, portraitSize*.8, portraitSize/4*.8, true)
  } else {
    fill('#ffffff');
    bettertext("???", margin+portraitSize/9, height - margin - portraitSize - (45/propalscl * Hper) + portraitSize/8, portraitSize*.8, portraitSize/4*.8, true)
  }
  pop();


  // Draw player image 
  if (playerImage !== null) {
    push();
    imageMode(CORNER);
    image(playerImage, round(margin + 4/propalscl * Wper), round(height - margin - portraitSize + 4/propalscl * Wper),
          round(portraitSize - 8/propalscl * Wper), round(portraitSize - 8/propalscl * Wper));
    pop();
  }
  if (player.imageoverlay !== null) {
    push();
    imageMode(CORNER);
    image(player.imageoverlay, round(margin + 4/propalscl * Wper), round(height - margin - portraitSize + 4/propalscl * Wper),
          round(portraitSize - 8/propalscl * Wper), round(portraitSize - 8/propalscl * Wper));
    pop();
  }
  if (player.imageoverlaytwo !== null) {
    push();
    imageMode(CORNER);
    image(player.imageoverlaytwo, round(margin + 4/propalscl * Wper), round(height - margin - portraitSize + 4/propalscl * Wper),
          round(portraitSize - 8/propalscl * Wper), round(portraitSize - 8/propalscl * Wper));
    pop();
  }
// health bar

//empty 
fill(70, 25, 25);
  stroke(180);
  rect(healthX, healthY, healthW, healthH, 5/propalscl * Wper);

// Calculate remaining health 
  let healthPercent = 0;

  if (maxHealth > 0) {
    healthPercent = constrain(health / maxHealth, 0, 1);
  }

// show remaining amount 
  noStroke();
  fill(40, 190, 80);
  rect(healthX, healthY, healthW * healthPercent, healthH, 5/propalscl * Wper);

  // Health numbers
  fill(255);
  textSize(28/9.29 * Hper);
  textAlign(LEFT, BOTTOM);
  bettertext("Health: " + health + " / " + maxHealth,
       healthX, healthY - 5/propalscl * Wper);





  pop();

  magnify(portx, porty, portw, porth, propalscl, playerImage);
}

function chooseprofileimage() {

let p = player.identity;
let gowild = false
let onepercent = floor(random(1,101))

  if (identitychange === true) {
    latestprofanim = millis() - 300/pas
    // this makes it so if you switch identities, the profile image updates immediately!
  }

  if (player.identity === "Wrath" && onepercent === 1 && player.broken === true) {
    gowild = true;
  }

  if (player.statuses.includes("fear") && profiles[p]?.Fear?.length > 0) {
        if (millis() - latestprofanim >= 200/pas) {
          let frames = profiles[p].Fear;
          let current = frames.indexOf(player.image);

          player.image = frames[(current + 1) % frames.length];
        }
  } else if (player.statuses.includes("manic") && profiles[p]?.Manic?.length > 0 || player.statuses.includes("rage") && profiles[p]?.Manic?.length > 0) {
        if (millis() - latestprofanim >= 200/pas) {
          let frames = profiles[p].Manic;
          let current = frames.indexOf(player.image);

          player.image = frames[(current + 1) % frames.length];
        } 
  } else if (profiles[p]?.Neutral?.length > 0) {
        if (millis() - latestprofanim >= 200/pas) {
          let frames = profiles[p].Neutral;
          let current = frames.indexOf(player.image);

          player.image = frames[(current + 1) % frames.length];
        } 
  } else {
      player.image = profileerrorimg;
  }

  if (player.broken === true) {
    if (player.statuses.includes("fear")) {
      if (profiles[p]?.BrokenFear?.length > 0) {
        if (millis() - latestprofanim >= 200/pas) {
          let frames = profiles[p].BrokenFear;
          let current = frames.indexOf(player.imageoverlaytwo);

          player.imageoverlaytwo = frames[(current + 1) % frames.length];
        }  
      }
    }

    if (profiles[p]?.Broken?.length > 0) {
      if (millis() - latestprofanim >= 200/pas) {
        let frames = profiles[p].Broken;
        let current = frames.indexOf(player.imageoverlay);
        player.imageoverlay = frames[(current + 1) % frames.length];
      }  
    }
    
  } else {
    player.imageoverlay = null;
    player.imageoverlaytwo = null;
  }

  if (millis() - latestprofanim >= 200/pas) {
    latestprofanim = millis();
  }
}

function magnify(portx, porty, portw, porth, propalscl, playerImage) {
  push();
  imageMode(CORNER);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);
  if (mouseX > portx &&
      mouseX < portx + portw &&
      mouseY > porty &&
      mouseY < porty + porth) {
        fill (0);
        stroke(180);
        strokeWeight(3/9.29 * Hper);
        rectMode(CORNER);
        rect(magnifyLens.x, magnifyLens.y, magnifyLens.w, magnifyLens.h, 12/propalscl * Wper);

  if (playerImage !== null) {
    push();
    imageMode(CORNER);
    image(playerImage, magnifyLens.x + magnifyLens.w/18, magnifyLens.y + magnifyLens.h/18, magnifyLens.w*8/9, magnifyLens.h*8/9);
    pop();
  }
  if (player.imageoverlay !== null) {
    push();
    imageMode(CORNER);
    image(player.imageoverlay, magnifyLens.x + magnifyLens.w/18, magnifyLens.y + magnifyLens.h/18, magnifyLens.w*8/9, magnifyLens.h*8/9);
    pop();
  }
  if (player.imageoverlaytwo !== null) {
    push();
    imageMode(CORNER);
    image(player.imageoverlaytwo, magnifyLens.x + magnifyLens.w/18, magnifyLens.y + magnifyLens.h/18, magnifyLens.w*8/9, magnifyLens.h*8/9);
    pop();
  }


  } else {
    let magnified = false;
    
    for (let i = 0; i < cards.length; i++) {
    let card = cards[i];

    if (mouseX > card.x - card.w/2 &&
      mouseX < card.x + card.w/2 &&
      mouseY > card.y - card.h/2 &&
      mouseY < card.y + card.h/2 &&
      (card.zone === "hand" || card.zone === "play") &&
      player.heldcard === false) {
        magnified = true;
        const w = card.w;
        const h = card.h;

        const top = -h*2/5 + h*5/72 + w/24;
        const bottom = h*11/24 - w/24;
        const cellW = w*5/12;
        const cellH = (bottom - top + (.1/9.29 * Hper))/3;

        function mouseOverAbility(col, row) {
        let centerX = card.x + (col === 0 ? -cellW/2 : cellW/2);
        let centerY = card.y + top + cellH * (row + 0.5);

        return (
          abs(mouseX - centerX) <= (cellW - w/24)/2 &&
          abs(mouseY - centerY) <= (cellH - w/24)/2
          );
        }
        
        if (card.Tough !== null && mouseOverAbility(0, 0)) {
          push();
          strokeWeight(magnifyLens.w/22)
          stroke('#646668');
          fill('#cccccc');
          rect(magnifyLens.x+magnifyLens.w/2, magnifyLens.y+magnifyLens.h/2, magnifyLens.w, magnifyLens.h, magnifyLens.w/6)
          noStroke();
          fill('#000000');
          bettertext(String(cards[i].Tough), magnifyLens.x+magnifyLens.w/1.95, magnifyLens.y+magnifyLens.h/2, magnifyLens.w*.8, magnifyLens.h*.8, true, true, true, false, true)
          pop();
        } else if (card.Wrath !== null && mouseOverAbility(1, 0)) {
          push();
          strokeWeight(magnifyLens.w/22)
          stroke('#f90200');
          fill('#ea9998');
          rect(magnifyLens.x+magnifyLens.w/2, magnifyLens.y+magnifyLens.h/2, magnifyLens.w, magnifyLens.h, magnifyLens.w/6)
          noStroke();
          fill('#000000');
          bettertext(String(cards[i].Wrath), magnifyLens.x+magnifyLens.w/1.95, magnifyLens.y+magnifyLens.h/2, magnifyLens.w*.8, magnifyLens.h*.8, true, true, true, false, true)
          pop();
        } else if (card.Reason !== null && mouseOverAbility(0, 1)) {
          push();
          strokeWeight(magnifyLens.w/22)
          stroke('#9641ff');
          fill('#b4a7d8');
          rect(magnifyLens.x+magnifyLens.w/2, magnifyLens.y+magnifyLens.h/2, magnifyLens.w, magnifyLens.h, magnifyLens.w/6)
          noStroke();
          fill('#000000');
          bettertext(String(cards[i].Reason), magnifyLens.x+magnifyLens.w/1.95, magnifyLens.y+magnifyLens.h/2, magnifyLens.w*.8, magnifyLens.h*.8, true, true, true, false, true)
          pop();
        } else if (card.Creative !== null && mouseOverAbility(1, 1)) {
          push();
          strokeWeight(magnifyLens.w/22)
          stroke('#6ba751');
          fill('#b5d7a7');
          rect(magnifyLens.x+magnifyLens.w/2, magnifyLens.y+magnifyLens.h/2, magnifyLens.w, magnifyLens.h, magnifyLens.w/6)
          noStroke();
          fill('#000000');
          bettertext(String(cards[i].Creative), magnifyLens.x+magnifyLens.w/1.95, magnifyLens.y+magnifyLens.h/2, magnifyLens.w*.8, magnifyLens.h*.8, true, true, true, false, true)
          pop();
        } else if (card.Panic !== null && mouseOverAbility(0, 2)) {
          push();
          strokeWeight(magnifyLens.w/22)
          stroke('#f1c331');
          fill('#ffe699');
          rect(magnifyLens.x+magnifyLens.w/2, magnifyLens.y+magnifyLens.h/2, magnifyLens.w, magnifyLens.h, magnifyLens.w/6)
          noStroke();
          fill('#000000');
          bettertext(String(cards[i].Panic), magnifyLens.x+magnifyLens.w/1.95, magnifyLens.y+magnifyLens.h/2, magnifyLens.w*.8, magnifyLens.h*.8, true, true, true, false, true)
          pop();
        } else if (card.Sorrow !== null && mouseOverAbility(1, 2)) {
          push();
          strokeWeight(magnifyLens.w/22)
          stroke('#3d77da');
          fill('#a5c2f5');
          rect(magnifyLens.x+magnifyLens.w/2, magnifyLens.y+magnifyLens.h/2, magnifyLens.w, magnifyLens.h, magnifyLens.w/6)
          noStroke();
          fill('#000000');
          bettertext(String(cards[i].Sorrow), magnifyLens.x+magnifyLens.w/1.95, magnifyLens.y+magnifyLens.h/2, magnifyLens.w*.8, magnifyLens.h*.8, true, true, true, false, true)
          pop();
        } else {
          push();
          strokeWeight(magnifyLens.w/22)
          stroke('#ffffff');
          fill('#ffffff');
          rect(magnifyLens.x+magnifyLens.w/2, magnifyLens.y+magnifyLens.h/2, magnifyLens.w, magnifyLens.h, magnifyLens.w/6)
          noStroke();
          fill('#000000');
          bettertext(String(cards[i].title), magnifyLens.x+magnifyLens.w/1.95, magnifyLens.y+magnifyLens.h/2, magnifyLens.w*.6, magnifyLens.h*.6, true)
          pop();

          push();
          strokeWeight(magnifyLens.w/30)
          stroke('#e09200');
          fill('#ffa318');
          translate(magnifyLens.x+magnifyLens.w*1.75/2, magnifyLens.y+magnifyLens.h*0.25/2);
          circle(0, 0, magnifyLens.w/3);
          stroke('#000000');
          fill('#ffffff');
          const FTMEO = 0.6
          //find the magnify energy offset
          if (String(cards[i].energy).length <= 1) {
            bettertext(String(cards[i].energy), FTMEO*magnifyLens.w/36, 0, magnifyLens.w/5, magnifyLens.w/5, true, true, true, true)
          } else if (String(cards[i].energy).length <= 2) {
            bettertext(String(cards[i].energy), FTMEO*magnifyLens.w/72, 0, magnifyLens.w/5, magnifyLens.w/5, true, true, true, true)
          } else {
            bettertext(String(cards[i].energy), FTMEO*magnifyLens.w/108, 0, magnifyLens.w/5, magnifyLens.w/5, true, true, true, true)
          }
          pop();
        }
      }
    }
    if (magnified === false) {
    image(magnifyLens.empty, magnifyLens.x, magnifyLens.y, magnifyLens.w, magnifyLens.h)
    fill(white);
    noStroke();
    bettertext("Nothing to magnify", magnifyLens.x + magnifyLens.w/1.95, magnifyLens.y + magnifyLens.h/2.05, magnifyLens.w*0.7, magnifyLens.h*0.7, true)
    }
  }
  pop();
}