addLayer("per", {
    name: "per", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "η", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        timeSinceUpgrade: 0,
    }},
    color: "#00ff00",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Perfect Generators"
    },
    update(diff) {
        if (hasUpgrade('per', 44)) {
            if (player.p.timeSinceUpgrade === undefined || isNaN(player.p.timeSinceUpgrade)) player.p.timeSinceUpgrade = 0
            player.p.timeSinceUpgrade += diff
        }
    },
    requires: new Decimal(2), // Can be a function that takes requirement increases into account
    resource: "perfect generators", // Name of prestige currency
    baseResource: "good generators", // Name of resource prestige is based on
    baseAmount() {return player.good.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 1, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return (hasMilestone('p',34) && !hasMilestone('univ',1)) || Number(player.univ.challenges["21"] || 0) >= 5},
    autoPrestige() {return (hasMilestone('p',34) && !hasMilestone('univ',1)) || Number(player.univ.challenges["21"] || 0) >= 5},
    canBuyMax() {return (hasMilestone('p',34) && !hasMilestone('univ',1)) || Number(player.univ.challenges["21"] || 0) >= 5},
    autoUpgrade() {return player.p.points.gte("1.796e308")},
    effectDescription() {
        return "which is doing nothing, unfortunately, to prevent inflation.<br><br>Well, at least you can find all sorts of upgrades here!"
    },
    upgrades: {
        11: {
            title: "Welcome.",
            description: "So how do you like the exponents? ^1.025 money, again.",
            cost: new Decimal(0),
            unlocked(){return hasMilestone('p',34)},
        },
        12: {
            title: "Did you really expect something other than an exponent?",
            description: "^1.2 money.",
            cost: new Decimal("1e491640"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',34)},
        },
        13: {
            title: "Cubes.. stuff like that",
            description: "^3 money. How unexpected!",
            cost: new Decimal("1e9.0071993e15"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',34)},
        },
        14: {
            title: " ",
            description: "<h1>Inflate.</h1>",
            cost: new Decimal("1e1000"),
            currencyInternalName: "points",
            currencyLocation() { return player.p },
            currencyDisplayName: "prestiges",
            unlocked(){return hasMilestone('p',34)},
        },
        21: {
            title: "But it looks great (generator)!",
            description: "Why wouldn't this cost great generators? ^1.0025 money",
            cost: new Decimal("1e6754565"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',34)},
        },
        22: {
            title: "Tesseracts.. wait what",
            description: "^4 money.",
            cost: new Decimal("1e9.999e32"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',34)},
        },
        23: {
            title: "VOID",
            description: "The void is coming.",
            cost: new Decimal(1.79e308),
            currencyInternalName: "points",
            currencyLocation() { return player.p },
            currencyDisplayName: "prestiges",
            style() {
                return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff0000',
                        'border-color': '#ff0000'
                }
            },
            unlocked(){return hasMilestone('p',34)},
        },
        24: {
            title: "Why...",
            description: "You've gone too far. Start elevenfolding your prestiges every frame. <i>Why are you like this...</i>",
            cost: new Decimal(2.44e154),
            currencyInternalName: "points",
            currencyLocation() { return player.p },
            currencyDisplayName: "prestiges",
            unlocked(){return hasMilestone('p',34)},
        },
        31: {
            title: "xp :shock:",
            description: "^1,000 xp cap.",
            cost: new Decimal("1e1e100"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',34)},
        },
        32: {
            title: "VOID",
            description: "The void is coming.",
            cost: new Decimal(1.79e308),
            currencyInternalName: "points",
            currencyLocation() { return player.p },
            currencyDisplayName: "prestiges",
            style() {
                return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff0000',
                        'border-color': '#ff0000'
                }
            },
            unlocked(){return hasMilestone('p',34)},
        },
        33: {
            title: "Red and blue, staying true!",
            description: "Really, why did we need a reference? Just take the ^1.005 money and move on...",
            cost: new Decimal("1e8e6"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',34)},
        },
        34: {
            title: "Remember that terrible milestone that gave you a square?",
            description: "^2 money.",
            cost: new Decimal("1e1.01e9"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',34)},
        },
        41: {
            title: "Limitless XP",
            description: "^1.79e308 xp cap.",
            cost: new Decimal("1e1e200"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',34)},
        },
        42: {
            title: "Can finally forget about primary (you already did)",
            description: "^1.001 money.",
            cost: new Decimal(5),
            currencyInternalName: "points",
            currencyLocation() { return player.pri },
            currencyDisplayName: "primary",
            unlocked(){return hasMilestone('p',34)},
        },
        43: {
            title: "Enough with the powers! It's going to inflate!",
            description: "^1.01 money... or something???",
            cost: new Decimal("1e12632000"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',34)},
        },
        44: {
            title: "Upgrade in 5",
            description: "This upgrade is impossible, haha.. well, if you do get this...",
            cost: new Decimal(1),
            unlocked() { return hasMilestone('p', 34) },
            effect() {
                if (!hasUpgrade('per', 44)) return new Decimal(1)
                let seconds = player.p.timeSinceUpgrade || 0
                let t = new Decimal(seconds).max(1)
                let currentPower = Decimal.pow(10, Decimal.pow(10, t))
                let cap = Decimal.pow(10, Decimal.pow(10, 500))
                return currentPower.min(cap)
            },
            effectDisplay() { 
                let seconds = player.p.timeSinceUpgrade || 0
                if (seconds >= 500) return "^" + format(this.effect()) + " <b>(hardcapped)</b>"
                return "^" + format(this.effect()) 
            },
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "upgrades",
    ],
    branches:['good'],
    row: 6, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return (hasMilestone('p',34) && !hasMilestone('univ',1)) || Number(player.univ?.challenges?.["21"] || 0) >= 5},
})