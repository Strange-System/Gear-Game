function calculateCards() {
  for (let i = 0; i < gearslist.length; i++) {
    gearslist[i].powused = 0
  }

  for (let i = 0; i < cards.length; i++) {
    if (cards[i].slot !== null) {
      cards[i].slot.gear.powused += cards[i].energy;
    }
  }
}