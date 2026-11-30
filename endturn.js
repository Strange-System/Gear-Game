let Turn = "player"

function checkEndTurnButton(){
    if (mouseX > endTurn.X && mouseX < endTurn.X + endTurn.W && mouseY > endTurn.Y && mouseY < endTurn.Y + endTurn.H){
        if (mouseIsPressed){
            endPlayerTurn();
        }
    }
}

 function endPlayerTurn(){
    Turn = "gear";
 }