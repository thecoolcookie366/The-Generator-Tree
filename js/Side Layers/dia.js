addLayer("dia", {
    name: "dia", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "💎", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#00ffff",
    nodeStyle: {
        background: "linear-gradient( #00ffff, #000000)",
       backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
       color: "rgb(0, 0, 0)",
    },
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Diamonds"
    },
    requires: new Decimal(1e6), // Can be a function that takes requirement increases into account
    resource: "diamonds", // Name of prestige currency
    baseResource: "money", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 2, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasMilestone('p',4)},
    autoPrestige() {return hasMilestone('p',4)},
    canBuyMax() {return hasMilestone('p',4)},
    effect() {
        return player[this.layer].points.add(1).pow(2.5)
    },
    effectDescription() {
        return "multiplying your money by x" + format(tmp[this.layer].effect)
    },
    passiveGeneration() {
        let Gen = 0
        if ((hasMilestone('p',27)) || (hasUpgrade("terri", 82))) Gen = 1
        if ((hasMilestone('p',27)) && (hasUpgrade("terri", 82))) Gen = 2
        if ((player.dia.points.gte(100)) && (!hasUpgrade("terri", 82))) Gen = 0
        return Gen
    },
    upgrades: {
        11: {
            title: "<h3><span style='color:#00ffff;'>Generic boost</span></h3>",
            description: "x42 money.",
            cost: new Decimal(7),
            unlocked(){return hasMilestone('p',7)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#119898',
                        'color': '#000000',
                        'box-shadow': '0px 0px 15px #1d808b',
                        'border-color': '#1d808b'
                    }
                }
            },
        },
        12: {
            title: "<h3><span style='color:#00ffff;'>More generic boost</span></h3>",
            description: "x4.2 money.",
            cost: new Decimal(10),
            unlocked(){return hasMilestone('p',9)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#119898',
                        'color': '#000000',
                        'box-shadow': '0px 0px 15px #1d808b',
                        'border-color': '#1d808b'
                    }
                }
            },
        },
        13: {
            title: "<h3><span style='color:#00ffff;'>Me when I make XP boost everything:</span></h3>",
            description: "^2 xp cap. Again.",
            cost: new Decimal(100),
            unlocked(){return hasMilestone('p',27)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#119898',
                        'color': '#000000',
                        'box-shadow': '0px 0px 15px #1d808b',
                        'border-color': '#1d808b'
                    }
                }
            },
        },
        14: {
            title: "<h3><span style='color:#00ffff;'>Hi</span></h3>",
            description: "You can now generate up to 1e9 terrible generators. Start generating 1,000,000 terrible gens/s.",
            cost: new Decimal(436),
            unlocked(){return hasMilestone('snd',0)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#666666',
                        'color': '#ffffff',
                    }
                }
            },
        },
        21: {
            title: "<h3><span style='color:#00ffff;'>Hey wait you're not supposed to get this!</span></h3>",
            description: "You can now generate up to 1,000,500 awful generators. Start generating 10,000 awful gens/s.",
            cost: new Decimal(444),
            unlocked(){return hasUpgrade('dia',14)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#666666',
                        'color': '#ffffff',
                    }
                }
            },
        },
    },
    branches:['awf'],
    row: 1, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',4) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})