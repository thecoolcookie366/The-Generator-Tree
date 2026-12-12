addLayer("good", {
    name: "good", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "ζ", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#28d700",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Good Generators"
    },
    requires: new Decimal(2), // Can be a function that takes requirement increases into account
    resource: "good generators", // Name of prestige currency
    baseResource: "decent generators", // Name of resource prestige is based on
    baseAmount() {return player.dec.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.9, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasMilestone('p',29) || hasUpgrade('good',11)},
    autoPrestige() {return hasMilestone('p',29) || hasUpgrade('med',31)},
    canBuyMax() {return hasMilestone('p',29) || hasUpgrade('good',11)},
    autoUpgrade() {return hasMilestone('a', 0)},
    effect() {
        return player[this.layer].points.add(1).mul(player.points.pow(0.2))
    },
    effectDescription() {
        return "and with the help of money, it is multiplying your money by x" + format(tmp[this.layer].effect)
    },
    upgrades: {
        11: {
            unlocked() {return hasUpgrade("med", 31)},
            title: "#Delegation",
            description: "YOU SO HAVE TO WAIT BUT IT'S SO WORTH IT<br><br>At last an Actual Upgrade! x1e75 to terrible generator gain.",
            cost: new Decimal(2),
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "upgrades",
    ],
    branches:['dec'],
    row: 5, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',29) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})