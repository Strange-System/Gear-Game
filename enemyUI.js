function renderEnemyUI(health, maxHealth, statuses) {
        const propalscl = 9
        // proportional scale. Was used to fix when the initial measurements weren't made in terms of Wper and Hper

        let margin= width - 312/propalscl * Wper; 

        let portraitSize= 90/propalscl * Wper; 

        

        // health bar 
        let healthX= margin +portraitSize + (12/propalscl * Wper); 
        let healthY= 170/propalscl * Hper + (115/propalscl * Hper); 
        let healthW= 190/propalscl * Wper; 
        let healthH= 25/propalscl * Wper; 

        //status box
        let statusX= margin +portraitSize + (12/propalscl * Wper);
        let statusY= 170/propalscl * Hper + (65/propalscl * Hper); 
        let statusW= 190/propalscl * Wper; 
        let statusH= max(36, statuses.length * 24 + 12)/propalscl * Wper;

      
        
         push();
        
    // status box 
        //background 
        fill(20,20,30,230); 
        stroke(150, 150, 170); 
        strokeWeight(2/9.29 * Hper);
        rect(statusX, statusY - statusH, statusW, statusH, 8/propalscl * Wper);

        // status text
        noStroke();
        fill(255);

  textSize(14);
  textAlign(LEFT, TOP);

  if (statuses.length === 0) {
    bettertext("No Status Effects", statusX + 10/propalscl * Wper, statusY - statusH + 10/propalscl * Wper);
  } else {
    for (let i = 0; i < statuses.length; i++) {
      bettertext(statuses[i], statusX + 10/propalscl * Wper, statusY - statusH + 8/propalscl * Wper + (i * 24/propalscl * Wper));
    }} 
 
 // player portrait box
  fill (0);
  stroke(180);
  strokeWeight(2/9.29 * Hper);
  const portx = margin
  const porty = 170/propalscl * Hper
  const portw = portraitSize
  const porth = portraitSize
  rect(portx, porty,
       portw, porth, 8/propalscl * Wper);

  // enemy profile name
  rect(margin, 170/propalscl * Hper - (45/propalscl * Hper),
       portraitSize, portraitSize/4, 8/propalscl * Wper);
  push();
  noStroke();
  textAlign(CENTER, CENTER)
  
    fill('#3d3d3d');
    bettertext("enemy", margin+portraitSize/9, 170/propalscl * Hper - (45/propalscl * Hper) + portraitSize/8, portraitSize*.8, portraitSize/4*.8, true)
  
  pop();


//   // Draw enemy image 
//   if (enemyImage !== null) {
//     push();
//     imageMode(CORNER);
//     image(enemyImage, round(margin + 4/propalscl * Wper), round(170/propalscl * Hper + 4/propalscl * Wper),
//           round(portraitSize - 8/propalscl * Wper), round(portraitSize - 8/propalscl * Wper));
//     pop();
//   }
//   if (enemy.imageoverlay !== null) {
//     push();
//     imageMode(CORNER);
//     image(enemy.imageoverlay, round(margin + 4/propalscl * Wper), round(170/propalscl * Hper + 4/propalscl * Wper),
//           round(portraitSize - 8/propalscl * Wper), round(portraitSize - 8/propalscl * Wper));
//     pop();
//   }
//   if (enemy.imageoverlaytwo !== null) {
//     push();
//     imageMode(CORNER);
//     image(enemy.imageoverlaytwo, round(margin + 4/propalscl * Wper), round(170/propalscl * Hper + 4/propalscl * Wper),
//           round(portraitSize - 8/propalscl * Wper), round(portraitSize - 8/propalscl * Wper));
//     pop();
//   }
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
  textSize(14);
  textAlign(LEFT, BOTTOM);
  bettertext("Health: " + health + " / " + maxHealth,
       healthX, healthY - 5/propalscl * Wper);





  pop();

}
