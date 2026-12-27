// TODO: add a hand of cards. Make it so if you click a card in your hand,
// clicking a slot moves the card into the slot and places it there.
// Make a variable in the slots in makegears.js that measures the card within.

    // How to do this ^^^
    // Priority number 1: Make a class for "card" objects.
    // DONE

    // Priority number 2: Give these card objects a "zone" variable.
    // This will measure where the card is. For now, it'll either be "play" or "hand"
    // but down the line it could also be "deck" or "discard" or more
    // DONE

    // Priority number 3: OUTDATED INSTRUCTION AND ALSO DONE

    // Priority number 4: Make it so any card that has a zone value of "hand" appears
    // at the bottom of the screen. You can either make it a maximum of 10, or make it
    // potentially infinite if you wanna get fancy, like I did with the gears.

    // Priority number 5: Add a variable to the slots named something like "card"
    // that can have a card object placed inside it. This can allow a slot to determine
    // what card is within it. This will be crucial down the line.

    // Priority number 6: Make it so when you click a card, something happens visually to suggest
    // that you've selected it. Perhaps have it raise a bit, get slightly bigger,
    // and hover a bit ambiently.
    // Then, make it so if you click a slot, it goes to that slot.
    // Optional, but you could jump the gun and make it animated too, so it moves instead
    // of snapping into place instantly.
    // Make it so when you play the card, the zone switches to "play", and the card fits into the slot.

// TODO: make it so a right click on a card displays the card so you can read what it does.

    // Basically, just make it so if you right click a card, it shows a copy of it big on screen
    // so you can read it. Then make any left or right click get rid of the preview.

// TODO (HARD!!): make a deck, discard, and hand system, to measure cards no matter where they are,
// and to lay the groundwork to allow you to build a deck as you go.

    // The most important key part of this, is to create lists that contain the cards.
    // It may be best to have a list for all your cards in any place of your deck,
    // and then a series of sub-lists for cards wherever else they may be.

class Card {
  // the Ab components are abilities.
  // The str components are strings. Will soon be removed from the function inputs, and be automated.
  // when inputting abilities, put it in the format of an array like so:
  // [ makeability1(inputs), makeability2(inputs) ]
  // etc.
  constructor(title, energy, TAb, WAb, RAb, CAb, PAb, SAb, playables, x, y, w) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.zone = "hand";
    this.title = String(title);
    this.TAb = TAb;
    this.WAb = WAb;
    this.RAb = RAb; 
    this.CAb = CAb;
    this.PAb = PAb;
    this.SAb = SAb;
    this.Tough = getAbilityText(TAb);
    this.Wrath = getAbilityText(WAb);
    this.Panic = getAbilityText(PAb);
    this.Creative = getAbilityText(CAb);
    this.Sorrow = getAbilityText(SAb);
    this.Reason = getAbilityText(RAb);
    this.slot = null;
    this.handX = x;
    this.handY = y;
    this.playable = playables;
    this.energy = energy;
  }

  get h() {
    return this.w * 7/5;
  }

  dealDamage(num, times = 1, target = "choose") {
    dealDamage(this, num, times, target);
  }

  doNothing() {
    doNothing(this);
  }

  pass(id) {
    pass(this, id);
  }

  heal(num, times = 1) {
    heal(this, num, times)
  }

  block(num, times = 1) {
    block(this, num, times)
  }

  applyStatus(target, statone, onecount, stattwo, twocount, statthree, threecount) {
    applyStatus(this, target, statone, onecount, stattwo, twocount, statthree, threecount)
  }
}


      // a code for constructing ability description strings based on what the abilities are.
      function getAbilityText(abilities) {

          if (!abilities || abilities.length === 0) {
              return null;
          }

          let descriptions = [];

          for (const ability of abilities) {

              if (ability.type === "dealDamage") {

                  let str = `Deal ${ability.num} damage`;

                  if (ability.times > 1) {
                      str += ` ${ability.times} times`;
                  }

                  if (ability.target === "randomonce") {
                      str += " to a random enemy";
                  } else if (ability.target === "randomeach") {
                      str += " to random enemies";
                  }

                  descriptions.push(str + ".");
              }

              if (ability.type === "doNothing") {
                  let str = "Do nothing";
                  descriptions.push(str + ".");
              }

              if (ability.type === "pass") {

                  let str = `Pass to ${ability.id}`;

                  descriptions.push(str + ".");
              }

              if (ability.type === "heal") {

                  let str = `Heal ${ability.num} hp`;

                  if (ability.times > 1) {
                      str += ` ${ability.times} times`;
                  }

                  descriptions.push(str + ".");
              }

              if (ability.type === "block") {

                  let str = `Gain ${ability.num} block`;

                  if (ability.times > 1) {
                      str += ` ${ability.times} times`;
                  }

                  descriptions.push(str + ".");
              }

              if (ability.type === "applyStatus") {

                let str;

                if (ability.target === "self") {
                      str = `Gain ${ability.onecount} ${ability.statone}`;
                  } else {
                      str = `Apply ${ability.onecount} ${ability.statone}`;
                  }

                if (ability.statthree !== null) {
                  str += `, ${ability.twocount} ${ability.stattwo}, and ${ability.threecount} ${ability.statthree}`;
                } else if (ability.stattwo !== null) {
                  str += ` and ${ability.twocount} ${ability.stattwo}`;
                }

                if (ability.target === "random") {
                  str += " to a random enemy";
                }

                  descriptions.push(str + ".");
              }
          }

          return descriptions.length > 0 ? descriptions.join("\n") : null;
      }


