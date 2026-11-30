let playerTurn = true

function drawEndTurnButton(){
//End Turn Button
if (playerTurn === true){
    push();
    fill("red")
    stroke(150,150,170)
    strokeWeight(2)
    rect(endTurn.X, endTurn.Y, endTurn.W, endTurn.H, 8/propalscl * Wper)
    // text on button
    fill("white")
    textSize(14)
    textAlign(CENTER, CENTER)
    bettertext("End Turn", endTurn.X + endTurn.W/2, endTurn.Y + endTurn.H/2, endTurn.W, endTurn.H, true)
    pop();
}
else if (playerTurn === false){
    push()
    fill("grey")
    stroke(150,150,170)
    strokeWeight(2)
    rect(endTurn.X, endTurn.Y, endTurn.W, endTurn.H, 8/propalscl * Wper)
    // text on button
    fill("white")
    textSize(14)
    textAlign(CENTER, CENTER)
    bettertext("End Turn", endTurn.X + endTurn.W/2, endTurn.Y + endTurn.H/2, endTurn.W, endTurn.H, true)
    pop();
}
}

function checkEndTurnButton(){
    if (mouseX > endTurn.X && mouseX < endTurn.X + endTurn.W && mouseY > endTurn.Y && mouseY < endTurn.Y + endTurn.H){
        if (mouseIsPressed){
            endPlayerTurn();
        }
    }
}

 function endPlayerTurn(){
    playerTurn = false;

 }