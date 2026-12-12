addLayer("abs", {
    name: "abs", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "λ", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#5500ff",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Absurd Generators" 
    },
    requires: new Decimal(25),
    resource: "absurd generators", // Name of prestige currency
    baseResource: "money", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 3,
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasChallenge('univ',12)},
    autoPrestige() {return hasUpgrade('rad',23)},
    canBuyMax() {return hasUpgrade('rad',23)},
    effectDescription() {
        return "do you like universes?"
    },
    upgrades: {
        11: {
            title: "Full Loop",
            description: "x2 money, one more time.",
            cost: new Decimal("2"),
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {}
        },
        12: {
            title: "Challenging",
            description: "Unlock another Stable? challenge.",
            cost: new Decimal("3"),
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {}
        },
        13: {
            title: "Black Holes are useful!",
            description() {
                let completions = player.univ.challenges[22] || 0
                return "Multiply money gain based on your Stable? Black Hole challenge completions. Currently: x" + format(Decimal.pow(3, completions))
            },
            cost: new Decimal("2500"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 1 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        14: {
            title: "Black Holes are useful! #2",
            description() {
                let completions = player.univ.challenges[22] || 0
                return "Multiply money gain based on your Stable? Black Hole challenge completions, but this is stronger. Currently: x" + format(Decimal.pow(5, completions))
            },
            cost: new Decimal("25000"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 1 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        21: {
            title: "Black Holes are useful! #3",
            description() {
                let completions = player.univ.challenges[22] || 0
                return "Multiply money gain based on your Stable? Black Hole challenge completions, but this is the strongest. Currently: x" + format(Decimal.pow(10, completions))
            },
            cost: new Decimal("10e6"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 3 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        22: {
            title: "Corruption is useful!",
            description() {
                let completions = player.univ.challenges[21] || 1
                return "Multiply money cap in Stable? Black Hole based on your Stable? Universe Corruption challenge completions, but this upgrade thinks that the boost is always at a minimum of 1 completion's effect. Currently: x" + format(Decimal.pow(2500, completions))
            },
            cost: new Decimal("4"),
            unlocked() { return player.univ.challenges[22] >= 3 },
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {}
        },
        23: {
            title: "Corruption is useful! #2",
            description() {
                let completions = player.univ.challenges[21] || 1
                return "Multiply money cap in Stable? Black Hole based on your Stable? Universe Corruption challenge completions, but better. Currently: x" + format(Decimal.pow(25000, completions))
            },
            cost: new Decimal("1e14"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 5 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        24: {
            title: "Corruption is useful! #3",
            description() {
                let completions = player.univ.challenges[21] || 1
                return "Multiply money cap in Stable? Black Hole based on your Stable? Universe Corruption challenge completions, but it's like REALLY good. Currently: x" + format(Decimal.pow(250000, completions))
            },
            cost: new Decimal("1e18"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 5 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        31: {
            title: "Pretty cool, right?",
            description: "x1e10 money cap in black hole.",
            cost: new Decimal("5"),
            unlocked() { return player.univ.challenges[22] >= 8 },
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {}
        },
        32: {
            title: "Repeat",
            description: "Same as last upgrade.",
            cost: new Decimal("1e26"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 10 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        33: {
            title: "Repeated",
            description: "Same as last upgrade.",
            cost: new Decimal("1e30"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 10 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        34: {
            title: "Repeating",
            description: "Same as last upgrade, but twice.",
            cost: new Decimal("2e34"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 10 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        41: {
            title: "Infinite Repeating",
            description: "Same as last upgrade, but thrice.",
            cost: new Decimal("6"),
            unlocked() { return player.univ.challenges[22] >= 16 },
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {}
        },
        42: {
            title: "Eternal Repeating",
            description: "Same as last upgrade, but tenfold.",
            cost: new Decimal("1e45"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 16 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        43: {
            title: "Can you repeat?",
            description: "Same as last upgrade, but hundredfold. Also, Black Hole's cap is instantly reached.",
            cost: new Decimal("1e61"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 26 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        44: {
            title: "I am a repeater. Help.",
            description: "Same as last upgrade, but thousandfold.",
            cost: new Decimal("2e65"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.univ.challenges[22] >= 26 },
            canAfford() { return player.points.gte(this.cost) },
            pay() {}
        },
        51: {
            title: "Repeating.",
            description: "x1e10,000,000 money cap in Black Hole.",
            cost: new Decimal("7"),
            unlocked() { return player.univ.challenges[22] >= 29 },
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {}
        },
        52: {
            title: "...",
            description: "^50 money cap in Black Hole.",
            cost: new Decimal("3200"),
            unlocked() { return player.univ.challenges[22] >= 34 },
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {}
        },
    },
    tabFormat: [
        "main-display",
        ["prestige-button", () => hasUpgrade("rad", 23)],
        "blank",
        "upgrades",
    ],
    branches:['sup'],
    row: 10, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasChallenge('univ',12) && !inChallenge('univ',12) && !inChallenge('univ',22)},


})