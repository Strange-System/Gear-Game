let oas = 1;
// object animation speed

let latestObjAnim = 0;

// make sure this runs BEFORE profile updates
function updateImages(list) {

let p = player.identity;

  if (list.includes("Gear") && profiles[p]?.Gear?.length > 1) {
        if (millis() - latestObjAnim >= 200/oas) {
          let frames = profiles[p].Fear;
          let current = frames.indexOf(player.image);

          player.image = frames[(current + 1) % frames.length];
        }
  } else if (player.statuses.includes("manic") && profiles[p]?.Manic?.length > 1) {
        if (millis() - latestObjAnim >= 200/oas) {
          let frames = profiles[p].Manic;
          let current = frames.indexOf(player.image);

          player.image = frames[(current + 1) % frames.length];
        } 
  } else if (profiles[p]?.Neutral?.length > 1) {
        if (millis() - latestObjAnim >= 200/oas) {
          let frames = profiles[p].Neutral;
          let current = frames.indexOf(player.image);

          player.image = frames[(current + 1) % frames.length];
        } 
  } else {
      player.image = profileerrorimg;
  }

  if (player.broken === true) {
    if (player.statuses.includes("fear")) {
      if (profiles[p]?.BrokenFear?.length > 1) {
        if (millis() - latestObjAnim >= 200/oas) {
          let frames = profiles[p].BrokenFear;
          let current = frames.indexOf(player.imageoverlaytwo);

          player.imageoverlaytwo = frames[(current + 1) % frames.length];
        }  
      }
    }

    if (profiles[p]?.Broken?.length > 1) {
      if (millis() - latestObjAnim >= 200/oas) {
        let frames = profiles[p].Broken;
        let current = frames.indexOf(player.imageoverlay);
        player.imageoverlay = frames[(current + 1) % frames.length];
      }  
    }
    
  } else {
    player.imageoverlay = null;
    player.imageoverlaytwo = null;
  }

}