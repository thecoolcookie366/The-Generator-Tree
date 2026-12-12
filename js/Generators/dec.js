addLayer("dec", {
    name: "dec", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "ε", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#53ac00",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Decent Generators"
    },
    requires: new Decimal(6), // Can be a function that takes requirement increases into account
    resource: "decent generators", // Name of prestige currency
    baseResource: "alright generators", // Name of resource prestige is based on
    baseAmount() {return player.alr.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.8, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasMilestone('p',19)},
    autoPrestige() {return hasMilestone('p',19)},
    canBuyMax() {return hasMilestone('p',19)},
    autoUpgrade() {return hasMilestone('a', 0)},
    effect() {
        return player.alr.points.add(1).mul(player.points.pow(0.1))
    },
    effectDescription() {
        return "and with the help of money and alright gens, it is multiplying your money by x" + format(tmp[this.layer].effect)
    },
    upgrades: {
        11: {
            title: "Increasingly Powerful",
            description: "Unlock the last 4 awful generator upgrades.",
            cost: new Decimal(2),
            unlocked(){return hasMilestone('xp',3)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#333333',
                        'color': '#ffffff',
                    }
                }
            },
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "upgrades",
    ],
    branches:['alr'],
    row: 4, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',19) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})