addLayer("flw", {
    name: "flw", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "ι", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#0055aa",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Flawless Generators"
    },
    requires() {
        let costs = [
            new Decimal("125"),
            new Decimal("375"),
            new Decimal("5000"),
            new Decimal("2.5e9"),
            new Decimal("1.25e39"),
            new Decimal("3e1076047"),
            new Decimal("(e^1.79e308)2"),
        ]
        let currentPoints = player[this.layer].points.toNumber()
        return costs[currentPoints]
    },
    resource: "flawless generators", // Name of prestige currency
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
    resetsNothing() {return hasMilestone('a',3)},
    autoPrestige() {return hasMilestone('a',3)},
    effectDescription() {
        return "i think these might be a bit buggy (flawed generator :sob:)"
    },
    upgrades: {
        11: {
            title: "Inflation is... gone?",
            description: "+1 money/s, again. Applies after all additions, multiplications, exponents, and the ^0 debuff.",
            cost: new Decimal("1"),
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {},
        },
        12: {
            title: "Can finally have some peace... wait",
            description: "x25 money.",
            cost: new Decimal("2"),
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {},
        },
        13: {
            title: "We need more boosts, right? No, that can cause inflation, remember?",
            description: "x1e6 money.",
            cost: new Decimal("3"),
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {},
        },
        14: {
            title: "First, we play. Then we wait.",
            description: "Boost money based on log(playtime). tip: should wait until it reaches ^5.",
            cost: new Decimal("4"),
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {},
            effect() {
                let timeLog = Math.log10(player.timePlayed + 1)
                let basePower = Math.max(1, timeLog)
                let cappedPower = Math.min(5, basePower)
                return cappedPower
            },
            effectDisplay() { return "^" + format(upgradeEffect(this.layer, this.id), 3) },
        },
        21: {
            title: "Heydere",
            description: "Not sure about this. ^27,953 money.",
            cost: new Decimal("5"),
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {},
        },
        31: {
            title: "[TITLE CARD]",
            description: "^e9.2e18 money. Disable the ^0 debuff.",
            cost: new Decimal("6"),
            canAfford() { return player[this.layer].points.gte(this.cost) },
            pay() {},
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "upgrades",
    ],
    branches:['exc'],
    row: 8, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('a',3) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})