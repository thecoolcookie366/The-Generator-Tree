addLayer("med", {
    name: "med", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "γ", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#a95600",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Mediocre Generators"
    },
    requires: new Decimal(6), // Can be a function that takes requirement increases into account
    resource: "mediocre generators", // Name of prestige currency
    baseResource: "awful generators", // Name of resource prestige is based on
    baseAmount() {return player.awf.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.6, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasMilestone('p',6)},
    autoPrestige() {return hasMilestone('p',6)},
    canBuyMax() {return hasMilestone('p',6)},
    autoUpgrade() {return hasMilestone('a', 0)},
    passiveGeneration() {
        let Gen = 0
        if (hasMilestone('xp',3)) Gen = 1
        if ((player.med.points.gte(100)) && (!hasUpgrade("med", 31))) Gen = 0
        return Gen
    },
    effect() {
        return player[this.layer].points.add(1).mul(player.points.pow(0.01))
    },
    effectDescription() {
        return "and with the help of money, it is multiplying your money by x" + format(tmp[this.layer].effect)
    },
    upgrades: {
        11: {
            title: "Multiplied",
            description: "x100 money.",
            cost: new Decimal(2),
            unlocked(){return hasMilestone('p',8)},
        },
        12: {
            title: "Multiplied, again.",
            description: "x1,000 money.",
            cost: new Decimal(4),
            unlocked(){return hasMilestone('p',14)},
        },
        13: {
            title: "Once you buy this you will reach 1e100 money",
            description: "x1e8 money.",
            cost: new Decimal(6),
            unlocked(){return player.terri.points.gte(500)},
        },
        14: {
            title: "It's all XP...",
            description: "^3 the xp cap.",
            cost: new Decimal(25),
            unlocked(){return hasMilestone('p',19)},
        },
        21: {
            title: "Welcome back!",
            description: "^1.01 the xp cap.",
            cost: new Decimal(105),
            unlocked(){return hasMilestone('awf',0)},
        },
        22: {
            title: "Did you forget about these upgrades?",
            description: "^3.33 the xp cap.",
            cost: new Decimal(114),
            unlocked(){return hasMilestone('awf',0)},
        },
        23: {
            title: "Wait, no more xp cap?",
            description: "^1.5 money.",
            cost: new Decimal(115),
            unlocked(){return hasMilestone('p',32)},
        },
        24: {
            title: "The new meta (wait we did this before)",
            description: "^1.1 money.",
            cost: new Decimal(116),
            unlocked(){return hasMilestone('p',32)},
        },
        31: {
            title: "Diabolical",
            description: "Get 1 mediocre generator per second. Also, unlock a good generator upgrade.",
            cost: new Decimal(300),
            unlocked(){return hasUpgrade('terri',83)},
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "upgrades",
    ],
    branches:['awf'],
    row: 2, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',6) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})