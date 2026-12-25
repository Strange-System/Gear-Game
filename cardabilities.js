function makeDealDamage(num, times = 1, target = "choose") {

    const ability = function() {
        this.dealDamage(num, times, target);
    };

    ability.type = "dealDamage";
    ability.num = num;
    ability.times = times;
    ability.target = target;

    return ability;
}

function dealDamage(card, num, times, target) {
// TODO: make object "card" do "num" damage "times" times, to "target" target.
// "target" can be player, choose, randomonce, or randomeach.
// player means its an attack that hurts the player. Presumably will generally be enemy cards only.
// choose means it will prompt the player to choose unless there is only one opponent.
// random means a random opponent. Opponents never need their own version of this
// because there's only one player.
}

function makeDoNothing() {

    const ability = function() {
        this.doNothing();
    };

    ability.type = "doNothing";
    // ability.var1 = var1;

    return ability;

}

function doNothing(card) {}

function makePass(id) {

    const ability = function() {
        this.pass(id);
    };

    ability.type = "pass";
    ability.id = id;

    return ability;
}

function pass(card, id) {
// TODO: make the card pass your identity
// make it have some kind of visual ideally
}

function makeHeal(num, times = 1) {

    const ability = function() {
        this.heal(num, times);
    };

    ability.type = "heal";
    ability.num = num;
    ability.times = times;

    return ability;
}

function heal(card, num, times) {
// TODO: make object "card" do "num" damage "times" times, to "target" target.
// "target" can be player, choose, randomonce, or randomeach.
// player means its an attack that hurts the player. Presumably will generally be enemy cards only.
// choose means it will prompt the player to choose unless there is only one opponent.
// random means a random opponent. Opponents never need their own version of this
// because there's only one player.
}