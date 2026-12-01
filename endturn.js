let Turn = "player"
let activeGear = 0

function checkEndTurnButton(){
    if (Turn === "player" &&
        mouseX > endTurn.X &&
        mouseX < endTurn.X + endTurn.W &&
        mouseY > endTurn.Y &&
        mouseY < endTurn.Y + endTurn.H &&
        player.heldcard === false){
            endPlayerTurn();
            return true;
    }
    
    return false;
}

 function endPlayerTurn(){
    for (let g of gearslist){
        g.rotationsDone = 0;
    }
    activeGear = 0
    Turn = "gear";
 }
