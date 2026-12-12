addLayer("lv", {
    name: "xp", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "🔺", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#bb0000",
    nodeStyle: {
        background: "radial-gradient( #bb0000, #000000)",
       backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
       color: "rgb(0, 0, 0)",
    },
    tooltip() { 
        return "Level " + formatWhole(player[this.layer].points)
    },
    requires: new Decimal(137438953472), // Can be a function that takes requirement increases into account
    resource: "levels", // Name of prestige currency
    baseResource: "XP", // Name of resource prestige is based on
    baseAmount() {return player.xp.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 3, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    effect() {
        let lvl = player[this.layer].points
        if (lvl.eq(0)) return new Decimal(0)
        if (lvl.eq(1)) return new Decimal(1)
        let baseExtra = lvl.mul(5e8).pow(3.5)
        let baseCap = new Decimal(999999999)
        let totalCap = baseCap.add(baseExtra)
        if (hasMilestone('lv', 0)) {
            totalCap = totalCap.pow(2)
        }
        if (hasMilestone('lv', 2)) {
            totalCap = totalCap.pow(1.25)
        }
        if (hasUpgrade('awf', 32)) {
            totalCap = totalCap.pow(1.5)
        }
        if (hasUpgrade('med', 14)) {
            totalCap = totalCap.pow(3)
        }
        if (hasMilestone('p', 26)) {
            totalCap = totalCap.pow(5)
        }
        if (hasUpgrade('dia', 13)) {
            totalCap = totalCap.pow(2)
        }
        if (hasUpgrade('med', 21)) {
            totalCap = totalCap.pow(1.01)
        }
        if (hasUpgrade('med', 22)) {
            totalCap = totalCap.pow(3.33)
        }
        if (hasUpgrade('per', 31)) {
            totalCap = totalCap.pow(1000)
        }
        if (hasUpgrade('per', 41)) {
            totalCap = totalCap.pow(1.79e308)
        }
        return totalCap.sub(baseCap)
    },

    effectDescription() {
        return "increasing your xp gain cap by +" + format(tmp[this.layer].effect)
    },
    resetsNothing() {return hasMilestone('p',12)},
    canBuyMax() {return hasMilestone('p',28) || hasMilestone('a',0)},
    autoPrestige() {return hasMilestone('lv',3) || hasMilestone('a',0)},
    milestones: {
        0: {
        requirementDescription: "<h3><span>Level 5</span></h3>",
        effectDescription: "<i>So you hate caps? ^2 the xp cap!</i>",
        done() { return player.lv.points.gte(5) },
        },
        1: {
        requirementDescription: "<h3><span>Level 6</span></h3>",
        effectDescription: "<i>x10 money, once again.</i>",
        done() { return player.lv.points.gte(6) },
        },
        2: {
        requirementDescription: "<h3><span>1e77 money</span></h3>",
        effectDescription: "<i>Hey wrong layer!! Anyway, ^1.25 the xp cap.</i>",
        done() { return player.points.gte(1e77) },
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
        3: {
        requirementDescription: "<h3><span>e1.796e308 money</span></h3>",
        effectDescription: "<i>Auto levels...</i>",
        done() { return player.points.gte("1e1.796e308") },
        unlocked() { return player.points.gte("1e1e300") },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff0000',
                        'border-color': '#ff0000'
                    }
                }
            },
        },
    },
    branches:['alr'],
    row: 3, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',12) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})