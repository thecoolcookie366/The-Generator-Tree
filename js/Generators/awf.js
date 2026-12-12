addLayer("awf", {
    name: "awf", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "β", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#d42a00",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Awful Generators" 
    },
    requires: new Decimal(8), // Can be a function that takes requirement increases into account
    resource: "awful generators", // Name of prestige currency
    baseResource: "terrible generators", // Name of resource prestige is based on
    baseAmount() {return player.terri.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasMilestone('p',3)},
    autoPrestige() {return hasMilestone('p',3)},
    canBuyMax() {return hasMilestone('p',3)},
    autoUpgrade() {return hasMilestone('a', 0)},
    effect() {
        return player[this.layer].points.add(1)
    },
    effectDescription() {
        return "multiplying your money by x" + format(tmp[this.layer].effect)
    },
    passiveGeneration() {
        let Gen = 0
        if (hasUpgrade('alr',12)) Gen = 1
        if (hasUpgrade('alr',13)) Gen = 10
        if (hasUpgrade('awf',33)) Gen = 100
        if (hasUpgrade('terri',72)) Gen = 1000
        if (hasUpgrade('dia',21)) Gen = 1e4
        if (hasUpgrade('terri',83)) Gen = 1e7
        if (player.awf.points.gte(1e4) && (!hasUpgrade('dia',21)) && (!hasUpgrade("terri", 72))) Gen = 0
        if (player.awf.points.gte(1.0005e6) && (hasUpgrade('dia',21)) && (!hasUpgrade("terri", 72))) Gen = 0
        return Gen
    },
    upgrades: {
        11: {
            title: "The not so finale",
            description: "x25 money.",
            cost: new Decimal(4),
            unlocked(){return hasMilestone('p',5)},
        },
        12: {
            title: "Inbetween",
            description: "x50 money.",
            cost: new Decimal(10),
            unlocked(){return hasMilestone('p',8)},
        },
        13: {
            title: "Is it all multipliers?!",
            description: "x75 money.",
            cost: new Decimal(15),
            unlocked(){return hasMilestone('p',10)},
        },
        14: {
            title: "Maybe a noticable timewall",
            description: "x100 money.",
            cost: new Decimal(16),
            unlocked(){return hasMilestone('p',10)},
        },
        21: {
            title: "And how did the wait go?",
            description: "x1e7 money.",
            cost: new Decimal(34),
            unlocked(){return player.terri.points.gte(400)},
        },
        22: {
            title: "It's called generator tree for a reason",
            description: "Increase terrible generation to 10/s.",
            cost: new Decimal(40),
            unlocked(){return hasMilestone('p',18)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#666666',
                        'color': '#ffffff',
                    }
                }
            },
        },
        23: {
            title: "Okay that's a bit fast...",
            description: "Increase terrible generation to 100/s.",
            cost: new Decimal(50),
            unlocked(){return hasMilestone('p',18)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#666666',
                        'color': '#ffffff',
                    }
                }
            },
        },
        24: {
            title: "OH MY GOD",
            description: "Increase terrible generation to 1,000/s.",
            cost: new Decimal(100),
            unlocked(){return hasMilestone('p',18)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#666666',
                        'color': '#ffffff',
                    }
                }
            },
        },
        31: {
            title: "Ready for the generation?",
            description: "x100 money, one last time.",
            cost: new Decimal(200),
            unlocked(){return hasMilestone('p',18)},
        },
        32: {
            title: "Why are we forgetting about XP?",
            description: "^1.5 the xp cap.",
            cost: new Decimal(500),
            unlocked(){return hasMilestone('p',19)},
        },
        33: {
            title: "Generation 2.2",
            description: "100 awful gens a second. Enjoy!",
            cost: new Decimal(1e3),
            unlocked(){return hasMilestone('p',24)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#666666',
                        'color': '#ffffff',
                    }
                }
            },
        },
        34: {
            title: "Something about money...",
            description: "x1e10 money. Doesn't sound too ridiculous anymore, huh?",
            cost: new Decimal(1e4),
            unlocked(){return hasMilestone('p',24)},
        },
        41: {
            title: "How is this useful in any way.",
            description: "x1e1 (x10) money.",
            cost: new Decimal(12),
            currencyInternalName: "points",
            currencyLocation() { return player.alr },
            currencyDisplayName: "alright generators",
            unlocked() { return hasUpgrade('dec', 11) },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#ff0000',
                        'color': '#000000'
                    }
                }
            },
        },
        42: {
            title: "Still not helping...",
            description: "x1e10 money.",
            cost: new Decimal("1e1067"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return hasUpgrade('awf', 41) },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#00ff00',
                        'color': '#000000'
                    }
                }
            },
        },
        43: {
            title: "Okay now it's getting better",
            description: "x1e100 money.",
            cost: new Decimal("1e1079"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return hasUpgrade('awf', 42) },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#0000ff',
                        'color': '#000000'
                    }
                }
            },
        },
        44: {
            title: "This is the new meta.",
            description: "x1e1<i>0</i>,000 money.",
            cost: new Decimal("1e1199"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return hasUpgrade('awf', 43) },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #d42a00',
                        'border-color': '#d42a00'
                    }
                }
            },
        },
    },
    milestones: {
        0: {
        requirementDescription: "250,000 Awful Generators",
        effectDescription: "<i>Don't you love milestones that are in the wrong spot?<br>Unlock some new Mediocre Generator Upgrades.</i>",
        done() { return player.awf.points.gte(250e3) },
        unlocked(){return hasMilestone('snd',0)},
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#811a00',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #d42a00',
                        'border-color': '#d42a00'
                    }
                }
            },
        },
        1: {
        requirementDescription: "1,000,000 Awful Generators",
        effectDescription: "<i>The first ever exponent boost! ^1.05 money. Exponents apply after all boosts.</i>",
        done() { return player.awf.points.gte(1e6) },
        unlocked(){return hasMilestone('snd',0)},
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#811a00',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #d42a00',
                        'border-color': '#d42a00'
                    }
                }
            },
        },
    },
    clickables: {
        11: {
           display() { return "<h1>Special Offer!</h1>" },
           tooltip() { return "Right now, if you press this button you will be able to skip this timewall!"},
           canClick() { return true },
           unlocked() { return player.terri.points.eq(117) && player.awf.points.eq(15) },
           color() { return "#000000" },
            onClick() {
                player.awf.points = new Decimal(16)
                player.terri.points = new Decimal(118)
            }
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "milestones",
        "upgrades",
        "clickables"
    ],
    branches:['terri'],
    row: 1, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',3) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})