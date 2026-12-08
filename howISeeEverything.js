let oas = 1;
// object animation speed

let latestObjAnim = 0;

// make sure this runs BEFORE profile updates vvv
function updateImages(list) {

let p = player.identity;

    if (list.includes("Gear") && objects[p]?.Gear?.length > 0) {
        if (identitychange || millis() - latestObjAnim >= 200/oas) {
          let frames = objects[p].Gear;
            for (let i = 0; i < gearslist.length; i++) {
                let current = frames.indexOf(gearslist[i].file);
                gearslist[i].file = frames[(current + 1) % frames.length];
            }
        }
    } else if (list.includes("Gear")) {
        if (identitychange || millis() - latestObjAnim >= 200/oas) {
            for (let i = 0; i < gearslist.length; i++) {
                gearslist[i].file = GEARDEFAULTIMAGE;
            }
        } 
    }

    if (list.includes("Slots") && objects[p]?.Slot?.length > 0) {
        if (identitychange || millis() - latestObjAnim >= 200/oas) {
            //TODO: Change this to be slots instead of gears
          let frames = objects[p].Gear;
            for (let i = 0; i < gearslist.length; i++) {
                let current = frames.indexOf(gearslist[i].file);
                gearslist[i].file = frames[(current + 1) % frames.length];
            }
        }
    } else if (list.includes("Slots")) {
        if (identitychange || millis() - latestObjAnim >= 200/oas) {
            for (let i = 0; i < gearslist.length; i++) {
                gearslist[i].file = GEARDEFAULTIMAGE;
            }
        } 
    }

  if (millis() - latestObjAnim >= 200/oas) {
    latestObjAnim = millis();
}

}