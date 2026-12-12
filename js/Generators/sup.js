addLayer("sup", {
    name: "sup", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "κ", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#0000ff",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Supreme Generators" 
    },
    requires() {
        let costs = [
            new Decimal("1e6"),
            new Decimal("1e9"),
            new Decimal("(e^12500)2"),
            new Decimal("(e^1.79e308)2"),
        ]
        let currentPoints = player[this.layer].points.toNumber()
        return costs[currentPoints]
    },
    resource: "supreme generators", // Name of prestige currency
    baseResource: "money", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasMilestone('a',5)},
    autoPrestige() {return hasMilestone('a',5)},
    effectDescription() {
        return "it's almost... amazing."
    },
    upgrades: {
        11: {
            title: "The Timewall Tree- wait, that's taken?",
            description: "Welcome back! x1e500,000,000 money. It's a style, of sorts.",
            cost: new Decimal("1800"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
        },
        12: {
            title: "Is this hardcap preventing us?",
            description: "^^5 money. Don't worry, this is the biggest you'll see for now.",
            cost: new Decimal("1e500000003"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
        },
        13: {
            title: "Break Infinity",
            description: "Unlock... something? (the hardcap is gone.)",
            cost: new Decimal("(e^6)2"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
        },
        14: {
            title: "Flawed.",
            description: "...?",
            cost: new Decimal("3"),
        },
        21: {
            title: "It is part of life.",
            description: "Unlock the [REDACTED]",
            cost: new Decimal("(e^1e15)2"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "upgrades",
    ],
    branches:['flw'],
    row: 9, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return (hasMilestone('a',5) && !hasMilestone('univ',1)) || Number(player.univ?.challenges?.["21"] || 0) >= 5},
})