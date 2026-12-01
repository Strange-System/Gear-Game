// ok so for each gear in the gearslist it checks if the basepow is less than 100 and if it is,
//then it will add 25 to the basepow and the pow. It does both because the basepow is checked to be under 100
// and the pow is what the player sees.

function addGear(){
    for (let g of gearslist){
        if (g.basepow < 100){
            g.basepow += 25
            g.pow += 25
            return
        }
    }
if (gearslist.length < 4){
    initGear()
}
}