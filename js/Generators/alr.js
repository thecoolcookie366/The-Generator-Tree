addLayer("alr", {
    name: "alr", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "δ", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#7e8100",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Alright Generators" 
    },
    requires: new Decimal(2), // Can be a function that takes requirement increases into account
    resource: "alright generators", // Name of prestige currency
    baseResource: "mediocre generators", // Name of resource prestige is based on
    baseAmount() {return player.med.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.7, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasMilestone('p',10)},
    autoPrestige() {return hasMilestone('p',10)},
    canBuyMax() {return hasMilestone('p',10)},
    autoUpgrade() {return hasMilestone('a', 0)},
    effect() {
        return player[this.layer].points.add(1).mul(player.points.pow(0.05))
    },
    effectDescription() {
        return "and with the help of money, it is multiplying your money by x" + format(tmp[this.layer].effect)
    },
    upgrades: {
        11: {
            title: "Oh yeah this is GREAT!",
            description: "x12,345 money.",
            cost: new Decimal(2),
            unlocked(){return hasMilestone('p',14)},
        },
        12: {
            title: "Generation 2.0",
            description: "1 awful generator a second. What else?",
            cost: new Decimal(6),
            unlocked(){return hasMilestone('p',19)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#666666',
                        'color': '#ffffff',
                    }
                }
            },
        },
        13: {
            title: "Generation 2.1",
            description: "10 awful generators a second. Now you can reach the 10k cap!",
            cost: new Decimal(7),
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
        14: {
            title: "hey bro do the thing",
            description: "The possibilities are limitless. You can now generate up to 9.0071993e15 terrible generators, and you generate terrible generators based on themselfs.",
            cost: new Decimal(13),
            unlocked(){return hasMilestone('p',33)},
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "upgrades",
    ],
    branches:['med'],
    row: 3, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',10) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})