addLayer("exc", {
    name: "exc", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "θ", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#00aa55",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Exquisite Generators"
    },
    requires: new Decimal(750), // Can be a function that takes requirement increases into account
    resource: "exquisite generators", // Name of prestige currency
    baseResource: "perfect generators", // Name of resource prestige is based on
    baseAmount() {return player.per.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 1.25, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasMilestone('a',1)},
    autoPrestige() {return hasMilestone('a',1)},
    canBuyMax() {return hasMilestone('a',1)},
    effectDescription() {
        return "unfortunately, you've ran out of boosts for now."
    },
    upgrades: {
        11: {
            title: "The point of no return",
            description: "Unlock the 3rd puzzle layer, Tertiary.",
            cost: new Decimal("1e1e200000"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
        },
        12: {
            title: "Air",
            description: "Air Exponent. ^1e25,000 money.",
            cost: new Decimal("1e1e1e6"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return hasMilestone('a', 2) }
        },
        13: {
            title: "The point of return",
            description: "Do NOT trust upgrade expansions. Or...?",
            cost: new Decimal("1e1e4.4444444e7"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return hasMilestone('a', 2) }
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "upgrades",
    ],
    branches:['per'],
    row: 7, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('a',1) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})