//Kai's code for card placement and selection
function rendercards() {
  push();
  imageMode(CENTER);

  for (let i = 0; i < cards.length; i++) {

    if (cards[i].slot !== null) {
      cards[i].x = cards[i].slot.x;
      cards[i].y = cards[i].slot.y;
      cards[i].w = cards[i].slot.w;
    }

    if (cards[i].zone === "play") {

      let cardY = cards[i].y;

    
      if (selectedCard === i) {
        cardY -= 3 * Hper;
      }

      textSize(cards[i].w * 0.15);
      drawcard(i);
      
    }
  }
  // two separate for loops so that hand is rendered after play
  for (let i = 0; i < cards.length; i++) {

    if (cards[i].slot !== null) {
      cards[i].x = cards[i].slot.x;
      cards[i].y = cards[i].slot.y;
      cards[i].w = cards[i].slot.w;
    }

    if (cards[i].zone === "hand") {

      let cardY = cards[i].y;

    
      if (selectedCard === i) {
        cardY -= 3 * Hper;
      }
      
      textSize(cards[i].w * 0.15);
      drawcard(i);
      

    }
  }

  for (let i = 0; i < cards.length; i++) {
    if (cards[i].zone === "hand" || cards[i].zone === "play") {

    }
  }

  pop();
}

