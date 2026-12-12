addLayer("xp", {
    name: "xp", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "🔷", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#0000bb",
    nodeStyle: {
        background: "radial-gradient( #0000bb, #000000)",
       backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
       color: "rgb(0, 0, 0)",
    },
    tooltip() { 
        return formatWhole(player[this.layer].points) + " XP"
    },
    requires: new Decimal(1.7014118e38), // Can be a function that takes requirement increases into account
    resource: "XP", // Name of prestige currency
    baseResource: "money", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 5.4321, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('xp', 11)) mult = mult.mul(2.5)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    getResetGain() {
        if (this.baseAmount().lt(this.requires)) return new Decimal(0)
        let gain = this.baseAmount().div(this.requires).pow(this.exponent).mul(this.gainMult()).pow(this.gainExp())
        let baseCap = new Decimal(999999999)
        let extraCap = tmp.lv.effect
        let totalCap = baseCap.add(extraCap)
        return gain.min(totalCap)
    },
    passiveGeneration() {
        let Gen = 0
        if (hasMilestone('p',11)) Gen = 1
        return Gen
    },
    effect() {
        let power = new Decimal(0.02)
        if (hasMilestone('xp', 2)) power = new Decimal(0.03)
        return player[this.layer].points.add(1).pow(power)
    },
    effectDescription() {
        if (hasMilestone('xp', 0)) return "multiplying your money by x" + format(tmp[this.layer].effect)
        else return "which is doing literally nothing. Unless..."
    },
    resetsNothing() {return hasMilestone('p',11)},
    upgrades: {
        11: {
            title: "Levels when?",
            description: "x2.5 XP. Also, as a way to get back faster, x12.1212 money.",
            cost: new Decimal(1e39),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasMilestone('p',11)},
        },
        12: {
            title: "An XP boost would be so useless!",
            description: "Which is why you will get a x225 money boost!",
            cost: new Decimal(34359738368),
            unlocked(){return hasMilestone('xp',1)},
        },
        13: {
            title: "Do the repeat!",
            description: "x550 money!",
            cost: new Decimal(68719476736),
            unlocked(){return hasMilestone('xp',1)},
        },
        14: {
            title: "Hey what is this upgrade doing here!",
            description: "x1e45 money.",
            cost: new Decimal("1e13105"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked(){return hasUpgrade('awf',44)},
        },
    },
    milestones: {
        0: {
        requirementDescription: "<h3><span>This is NOT how this works (1,000 XP)</span></h3>",
        effectDescription: "<i>XP now multiplies your money. How generic!</i>",
        done() { return player.xp.points.gte(1e3) },
        },
        1: {
        requirementDescription: "<h3><span>Wait, i'm already hardcapped? (1e10 XP)</span></h3>",
        effectDescription: "<i>You may only get (1e9 - 1) XP/s. Unlock some more XP upgrades!</i>",
        done() { return player.xp.points.gte(1e10) },
        },
        2: {
        requirementDescription: "<h3><span>But something is wrong... (1.11e44 XP)</span></h3>",
        effectDescription: "<i>But this has to be it! What could possibly go wrong? Improve the XP boost formula...</i>",
        done() { return player.xp.points.gte(1.11e44) },
        },
        3: {
        requirementDescription: "<h3><span>[REDACTED] (1e3,970 XP)</span></h3>",
        effectDescription: "<i>One second I need to generate 1 mediocre generator, until you hit 100. Also, check decent gens.</i>",
        done() { return player.xp.points.gte("1e3970") },
        unlocked(){return hasMilestone('p',19)},
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffffff',
                        'border-color': '#ffffff'
                    }
                }
            },
        },
    },
    branches:['med'],
    row: 2, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',11) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})