function drawcard(i) {
// "draw" as in like, make the picture of, not as in draw from your deck

  let w = cards[i].w;
  let h = cards[i].h;
  let top = -h*2/5 + h*5/72 + w/24;
  let bottom = h*11/24 - w/24;
  let cellW = w*5/12;
  let cellH = (bottom - top + (.1/9.29 * Hper))/3;

  strokeWeight(cards[i].w/12)

  rectMode(CENTER);
  textAlign(CENTER, CENTER);

  if (cards[i].Tough !== null) {
    push();
    strokeWeight(cards[i].w/22)
    stroke('#646668');
    fill('#cccccc');
    rect(cards[i].x - cellW/2, cards[i].y + top + cellH/2, cellW - w/24, cellH - w/24)
    noStroke();
    fill('#000000');
    bettertext(String(cards[i].Tough), cards[i].x - cellW/2.1, cards[i].y + top + cellH/2, (cellW - w/24 - cards[i].w/10), (cellH - w/24 - cards[i].h/10), true, true, true, false, true)
    pop();
  }
  
  if (cards[i].Wrath !== null) {
    push();
    strokeWeight(cards[i].w/22)
    stroke('#f90200');
    fill('#ea9998');
    rect(cards[i].x + cellW/2, cards[i].y + top + cellH/2, cellW - w/24, cellH - w/24)
    noStroke();
    fill('#000000');
    bettertext(String(cards[i].Wrath), cards[i].x + cellW/1.9, cards[i].y + top + cellH/2, (cellW - w/24 - cards[i].w/10), (cellH - w/24 - cards[i].h/10), true, true, true, false, true)
    pop();
  }

  if (cards[i].Reason !== null) {
    push();
    strokeWeight(cards[i].w/22)
    stroke('#9641ff');
    fill('#b4a7d8');
    rect(cards[i].x - cellW/2, cards[i].y + top + cellH*3/2, cellW - w/24, cellH - w/24)
    noStroke();
    fill('#000000');
    bettertext(String(cards[i].Reason), cards[i].x - cellW/2.1, cards[i].y + top + cellH*3/2, (cellW - w/24 - cards[i].w/10), (cellH - w/24 - cards[i].h/10), true, true, true, false, true)
    pop();
  }

  if (cards[i].Creative !== null) {
    push();
    strokeWeight(cards[i].w/22)
    stroke('#6ba751');
    fill('#b5d7a7');
    rect(cards[i].x + cellW/2, cards[i].y + top + cellH*3/2, cellW - w/24, cellH - w/24)
    noStroke();
    fill('#000000');
    bettertext(String(cards[i].Creative), cards[i].x + cellW/1.9, cards[i].y + top + cellH*3/2, (cellW - w/24 - cards[i].w/10), (cellH - w/24 - cards[i].h/10), true, true, true, false, true)
    pop();
  }

  if (cards[i].Panic !== null) {
    push();
    strokeWeight(cards[i].w/22)
    stroke('#f1c331');
    fill('#ffe699');
    rect(cards[i].x - cellW/2, cards[i].y + top + cellH*5/2, cellW - w/24, cellH - w/24)
    noStroke();
    fill('#000000');
    bettertext(String(cards[i].Panic), cards[i].x - cellW/2.1, cards[i].y + top + cellH*5/2, (cellW - w/24 - cards[i].w/10), (cellH - w/24 - cards[i].h/10), true, true, true, false, true)
    pop();
  }

  if (cards[i].Sorrow !== null) {
    push();
    strokeWeight(cards[i].w/22)
    stroke('#3d77da');
    fill('#a5c2f5');
    rect(cards[i].x + cellW/2, cards[i].y + top + cellH*5/2, cellW - w/24, cellH - w/24)
    noStroke();
    fill('#000000');
    bettertext(String(cards[i].Sorrow), cards[i].x + cellW/1.9, cards[i].y + top + cellH*5/2, (cellW - w/24 - cards[i].w/10), (cellH - w/24 - cards[i].h/10), true, true, true, false, true)
    pop();
  }


  push();
  stroke(255); 
  
  noFill(); 
  rect(cards[i].x, cards[i].y, cards[i].w*11/12, cards[i].h*11/12, cards[i].w/12)
  pop();

  push();
  stroke(255);
  fill(255);
  rect(cards[i].x, cards[i].y-(cards[i].h*2/5), cards[i].w*11/12, cards[i].h*5/36, cards[i].w/12)
  pop();

  push();
  strokeWeight(cards[i].w/30)
  stroke('#e09200');
  fill('#ffa318');
  translate(cards[i].x+cards[i].w/2.2, cards[i].y-cards[i].h/2.2);
  circle(0, 0, cards[i].w/3);
  stroke('#000000');
  fill('#ffffff');
  const FTEO = 0.6;
  // Find the energy offset
  if (String(cards[i].energy).length <= 1) {
    bettertext(String(cards[i].energy), FTEO*cards[i].w/36, 0, cards[i].w/5, cards[i].w/5, true, true, true, true)
  } else if (String(cards[i].energy).length <= 2) {
    bettertext(String(cards[i].energy), FTEO*cards[i].w/72, 0, cards[i].w/5, cards[i].w/5, true, true, true, true)
  } else {
    bettertext(String(cards[i].energy), FTEO*cards[i].w/108, 0, cards[i].w/5, cards[i].w/5, true, true, true, true)
  }

// note to self, this works GREAT for the single digits (specifically the 5 cost test, but I assume it'd work just as well for other single digit numbers)
// but for the double digits or more it's still really goin wacky.
// which would make me think the first offset applied to all three would be best but it seems like when you get to more
// digits, the individual identities have it wrongly offset in different ways
// so idk WHAT is going on here ^^^
// TODO: Figure this shit out. Did I forget to align text to center or something?
// Be very careful though because the manual offset system was the closest and most effective out of 2 hours of bugfixing... so don't be stupid

  pop();

    push();
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(cards[i].w * 0.15);
    bettertext(cards[i].title, cards[i].x, cards[i].y-(cards[i].h * 0.4), cards[i].w*4/7, cards[i].h*5/41, true, true, true, true);
    pop();

  push();
  strokeWeight(cards[i].w/50)
  stroke('#646668');
  if (cards[i].playable[0] == false) {
    fill('#c4c4c4');
  } else {
    fill('#f6040a');
  }
  translate(cards[i].x, cards[i].y);
  triangle(cards[i].w*10/24, 0, cards[i].w*13/24, cards[i].h*1/15, cards[i].w*13/24, -cards[i].h*1/15)

  if (cards[i].playable[1] == false) {
    fill('#c4c4c4');
  } else {
    fill('#f6040a');
  }
  push();
  translate(cards[i].w*11/23, cards[i].h*7/15);
  const xof = cards[i].w*12/23
  const yof = cards[i].h*7/15
  rotate(45);
  triangle(cards[i].w*10/24-xof, cards[i].h*7/15-yof, cards[i].w*13/24-xof, cards[i].h*8/15-yof, cards[i].w*13/24-xof, cards[i].h*6/15-yof)
  pop();

  if (cards[i].playable[2] == false) {
    fill('#c4c4c4');
  } else {
    fill('#f6040a');
  }
  triangle(0, cards[i].h*10.5/24, cards[i].w*1/12, cards[i].h*13/24, -cards[i].w*1/12, cards[i].h*13/24)

  if (cards[i].playable[3] == false) {
    fill('#c4c4c4');
  } else {
    fill('#f6040a');
  }
  push();
  scale(-1, 1);
  translate(cards[i].w*11/23, cards[i].h*7/15);
  rotate(45);
  triangle(cards[i].w*10/24-xof, cards[i].h*7/15-yof, cards[i].w*13/24-xof, cards[i].h*8/15-yof, cards[i].w*13/24-xof, cards[i].h*6/15-yof)
  pop();


  rotate(180);

  if (cards[i].playable[4] == false) {
    fill('#c4c4c4');
  } else {
    fill('#f6040a');
  }
  triangle(cards[i].w*10/24, 0, cards[i].w*13/24, cards[i].h*1/15, cards[i].w*13/24, -cards[i].h*1/15)

  if (cards[i].playable[5] == false) {
    fill('#c4c4c4');
  } else {
    fill('#f6040a');
  }
  push();
  translate(cards[i].w*11/23, cards[i].h*7/15);
  rotate(45);
  triangle(cards[i].w*10/24-xof, cards[i].h*7/15-yof, cards[i].w*13/24-xof, cards[i].h*8/15-yof, cards[i].w*13/24-xof, cards[i].h*6/15-yof)
  pop();

  if (cards[i].playable[6] == false) {
    fill('#c4c4c4');
  } else {
    fill('#f6040a');
  }
  triangle(0, cards[i].h*10.5/24, cards[i].w*1/12, cards[i].h*13/24, -cards[i].w*1/12, cards[i].h*13/24)

  if (cards[i].playable[7] == false) {
    fill('#c4c4c4');
  } else {
    fill('#f6040a');
  }
  push();
  const POCA = 1.2
  //"push out corner arrow"
  scale(-1, 1);
  translate(cards[i].w*11*POCA/23, cards[i].h*7*POCA/15);
  rotate(45);
  triangle(cards[i].w*10/24-xof, cards[i].h*7/15-yof, cards[i].w*13/24-xof, cards[i].h*8/15-yof, cards[i].w*13/24-xof, cards[i].h*6/15-yof)
  pop();

  translate();
  pop();
}