addLayer("mass", {
    name: "mass", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "⚖", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        rank: new Decimal(0),
        tier: new Decimal(0),
        tetr: new Decimal(0),
    }},
    color: "#4a4a4a",
    nodeStyle: {
        background: "radial-gradient(circle at 35% 35%, #8e9eab, #3a4454, #1a1c23)",
        backgroundOrigin: "border-box",
        borderColor: "#111111",
        borderWidth: "3px",
        color: "#ffffff",
        boxShadow: "0px 0px 15px rgba(0, 0, 0, 0.75), inset 0px 0px 8px rgba(255, 255, 255, 0.2)",
    },
    doReset(resettingLayer) {
        // Allow resets from higher rows OR specifically from layer "a"
        if (layers[resettingLayer].row <= this.row && resettingLayer !== "univ") return;

        // Keep anything you don't want wiped (optional)
        let keep = [];
        
        // Wipe Layer B's progress
        layerDataReset("mass", keep);
    },
    tooltip() {
        let mass = player[this.layer].points
        let mltThreshold = Decimal.pow(10, 1e9)
        
        if (mass.gte(mltThreshold)) {
            let excessMass = mass.div(mltThreshold)
            let slowedMlt = excessMass.log(2048).add(1)
            return format(slowedMlt) + " mlt of mass"
        }
        if (mass.gte(1e56)) return format(mass.div(1e56)) + " uni of mass"
        if (mass.gte(1e6)) return format(mass.div(1e6)) + " tons of mass"
        if (mass.gte(1000)) return format(mass.div(1000)) + " kg of mass"
        return formatWhole(mass) + " g of mass"
    },
    onPrestige(gain) {
        player.points = new Decimal(0)
    },
    requires: new Decimal(1), // Can be a function that takes requirement increases into account
    resource() {
        let amt = player[this.layer] ? player[this.layer].points : new Decimal(0)
        
        if (tmp[this.layer] && tmp[this.layer].resetGain) {
            amt = tmp[this.layer].resetGain
        }

        amt = new Decimal(amt)

        let mltThreshold = Decimal.pow(10, 1e9)
        let equiv = ""
        
        if (amt.gte(mltThreshold)) {
            let excessMass = amt.div(mltThreshold)
            let slowedMlt = excessMass.log(2048).add(1)
            equiv = format(slowedMlt) + " mlt"
        }
        else if (amt.gte(1e56)) equiv = format(amt.div(1e56)) + " uni"
        else if (amt.gte(1e6)) equiv = format(amt.div(1e6)) + " tons"
        else if (amt.gte(1000)) equiv = format(amt.div(1000)) + " kg"
        else equiv = " what it says there..."
        return "g of mass (equivalent to " + equiv + ")"
    },
    passiveGeneration() {
        return hasMilestone(this.layer, 13) ? 1 : 0
    },
    update(diff) {
        if (hasMilestone(this.layer, 16)) {
            layers[this.layer].buyables[11].buyMax()
            layers[this.layer].buyables[12].buyMax()
            layers[this.layer].buyables[13].buyMax()
            layers[this.layer].buyables[21].buyMax()
            layers[this.layer].buyables[22].buyMax()
            layers[this.layer].buyables[23].buyMax()
        }
        if (hasMilestone(this.layer, 19)) {
            layers[this.layer].clickables[11].onClick()
        }
        if (hasMilestone(this.layer, 26)) {
            if (layers[this.layer].clickables[21].canClick()) {
                layers[this.layer].clickables[21].onClick()
            }
        }
        if (hasMilestone(this.layer, 27)) {
            if (layers[this.layer].clickables[31].canClick()) {
                layers[this.layer].clickables[31].onClick()
            }
        }
        if (hasMilestone(this.layer, 28)) {
            layers[this.layer].buyables[31].buyMax()
            layers[this.layer].buyables[32].buyMax()
            layers[this.layer].buyables[33].buyMax()
            layers[this.layer].buyables[41].buyMax()
            layers[this.layer].buyables[42].buyMax()
            layers[this.layer].buyables[43].buyMax()
        }
        if ((hasMilestone(this.layer, 30)) && (player.mass.tetr.lte(125))) player.mass.tetr = new Decimal(126)
        if ((hasMilestone(this.layer, 31)) && ((player.mass.tetr.lte(542)) || (player.mass.tier.lte(590000)) || (player.mass.rank.lte(9.97e8))) && (!hasMilestone("mass", 32))) {
            player.mass.tetr = new Decimal(543)
            player.mass.tier = new Decimal(590001)
            player.mass.rank = new Decimal(9.98e8)
        }
    },
    baseResource: "money", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 5.12, // Prestige currency exponent
    gainMult() {
        let mult = new Decimal(1)
        
        let requires = new Decimal(1)
        let exponent = 5.12
        let estimatedGain = player.points.div(requires).max(1).pow(exponent)
        
        let uniThreshold = new Decimal("1e56")
        let uni2Threshold = uniThreshold.pow(2)
        
        let finalGain = estimatedGain
        
        if (finalGain.gte(uniThreshold)) {
            let excess = finalGain.div(uniThreshold)
            finalGain = uniThreshold.mul(excess.pow(0.5))
        }

        if (finalGain.gte(uni2Threshold)) {
            let excess2 = finalGain.div(uni2Threshold)
            finalGain = uni2Threshold.mul(excess2.pow(0.4))
        }
        
        return mult.mul(finalGain.div(estimatedGain))
    },
    gainExp() {
        let exp = new Decimal(1)
        return exp
    },
    tabFormat: {
        "Main": {
            content: [
                ["display-text", function() {
                    let mass = player[this.layer].points
                    let layerColor = tmp[this.layer].color
                    let mltThreshold = Decimal.pow(10, 1e9)
                    
                    if (mass.gte(mltThreshold)) {
                        let excessMass = mass.div(mltThreshold)
                        let slowedMlt = excessMass.log(2048).add(1)
                        return "You have <h2 style='color:" + layerColor + ";'>" + format(slowedMlt) + "</h2> mlt of mass"
                    }
                    if (mass.gte(1e56)) {
                        return "You have <h2 style='color:" + layerColor + ";'>" + format(mass.div(1e56)) + "</h2> uni of mass"
                    }
                    if (mass.gte(1e6)) {
                        return "You have <h2 style='color:" + layerColor + ";'>" + format(mass.div(1e6)) + "</h2> tons of mass"
                    }
                    if (mass.gte(1000)) {
                        return "You have <h2 style='color:" + layerColor + ";'>" + format(mass.div(1000)) + "</h2> kg of mass"
                    }
                    return "You have <h2 style='color:" + layerColor + ";'>" + format(mass) + "</h2> g of mass"
                }],
                "blank",
                function() {
                    if (hasMilestone(this.layer, 13)) return ""
                    return "prestige-button"
                },
                "blank",
                "upgrades",
                "blank",
                ["buyables", [1,2,3,4]]
            ]
        },
        "Ranks": {
            content: [
                "blank",
                ["display-text", function() {
                    return "Rank <b>" + formatWhole(player[this.layer].rank) + "</b>"
                }],
                "blank",
                ["clickables", [1]],
                "blank",
                ["milestones", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 18, 21, 23]]
            ]
        },
        "Tiers": {
            unlocked() { return hasMilestone('mass', 9) },
            content: [
                "blank",
                ["display-text", function() {
                    return "Tier <b>" + formatWhole(player[this.layer].tier) + "</b>"
                }],
                "blank",
                ["clickables", [2]],
                "blank",
                ["milestones", [10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 22, 24]]
            ]
        },
        "Tetrs": {
            unlocked() { return hasMilestone('mass', 24) },
            content: [
                "blank",
                ["display-text", function() {
                    return "Tetr <b>" + formatWhole(player[this.layer].tetr) + "</b>"
                }],
                "blank",
                ["clickables", [3]],
                "blank",
                ["milestones", [25, 26, 27, 28, 29, 30, 31, 32]] 
            ]
        },
        "Extenders": {
            unlocked() { return hasMilestone('mass', 29) },
            content: [
                "blank",
                ["display-text", "<h2>Layer Extenders</h2>"],
                ["display-text", function() {
                    let money = player.points
                    
                    if (money.lt("1e10000")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #d42a00;'>1e10,000 money (Awful)</b></span>"
                    if (money.lt("1e50000")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #a95600;'>1e50,000 money (Mediocre)</b></span>"
                    if (money.lt("1e250000")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #7e8100;'>1e250,000 money (Alright)</b></span>"
                    if (money.lt("1e1000000")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #53ac00;'>1e1,000,000 money (Decent)</b></span>"
                    if (money.lt("1e5000000")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #28d700;'>1e5,000,000 money (Good)</b></span>"
                    if (money.lt("1e25000000")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #00ff00;'>1e25,000,000 money (Perfect)</b></span>"
                    if (money.lt("1e1e8")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #00aa55;'>1e100,000,000 money (Exquisite)</b></span>"
                    if (money.lt("1e5e8")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #0055aa;'>1e500,000,000 money (Flawless)</b></span>"
                    if (money.lt("1e2.5e9")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #0000ff;'>1e2,500,000,000 money (Supreme)</b></span>"
                    if (money.lt("1e1e10")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #5500ff;'>1e10,000,000,000 money (Absurd)</b></span>"
                    if (money.lt("1e5e10")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #aa00ff;'>1e50,000,000,000 money (Ultra)</b></span>"
                    if (money.lt("1e2.5e11")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #ff00ff;'>1e250,000,000,000 money (Hyper)</b></span>"
                    if (money.lt("1e1e12")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #ff69c3;'>1e1,000,000,000,000 money (Super)</b></span>"
                    if (money.lt("1e5e12")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #988fff;'>1e5,000,000,000,000 money (Insane)</b></span>"
                    if (money.lt("1e2.5e13")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #74fff3;'>1e25,000,000,000,000 money (Crazy)</b></span>"
                    if (money.lt("1e1e14")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #02ffaf;'>1e100,000,000,000,000 money (Omega)</b></span>"
                    if (money.lt("1e5e14")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #73ff00;'>1e500,000,000,000,000 money (Astonishing)</b></span>"
                    if (money.lt("1e2.5e15")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #ff7d00;'>1e2,500,000,000,000,000 money (Phenomenal)</b></span>"
                    if (money.lt("1e1e16")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #ff1491;'>1e10,000,000,000,000,000 money (Ludicrous)</b></span>"
                    if (money.lt("1e5e16")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #969696;'>1e50,000,000,000,000,000 money (Illegal)</b></span>"
                    if (money.lt("1e2.5e17")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #fcffc3;'>1e250,000,000,000,000,000 money (Based)</b></span>"
                    if (money.lt("1e1e18")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #2332ff;'>1e1,000,000,000,000,000,000 money (Overclocked)</b></span>"
                    if (money.lt("1e5e18")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #d2be4b;'>1e5,000,000,000,000,000,000 money (Sigma)</b></span>"
                    if (money.lt("1e2.5e19")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #f0b4ff;'>1e25,000,000,000,000,000,000 money (Goated)</b></span>"
                    if (money.lt("1e1e20")) return "<span style='font-size: 14px; color: #ffffff;'>Next extender unlocks at <b style='color: #ffffff;'>1e100,000,000,000,000,000,000 money (Peak)</b></span>"
                    
                    return "<span style='font-size: 14px; color: #62189f;'>You've unlocked everything!</span>"
                }],
                "blank",
                ["buyables", [5, 6, 7, 8, 9, 10, 11, 12]]
            ]
        },
    },
    clickables: {
        11: {
            title: "Rank Up",
            unlocked() { return true }, 
            style() {
                return {
                    "width": "220px",
                    "height": "120px",
                    "border-radius": "12px",
                    "font-size": "14px",
                    "background": "linear-gradient(135deg, #bdc3c7, #95a5a6)",
                    "color": "#111111",
                    "border": "2px solid #7f8c8d",
                    "box-shadow": "0px 6px 12px rgba(0, 0, 0, 0.2), inset 0px 1px 3px rgba(255, 255, 255, 0.6)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            costFormula(rank) {
                if (!rank) rank = player[this.layer] ? player[this.layer].rank : new Decimal(0)
                return Decimal.pow(100, new Decimal(rank).add(1))
            },
            display() {
                let cost = this.costFormula(player[this.layer].rank)
                let costText = format(cost) + " g"
                let mltThreshold = Decimal.pow(10, 1e9)
                
                if (cost.gte(mltThreshold)) {
                    let excessMass = cost.div(mltThreshold)
                    let slowedMlt = excessMass.log(2048).add(1)
                    costText = format(slowedMlt) + " mlt"
                }
                else if (cost.gte(1e56)) costText = format(cost.div(1e56)) + " uni"
                else if (cost.gte(1e6)) costText = format(cost.div(1e6)) + " tons"
                else if (cost.gte(1000)) costText = format(cost.div(1000)) + " kg"
                
                return "Reset your mass and money to Rank Up.<br><br>Next: " + costText
            },
            canClick() {
                let cost = this.costFormula(player[this.layer].rank)
                return player[this.layer].points.gte(cost)
            },
            onClick() {
                let mass = player[this.layer].points
                let maxRank = mass.log(100).floor()
            
                if (maxRank.gt(player[this.layer].rank)) {
                    player[this.layer].rank = maxRank
                }
                else if (mass.gte(this.costFormula(player[this.layer].rank))) {
                    player[this.layer].rank = player[this.layer].rank.add(1)
                }

                if (!hasMilestone(this.layer, 13)) {
                    player[this.layer].points = new Decimal(0)
                    player.points = new Decimal(0)
                }
            }
        },
        21: {
            title: "Tier Up",
            unlocked() { return hasMilestone(this.layer, 9) },
            style() {
                return {
                    "width": "220px",
                    "height": "120px",
                    "border-radius": "12px",
                    "font-size": "14px",
                    "background": "linear-gradient(135deg, #1c2430, #0d1117)",
                    "color": "#ffffff",
                    "border": "2px solid #2f3640",
                    "box-shadow": "0px 6px 12px rgba(0, 0, 0, 0.6), inset 0px 1px 3px rgba(255, 255, 255, 0.05)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            tierReqFormula() {
                let tier = player[this.layer].tier
                if (tier.eq(0)) return new Decimal(61)
                if (tier.eq(1)) return new Decimal(62)
                if (tier.eq(2)) return new Decimal(65)
                let baseIncrease = tier.pow(1.5).mul(2.2).floor()
                return new Decimal(61).add(baseIncrease)
            },
            display() {
                let reqRank = this.tierReqFormula()
                return "Reset your Ranks, mass and money to Tier Up.<br><br>Req: Rank " + formatWhole(reqRank)
            },
            canClick() {
                let reqRank = this.tierReqFormula()
                return player[this.layer].rank.gte(reqRank)
            },
            onClick() {
                player[this.layer].tier = player[this.layer].tier.add(1)
                if (!hasMilestone(this.layer, 26)) {
                    player[this.layer].rank = new Decimal(0)
                    player[this.layer].points = new Decimal(0)
                    player.points = new Decimal(0)
                    player[this.layer].milestones = player[this.layer].milestones.filter(id => Number(id) >= 9)
                    player[this.layer].buyables[11] = new Decimal(0)
                    player[this.layer].buyables[12] = new Decimal(0)
                    player[this.layer].buyables[13] = new Decimal(0)
                    player[this.layer].buyables[21] = new Decimal(0)
                    player[this.layer].buyables[22] = new Decimal(0)
                    player[this.layer].buyables[23] = new Decimal(0)
                }
            }
        },
        31: {
            title: "Tetr Up",
            unlocked() { return hasMilestone(this.layer, 24) },
            style() {
                return {
                    "width": "220px",
                    "height": "120px",
                    "border-radius": "12px",
                    "font-size": "14px",
                    "background": "linear-gradient(135deg, #1e293b, #0f172a, #020617)",
                    "color": "#e2e8f0",
                    "border": "2px solid #e2e8f0",
                    "box-shadow": "0px 6px 15px rgba(226, 232, 240, 0.2), inset 0px 1px 3px rgba(255, 255, 255, 0.1)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let reqTier = player[this.layer].tetr.mul(player[this.layer].tetr.add(player[this.layer].tetr.add(1))).add(27)
                return "Reset your Tiers, Ranks, mass and money to Tetr Up.<br><br>Req: Tier " + formatWhole(reqTier)
            },
            canClick() {
                let reqTier = player[this.layer].tetr.mul(player[this.layer].tetr.add(player[this.layer].tetr.add(1))).add(27)
                return player[this.layer].tier.gte(reqTier)
            },
            onClick() {
                if (!hasMilestone("mass", 30)) {
                    player[this.layer].tier = new Decimal(0)
                    player[this.layer].rank = new Decimal(0)
                    player[this.layer].points = new Decimal(0)
                    player.points = new Decimal(0)
                    setBuyableAmount(this.layer, 11, new Decimal(0))
                    setBuyableAmount(this.layer, 12, new Decimal(0))
                    setBuyableAmount(this.layer, 13, new Decimal(0))
                    setBuyableAmount(this.layer, 21, new Decimal(0))
                    setBuyableAmount(this.layer, 22, new Decimal(0))
                    setBuyableAmount(this.layer, 23, new Decimal(0))
                    setBuyableAmount(this.layer, 31, new Decimal(0))
                    setBuyableAmount(this.layer, 32, new Decimal(0))
                    setBuyableAmount(this.layer, 33, new Decimal(0))
                    setBuyableAmount(this.layer, 41, new Decimal(0))
                    setBuyableAmount(this.layer, 42, new Decimal(0))
                    setBuyableAmount(this.layer, 43, new Decimal(0))
                    player[this.layer].milestones = player[this.layer].milestones.filter(id => {
                        let num = Number(id)
                        return num === 9 || num === 24 || num === 13 || num === 16 || num === 19 || num >= 25
                    })
                }
                player[this.layer].tetr = player[this.layer].tetr.add(1)
            },
        },
    },
    buyables: {
        11: {
            title: "Rank Buyable 1",
            unlocked() { return hasMilestone(this.layer, 3) },
            cost(x) {
                return new Decimal("10").pow(x.pow(1.5)).mul(10)
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #ff9999, #ff6666)",
                    "color": "#111111",
                    "border": "2px solid #cc5252",
                    "box-shadow": "0px 4px 8px rgba(0, 0, 0, 0.15), inset 0px 1px 3px rgba(255, 255, 255, 0.8)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = this.cost(amount)
                let effect = Decimal.pow(2, amount)
                
                let costText = formatWhole(cost) + " g"
                let mltThreshold = Decimal.pow(10, 1e9)
                
                if (amount.gte(1000000)) {
                    costText = "MAX"
                }
                else if (cost.gte(mltThreshold)) {
                    let excessMass = cost.div(mltThreshold)
                    let slowedMlt = excessMass.log(2048).add(1)
                    costText = format(slowedMlt) + " mlt"
                }
                else if (cost.gte("1e56")) costText = format(cost.div("1e56")) + " uni"
                else if (cost.gte(1e6)) costText = format(cost.div(1e6)) + " tons"
                else if (cost.gte(1000)) costText = format(cost.div(1000)) + " kg"
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + costText + "<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return false
                return player[this.layer].points.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return
                let cost = this.cost(amount)
                player[this.layer].points = player[this.layer].points.sub(cost)
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let mass = player[this.layer].points
                if (mass.lt(10)) return
                let target = mass.div(10).log10().pow(Decimal.div(1, 1.5)).floor().add(1).min(1000000)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) {
                    let lastCost = this.cost(target.sub(1))
                    if (mass.gte(lastCost)) player[this.layer].points = mass.sub(lastCost)
                    setBuyableAmount(this.layer, this.id, target)
                }
            }
        },
        12: {
            title: "Rank Buyable 2",
            unlocked() { return hasMilestone(this.layer, 4) },
            cost(x) {
                return new Decimal("100").pow(x.pow(1.6)).mul(1000)
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #ffcc99, #ff9966)",
                    "color": "#111111",
                    "border": "2px solid #e67e22",
                    "box-shadow": "0px 4px 8px rgba(0, 0, 0, 0.15), inset 0px 1px 3px rgba(255, 255, 255, 0.8)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = this.cost(amount)
                let effect = Decimal.pow(3, amount)
                
                let costText = formatWhole(cost) + " g"
                let mltThreshold = Decimal.pow(10, 1e9)
                
                if (amount.gte(1000000)) {
                    costText = "MAX"
                }
                else if (cost.gte(mltThreshold)) {
                    let excessMass = cost.div(mltThreshold)
                    let slowedMlt = excessMass.log(2048).add(1)
                    costText = format(slowedMlt) + " mlt"
                }
                else if (cost.gte("1e56")) costText = format(cost.div("1e56")) + " uni"
                else if (cost.gte(1e6)) costText = format(cost.div(1e6)) + " tons"
                else if (cost.gte(1000)) costText = format(cost.div(1000)) + " kg"
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + costText + "<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return false
                return player[this.layer].points.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return
                let cost = this.cost(amount)
                player[this.layer].points = player[this.layer].points.sub(cost)
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let mass = player[this.layer].points
                if (mass.lt(1000)) return
                let target = mass.div(1000).log(100).pow(Decimal.div(1, 1.6)).floor().add(1).min(1000000)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) {
                    let lastCost = this.cost(target.sub(1))
                    if (mass.gte(lastCost)) player[this.layer].points = mass.sub(lastCost)
                    setBuyableAmount(this.layer, this.id, target)
                }
            }
        },
        13: {
            title: "Rank Buyable 3",
            unlocked() { return hasMilestone(this.layer, 5) },
            cost(x) {
                return new Decimal("1000").pow(x.pow(1.7)).mul(100000)
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #fff3cd, #ffe066)",
                    "color": "#111111",
                    "border": "2px solid #f1c40f",
                    "box-shadow": "0px 4px 8px rgba(0, 0, 0, 0.15), inset 0px 1px 3px rgba(255, 255, 255, 0.8)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = this.cost(amount)
                let effect = Decimal.pow(5, amount)
                
                let costText = formatWhole(cost) + " g"
                let mltThreshold = Decimal.pow(10, 1e9)
                
                if (amount.gte(1000000)) {
                    costText = "MAX"
                }
                else if (cost.gte(mltThreshold)) {
                    let excessMass = cost.div(mltThreshold)
                    let slowedMlt = excessMass.log(2048).add(1)
                    costText = format(slowedMlt) + " mlt"
                }
                else if (cost.gte("1e56")) costText = format(cost.div("1e56")) + " uni"
                else if (cost.gte(1e6)) costText = format(cost.div(1e6)) + " tons"
                else if (cost.gte(1000)) costText = format(cost.div(1000)) + " kg"
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + costText + "<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return false
                return player[this.layer].points.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return
                let cost = this.cost(amount)
                player[this.layer].points = player[this.layer].points.sub(cost)
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let mass = player[this.layer].points
                if (mass.lt(100000)) return
                let target = mass.div(100000).log(1000).pow(Decimal.div(1, 1.7)).floor().add(1).min(1000000)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) {
                    let lastCost = this.cost(target.sub(1))
                    if (mass.gte(lastCost)) player[this.layer].points = mass.sub(lastCost)
                    setBuyableAmount(this.layer, this.id, target)
                }
            }
        },
        21: {
            title: "Rank Buyable 4",
            unlocked() { return hasMilestone(this.layer, 6) },
            cost(x) {
                return new Decimal("10000").pow(x.pow(1.8)).mul(10000000)
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #d4edda, #c3e6cb)",
                    "color": "#111111",
                    "border": "2px solid #28a745",
                    "box-shadow": "0px 4px 8px rgba(0, 0, 0, 0.15), inset 0px 1px 3px rgba(255, 255, 255, 0.8)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = this.cost(amount)
                let effect = Decimal.pow(7, amount)
                
                let costText = formatWhole(cost) + " g"
                let mltThreshold = Decimal.pow(10, 1e9)
                
                if (amount.gte(1000000)) {
                    costText = "MAX"
                }
                else if (cost.gte(mltThreshold)) {
                    let excessMass = cost.div(mltThreshold)
                    let slowedMlt = excessMass.log(2048).add(1)
                    costText = format(slowedMlt) + " mlt"
                }
                else if (cost.gte("1e56")) costText = format(cost.div("1e56")) + " uni"
                else if (cost.gte(1e6)) costText = format(cost.div(1e6)) + " tons"
                else if (cost.gte(1000)) costText = format(cost.div(1000)) + " kg"
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + costText + "<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return false
                return player[this.layer].points.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return
                let cost = this.cost(amount)
                player[this.layer].points = player[this.layer].points.sub(cost)
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let mass = player[this.layer].points
                if (mass.lt(10000000)) return
                let target = mass.div(10000000).log(10000).pow(Decimal.div(1, 1.8)).floor().add(1).min(1000000)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) {
                    let lastCost = this.cost(target.sub(1))
                    if (mass.gte(lastCost)) player[this.layer].points = mass.sub(lastCost)
                    setBuyableAmount(this.layer, this.id, target)
                }
            }
        },
        22: {
            title: "Rank Buyable 5",
            unlocked() { return hasMilestone(this.layer, 7) },
            cost(x) {
                return new Decimal("100000").pow(x.pow(1.9)).mul(1000000000)
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #cce5ff, #b8daff)",
                    "color": "#111111",
                    "border": "2px solid #004085",
                    "box-shadow": "0px 4px 8px rgba(0, 0, 0, 0.15), inset 0px 1px 3px rgba(255, 255, 255, 0.8)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = this.cost(amount)
                let effect = Decimal.pow(11, amount)
                
                let costText = formatWhole(cost) + " g"
                let mltThreshold = Decimal.pow(10, 1e9)
                
                if (amount.gte(1000000)) {
                    costText = "MAX"
                }
                else if (cost.gte(mltThreshold)) {
                    let excessMass = cost.div(mltThreshold)
                    let slowedMlt = excessMass.log(2048).add(1)
                    costText = format(slowedMlt) + " mlt"
                }
                else if (cost.gte("1e56")) costText = format(cost.div("1e56")) + " uni"
                else if (cost.gte(1e6)) costText = format(cost.div(1e6)) + " tons"
                else if (cost.gte(1000)) costText = format(cost.div(1000)) + " kg"
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + costText + "<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return false
                return player[this.layer].points.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return
                let cost = this.cost(amount)
                player[this.layer].points = player[this.layer].points.sub(cost)
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let mass = player[this.layer].points
                if (mass.lt(1000000000)) return
                let target = mass.div(1000000000).log(100000).pow(Decimal.div(1, 1.9)).floor().add(1).min(1000000)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) {
                    let lastCost = this.cost(target.sub(1))
                    if (mass.gte(lastCost)) player[this.layer].points = mass.sub(lastCost)
                    setBuyableAmount(this.layer, this.id, target)
                }
            }
        },
        23: {
            title: "Rank Buyable 6",
            unlocked() { return hasMilestone(this.layer, 8) },
            cost(x) {
                return new Decimal("1000000").pow(x.pow(2.0)).mul(100000000000)
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #f8d7da, #f5c6cb)",
                    "color": "#111111",
                    "border": "2px solid #721c24",
                    "box-shadow": "0px 4px 8px rgba(0, 0, 0, 0.15), inset 0px 1px 3px rgba(255, 255, 255, 0.8)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = this.cost(amount)
                let effect = Decimal.pow(13, amount)
                
                let costText = formatWhole(cost) + " g"
                let mltThreshold = Decimal.pow(10, 1e9)
                
                if (amount.gte(1000000)) {
                    costText = "MAX"
                }
                else if (cost.gte(mltThreshold)) {
                    let excessMass = cost.div(mltThreshold)
                    let slowedMlt = excessMass.log(2048).add(1)
                    costText = format(slowedMlt) + " mlt"
                }
                else if (cost.gte("1e56")) costText = format(cost.div("1e56")) + " uni"
                else if (cost.gte(1e6)) costText = format(cost.div(1e6)) + " tons"
                else if (cost.gte(1000)) costText = format(cost.div(1000)) + " kg"
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + costText + "<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return false
                return player[this.layer].points.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1000000)) return
                let cost = this.cost(amount)
                player[this.layer].points = player[this.layer].points.sub(cost)
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let mass = player[this.layer].points
                if (mass.lt(100000000000)) return
                let target = mass.div(100000000000).log(1000000).pow(0.5).floor().add(1).min(1000000)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) {
                    let lastCost = this.cost(target.sub(1))
                    if (mass.gte(lastCost)) player[this.layer].points = mass.sub(lastCost)
                    setBuyableAmount(this.layer, this.id, target)
                }
            }
        },
        31: {
            title: "Tier Buyable 1",
            unlocked() { return player[this.layer].tier.gte(3) },
            cost(x) {
                return new Decimal(5).mul(x.pow(1.2)).add(10).floor()
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #0f172a, #020617)",
                    "color": "#f8fafc",
                    "border": "2px solid #38bdf8",
                    "box-shadow": "0px 4px 10px rgba(56, 189, 248, 0.2), inset 0px 1px 3px rgba(255, 255, 255, 0.1)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = formatWhole(this.cost(amount))
                if (amount.gte(1e7)) cost = "MAX"
                let effect = Decimal.pow(229, amount)
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + cost + " ranks<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return false
                return player[this.layer].rank.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let currentRank = player[this.layer].rank
                if (currentRank.lt(10)) return
                let target = currentRank.sub(9).div(5).pow(Decimal.div(1, 1.2)).floor().add(1).min(1e7)
                if (target.gt(0) && currentRank.lt(this.cost(target.sub(1)))) target = target.sub(1)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) setBuyableAmount(this.layer, this.id, target)
            }
        },
        32: {
            title: "Tier Buyable 2",
            unlocked() { return player[this.layer].tier.gte(5) },
            cost(x) {
                return new Decimal(8).mul(x.pow(1.3)).add(35).floor()
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #090d16, #02040a)",
                    "color": "#f8fafc",
                    "border": "2px solid #818cf8",
                    "box-shadow": "0px 4px 10px rgba(129, 140, 248, 0.2), inset 0px 1px 3px rgba(255, 255, 255, 0.1)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = formatWhole(this.cost(amount))
                if (amount.gte(1e7)) cost = "MAX"
                let effect = Decimal.pow(1583, amount)
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + cost + " ranks<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return false
                return player[this.layer].rank.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let currentRank = player[this.layer].rank
                if (currentRank.lt(35)) return
                let target = currentRank.sub(34).div(8).pow(Decimal.div(1, 1.3)).floor().add(1).min(1e7)
                if (target.gt(0) && currentRank.lt(this.cost(target.sub(1)))) target = target.sub(1)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) setBuyableAmount(this.layer, this.id, target)
            }
        },
        33: {
            title: "Tier Buyable 3",
            unlocked() { return player[this.layer].tier.gte(7) },
            cost(x) {
                return new Decimal(12).mul(x.pow(1.4)).add(70).floor()
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #120813, #050206)",
                    "color": "#f8fafc",
                    "border": "2px solid #ec4899",
                    "box-shadow": "0px 4px 10px rgba(236, 72, 153, 0.2), inset 0px 1px 3px rgba(255, 255, 255, 0.1)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = formatWhole(this.cost(amount))
                if (amount.gte(1e7)) cost = "MAX"
                let effect = Decimal.pow(10177, amount)
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + cost + " ranks<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return false
                return player[this.layer].rank.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let currentRank = player[this.layer].rank
                if (currentRank.lt(70)) return
                let target = currentRank.sub(69).div(12).pow(Decimal.div(1, 1.4)).floor().add(1).min(1e7)
                if (target.gt(0) && currentRank.lt(this.cost(target.sub(1)))) target = target.sub(1)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) setBuyableAmount(this.layer, this.id, target)
            }
        },
        41: {
            title: "Tier Buyable 4",
            unlocked() { return player[this.layer].tier.gte(9) },
            cost(x) {
                return new Decimal(15).mul(x.pow(1.5)).add(110).floor()
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #1a0505, #080101)",
                    "color": "#f8fafc",
                    "border": "2px solid #ef4444",
                    "box-shadow": "0px 4px 10px rgba(239, 68, 68, 0.2), inset 0px 1px 3px rgba(255, 255, 255, 0.1)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = formatWhole(this.cost(amount))
                if (amount.gte(1e7)) cost = "MAX"
                let effect = Decimal.pow(62189, amount)
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + cost + " ranks<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return false
                return player[this.layer].rank.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let currentRank = player[this.layer].rank
                if (currentRank.lt(110)) return
                let target = currentRank.sub(109).div(15).pow(Decimal.div(1, 1.5)).floor().add(1).min(1e7)
                if (target.gt(0) && currentRank.lt(this.cost(target.sub(1)))) target = target.sub(1)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) setBuyableAmount(this.layer, this.id, target)
            }
        },
        42: {
            title: "Tier Buyable 5",
            unlocked() { return player[this.layer].tier.gte(12) },
            cost(x) {
                return new Decimal(20).mul(x.pow(1.6)).add(140).floor()
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #022c22, #020617)",
                    "color": "#f8fafc",
                    "border": "2px solid #10b981",
                    "box-shadow": "0px 4px 10px rgba(16, 185, 129, 0.2), inset 0px 1px 3px rgba(255, 255, 255, 0.1)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = formatWhole(this.cost(amount))
                if (amount.gte(1e7)) cost = "MAX"
                let effect = Decimal.pow(252233, amount)
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + cost + " ranks<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return false
                return player[this.layer].rank.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let currentRank = player[this.layer].rank
                if (currentRank.lt(140)) return
                let target = currentRank.sub(139).div(20).pow(Decimal.div(1, 1.6)).floor().add(1).min(1e7)
                if (target.gt(0) && currentRank.lt(this.cost(target.sub(1)))) target = target.sub(1)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) setBuyableAmount(this.layer, this.id, target)
            }
        },
        43: {
            title: "Tier Buyable 6",
            unlocked() { return player[this.layer].tier.gte(18) },
            cost(x) {
                return new Decimal(25).mul(x.pow(1.7)).add(210).floor()
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "12px",
                    "font-size": "13px",
                    "background": "linear-gradient(135deg, #1e130c, #0a0502)",
                    "color": "#f8fafc",
                    "border": "2px solid #f59e0b",
                    "box-shadow": "0px 4px 10px rgba(245, 158, 11, 0.2), inset 0px 1px 3px rgba(255, 255, 255, 0.1)",
                    "cursor": "pointer",
                    "padding": "10px"
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = formatWhole(this.cost(amount))
                if (amount.gte(1e7)) cost = "MAX"
                let effect = Decimal.pow(1632899, amount)
                
                return "amount: " + formatWhole(amount) + "<br>" +
                    "cost: " + cost + " ranks<br><br>" +
                    "effect: multiplies money by <b>x" + formatWhole(effect) + "</b>"
            },
            canAfford() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return false
                return player[this.layer].rank.gte(this.cost(amount))
            },
            buy() {
                let amount = getBuyableAmount(this.layer, this.id)
                if (amount.gte(1e7)) return
                setBuyableAmount(this.layer, this.id, amount.add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                let currentRank = player[this.layer].rank
                if (currentRank.lt(210)) return
                let target = currentRank.sub(209).div(25).pow(Decimal.div(1, 1.7)).floor().add(1).min(1e7)
                if (target.gt(0) && currentRank.lt(this.cost(target.sub(1)))) target = target.sub(1)
                let current = getBuyableAmount(this.layer, this.id)
                if (target.gt(current)) setBuyableAmount(this.layer, this.id, target)
            }
        },
        51: {
            title: "",
            unlocked() { return hasMilestone('mass', 29) },
            cost(x) {
                return new Decimal(5)
            },
            style() {
                let amount = getBuyableAmount(this.layer, this.id)
                let isBought = amount.gt(0)
                
                let baseStyle = {
                    "width": "650px",
                    "height": "260px",
                    "border-radius": "8px",
                    "font-size": "14px",
                    "cursor": "pointer",
                    "padding": "20px",
                    "display": "flex",
                    "align-items": "center",
                    "justify-content": "space-between",
                    "transition": "all 0.3s ease",
                    "position": "relative"
                }
                
                if (isBought) {
                    return Object.assign(baseStyle, {
                        "background": "#ff0000",
                        "color": "#000000",
                        "border": "3px solid #ff0000",
                        "box-shadow": "0px 0px 25px rgba(255, 0, 0, 0.5)"
                    })
                }
                else {
                    return Object.assign(baseStyle, {
                        "background": "#000000",
                        "color": "#ff0000",
                        "border": "3px solid #ff0000",
                        "box-shadow": "0px 0px 15px rgba(255, 0, 0, 0.2)"
                    })
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = this.cost(amount)
                
                let leftSide = "<div style='font-size: 72px; font-weight: bold; font-family: serif; position: absolute; left: 25px;'>α</div>"
                
                let rightSide = "<div style='text-align: center; width: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; padding-left: 50px; padding-right: 50px;'>" +
                    "<h1 style='font-size: 22px; margin-bottom: 5px;'>Terrible Generator Extender</h1><br>" +
                    "<div style='text-align: left;'>" +
                    "• Unlock 12 new Terrible Upgrades.<br>" +
                    "• Unlock Terrible Prestige." +
                    "</div><br><br>" +
                    "requires Tetr " + formatWhole(cost) +
                    "</div>"
                    
                return leftSide + rightSide
            },
            canAfford() {
                return player[this.layer].tetr.gte(this.cost(getBuyableAmount(this.layer, this.id)))
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                setBuyableAmount(this.layer, this.id, new Decimal(1))
            }
        },
        61: {
            title: "",
            unlocked() { return player.points.gte("1e10000") },
            cost(x) {
                return new Decimal("1e100000")
            },
            style() {
                let amount = getBuyableAmount(this.layer, this.id)
                let isBought = amount.gt(0)
                
                let baseStyle = {
                    "width": "650px",
                    "height": "260px",
                    "border-radius": "8px",
                    "font-size": "14px",
                    "cursor": "pointer",
                    "padding": "20px",
                    "display": "flex",
                    "align-items": "center",
                    "justify-content": "space-between",
                    "transition": "all 0.3s ease",
                    "position": "relative",
                    "margin-top": "20px"
                }
                
                if (isBought) {
                    return Object.assign(baseStyle, {
                        "background": "#d42a00",
                        "color": "#000000",
                        "border": "3px solid #d42a00",
                        "box-shadow": "0px 0px 25px rgba(212, 42, 0, 0.5)"
                    })
                }
                else {
                    return Object.assign(baseStyle, {
                        "background": "#000000",
                        "color": "#d42a00",
                        "border": "3px solid #d42a00",
                        "box-shadow": "0px 0px 15px rgba(212, 42, 0, 0.2)"
                    })
                }
            },
            display() {
                let amount = getBuyableAmount(this.layer, this.id)
                let cost = this.cost(amount)
                let leftSide = "<div style='font-size: 72px; font-weight: bold; font-family: serif; position: absolute; left: 25px;'>β</div>"
                let rightSide = "<div style='text-align: center; width: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; padding-left: 50px; padding-right: 50px;'>" +
                    "<h1 style='font-size: 22px; margin-bottom: 5px;'>Awful Generator Extender</h1><br>" +
                    "<div style='text-align: left;'>" +
                    "• unlock something<br>" +
                    "• unlock something else, idk" +
                    "</div><br><br>" +
                    "requires " + format(cost) + " money, and ??? Improved Generators. Soon..." +
                    "</div>"
                    
                return leftSide + rightSide
            },
            canAfford() {
                return player.points.gte(this.cost(getBuyableAmount(this.layer, this.id)))
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            buyMax() {
                if (!this.canAfford()) return
                setBuyableAmount(this.layer, this.id, new Decimal(1))
            }
        },
    },
    milestones: {
        0: {
            requirementDescription: "Rank 1",
            effectDescription: "You gain the other 0.09 money/s.",
            done() { return player[this.layer].rank.gte(1) }
        },
        1: {
            requirementDescription: "Rank 2",
            effectDescription: "You now have 1 money/s.",
            done() { return player[this.layer].rank.gte(2) }
        },
        2: {
            requirementDescription: "Rank 5",
            effectDescription() {
                let boost = player[this.layer].points.add(1).log10().add(1).max(1)
                return "Mass multiplies money by <b>" + format(boost) + "x</b>"
            },
            done() { return player[this.layer].rank.gte(5) }
        },
        3: {
            requirementDescription: "Rank 8",
            effectDescription: "Unlock your first buyable.",
            done() { return player[this.layer].rank.gte(8) }
        },
        4: {
            requirementDescription: "Rank 16",
            effectDescription: "Unlock your second buyable.",
            done() { return player[this.layer].rank.gte(16) }
        },
        5: {
            requirementDescription: "Rank 30",
            effectDescription: "Unlock your third buyable.",
            done() { return player[this.layer].rank.gte(30) }
        },
        6: {
            requirementDescription: "Rank 38",
            effectDescription: "Unlock your fourth buyable.",
            done() { return player[this.layer].rank.gte(38) }
        },
        7: {
            requirementDescription: "Rank 48",
            effectDescription: "Unlock your fifth buyable.",
            done() { return player[this.layer].rank.gte(48) }
        },
        8: {
            requirementDescription: "Rank 58",
            effectDescription: "Unlock your sixth buyable.",
            done() { return player[this.layer].rank.gte(58) }
        },
        9: {
            requirementDescription: "Rank 61 [PERMANENT]",
            effectDescription: "Unlock Tiers.",
            done() { return player[this.layer].rank.gte(61) },
            style() {
                if (hasMilestone(this.layer, 9)) {
                    if (!document.getElementById("red-milestone-style")) {
                        let styleSheet = document.createElement("style")
                        styleSheet.id = "red-milestone-style"
                        styleSheet.innerText = `
                            @keyframes redshift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                        `
                        document.head.appendChild(styleSheet)
                    }
                    
                    return {
                        "background": "linear-gradient(45deg, #ff3333, #cc0000, #ff6666, #990000, #ff4d4d)",
                        "background-size": "300% 300%",
                        "animation": "redshift 4s ease infinite",
                        "color": "#ffffff",
                        "font-weight": "bold",
                        "border": "2px solid #ff9999",
                        "box-shadow": "0px 0px 15px rgba(255, 51, 51, 0.6), inset 0px 1px 3px rgba(255, 255, 255, 0.4)",
                        "transition": "all 0.5s ease"
                    }
                }
                return {}
            }
        },
        10: {
            requirementDescription: "Tier 1",
            effectDescription() {
                let ranks = player[this.layer].rank
                let boost = Decimal.pow(1.1, ranks)
                return "Ranks multiply money by <b>" + format(boost) + "x</b>"
            },
            done() { return player[this.layer].tier.gte(1) }
        },
        11: {
            requirementDescription: "Tier 2",
            effectDescription() {
                let tier = player[this.layer].tier
                let boost = Decimal.pow(100, tier)
                return "Tiers multiply money by <b>" + formatWhole(boost) + "x</b>"
            },
            done() { return player[this.layer].tier.gte(2) }
        },
        12: {
            requirementDescription: "Tier 3",
            effectDescription: "Unlock your first tier buyable.",
            done() { return player[this.layer].tier.gte(3) }
        },
        13: {
            requirementDescription: "Tier 4 [PERMANENT]",
            effectDescription: "Automatically gain mass and Ranks reset nothing.",
            done() { return player[this.layer].tier.gte(4) },
            style() {
                if (hasMilestone(this.layer, 13)) {
                    if (!document.getElementById("red-milestone-style")) {
                        let styleSheet = document.createElement("style")
                        styleSheet.id = "red-milestone-style"
                        styleSheet.innerText = `
                            @keyframes redshift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                        `
                        document.head.appendChild(styleSheet)
                    }
                    
                    return {
                        "background": "linear-gradient(45deg, #ff3333, #cc0000, #ff6666, #990000, #ff4d4d)",
                        "background-size": "300% 300%",
                        "animation": "redshift 4s ease infinite",
                        "color": "#ffffff",
                        "font-weight": "bold",
                        "border": "2px solid #ff9999",
                        "box-shadow": "0px 0px 15px rgba(255, 51, 51, 0.6), inset 0px 1px 3px rgba(255, 255, 255, 0.4)",
                        "transition": "all 0.5s ease"
                    }
                }
                return {}
            }
        },
        14: {
            requirementDescription: "Tier 5",
            effectDescription: "Unlock your second tier buyable.",
            done() { return player[this.layer].tier.gte(5) }
        },
        15: {
            requirementDescription: "Tier 7",
            effectDescription: "Unlock your third tier buyable.",
            done() { return player[this.layer].tier.gte(7) }
        },
        16: {
            requirementDescription: "Tier 8 [PERMANENT]",
            effectDescription: "Automate the rank buyables.",
            done() { return player[this.layer].tier.gte(8) },
            style() {
                if (hasMilestone(this.layer, 16)) {
                    if (!document.getElementById("red-milestone-style")) {
                        let styleSheet = document.createElement("style")
                        styleSheet.id = "red-milestone-style"
                        styleSheet.innerText = `
                            @keyframes redshift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                        `
                        document.head.appendChild(styleSheet)
                    }
                    
                    return {
                        "background": "linear-gradient(45deg, #ff3333, #cc0000, #ff6666, #990000, #ff4d4d)",
                        "background-size": "300% 300%",
                        "animation": "redshift 4s ease infinite",
                        "color": "#ffffff",
                        "font-weight": "bold",
                        "border": "2px solid #ff9999",
                        "box-shadow": "0px 0px 15px rgba(255, 51, 51, 0.6), inset 0px 1px 3px rgba(255, 255, 255, 0.4)",
                        "transition": "all 0.5s ease"
                    }
                }
                return {}
            }
        },
        17: {
            requirementDescription: "Tier 9",
            effectDescription: "Unlock your fourth tier buyable.",
            done() { return player[this.layer].tier.gte(9) }
        },
        18: {
            requirementDescription: "Rank 116",
            effectDescription: "Multiplies money by <b>1e20x</b>.",
            done() { return player[this.layer].rank.gte(116) }
        },
        19: {
            requirementDescription: "Tier 10 [PERMANENT]",
            effectDescription: "Automatically increase your Rank.",
            done() { return player[this.layer].tier.gte(10) },
            style() {
                if (hasMilestone(this.layer, 19)) {
                    if (!document.getElementById("red-milestone-style")) {
                        let styleSheet = document.createElement("style")
                        styleSheet.id = "red-milestone-style"
                        styleSheet.innerText = `
                            @keyframes redshift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                        `
                        document.head.appendChild(styleSheet)
                    }
                    
                    return {
                        "background": "linear-gradient(45deg, #ff3333, #cc0000, #ff6666, #990000, #ff4d4d)",
                        "background-size": "300% 300%",
                        "animation": "redshift 4s ease infinite",
                        "color": "#ffffff",
                        "font-weight": "bold",
                        "border": "2px solid #ff9999",
                        "box-shadow": "0px 0px 15px rgba(255, 51, 51, 0.6), inset 0px 1px 3px rgba(255, 255, 255, 0.4)",
                        "transition": "all 0.5s ease"
                    }
                }
                return {}
            }
        },
        20: {
            requirementDescription: "Tier 12",
            effectDescription: "Unlock your fifth tier buyable.",
            done() { return player[this.layer].tier.gte(12) }
        },
        21: {
            requirementDescription: "Rank 147",
            effectDescription: "Multiplies money by <b>1e50x</b>.",
            done() { return player[this.layer].rank.gte(147) }
        },
        22: {
            requirementDescription: "Tier 18",
            effectDescription: "Unlock your sixth tier buyable.",
            done() { return player[this.layer].tier.gte(18) }
        },
        23: {
            requirementDescription: "Rank 225",
            effectDescription: "Multiplies money by <b>1e111x</b>.",
            done() { return player[this.layer].rank.gte(225) }
        },
        24: {
            requirementDescription: "Tier 27 [PERMANENT]",
            effectDescription: "Unlock Tetrs.",
            done() { return player[this.layer].tier.gte(27) },
            style() {
                if (hasMilestone(this.layer, 24)) {
                    if (!document.getElementById("red-milestone-style")) {
                        let styleSheet = document.createElement("style")
                        styleSheet.id = "red-milestone-style"
                        styleSheet.innerText = `
                            @keyframes redshift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                        `
                        document.head.appendChild(styleSheet)
                    }
                    
                    return {
                        "background": "linear-gradient(45deg, #ff3333, #cc0000, #ff6666, #990000, #ff4d4d)",
                        "background-size": "300% 300%",
                        "animation": "redshift 4s ease infinite",
                        "color": "#ffffff",
                        "font-weight": "bold",
                        "border": "2px solid #ff9999",
                        "box-shadow": "0px 0px 15px rgba(255, 51, 51, 0.6), inset 0px 1px 3px rgba(255, 255, 255, 0.4)",
                        "transition": "all 0.5s ease"
                    }
                }
                return {}
            }
        },
        25: {
            requirementDescription: "Tetr 1",
            effectDescription: "^2 money.",
            done() { return player[this.layer].tetr.gte(1) },
        },
        26: {
            requirementDescription: "Tetr 2 [PERMANENT]",
            effectDescription: "Automatically increase your tier and tiers reset nothing.",
            done() { return player[this.layer].tetr.gte(2) },
            style() {
                if (hasMilestone(this.layer, 26)) {
                    if (!document.getElementById("red-milestone-style")) {
                        let styleSheet = document.createElement("style")
                        styleSheet.id = "red-milestone-style"
                        styleSheet.innerText = `
                            @keyframes redshift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                        `
                        document.head.appendChild(styleSheet)
                    }
                    
                    return {
                        "background": "linear-gradient(45deg, #ff3333, #cc0000, #ff6666, #990000, #ff4d4d)",
                        "background-size": "300% 300%",
                        "animation": "redshift 4s ease infinite",
                        "color": "#ffffff",
                        "font-weight": "bold",
                        "border": "2px solid #ff9999",
                        "box-shadow": "0px 0px 15px rgba(255, 51, 51, 0.6), inset 0px 1px 3px rgba(255, 255, 255, 0.4)",
                        "transition": "all 0.5s ease"
                    }
                }
                return {}
            }
        },
        27: {
            requirementDescription: "Tetr 3 [PERMANENT]",
            effectDescription: "Automatically increase your tetr. IT WILL STILL RESET!!",
            done() { return player[this.layer].tetr.gte(3) },
            style() {
                if (hasMilestone(this.layer, 27)) {
                    if (!document.getElementById("red-milestone-style")) {
                        let styleSheet = document.createElement("style")
                        styleSheet.id = "red-milestone-style"
                        styleSheet.innerText = `
                            @keyframes redshift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                        `
                        document.head.appendChild(styleSheet)
                    }
                    return {
                        "background": "linear-gradient(45deg, #ff3333, #cc0000, #ff6666, #990000, #ff4d4d)",
                        "background-size": "300% 300%",
                        "animation": "redshift 4s ease infinite",
                        "color": "#ffffff",
                        "font-weight": "bold",
                        "border": "2px solid #ff9999",
                        "box-shadow": "0px 0px 15px rgba(255, 51, 51, 0.6), inset 0px 1px 3px rgba(255, 255, 255, 0.4)",
                        "transition": "all 0.5s ease"
                    }
                }
                return {}
            }
        },
        28: {
            requirementDescription: "Tetr 4 [PERMANENT]",
            effectDescription: "Automate the tier buyables.",
            done() { return player[this.layer].tetr.gte(4) },
            style() {
                if (hasMilestone(this.layer, 28)) {
                    if (!document.getElementById("red-milestone-style")) {
                        let styleSheet = document.createElement("style")
                        styleSheet.id = "red-milestone-style"
                        styleSheet.innerText = `
                            @keyframes redshift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                        `
                        document.head.appendChild(styleSheet)
                    }
                    return {
                        "background": "linear-gradient(45deg, #ff3333, #cc0000, #ff6666, #990000, #ff4d4d)",
                        "background-size": "300% 300%",
                        "animation": "redshift 4s ease infinite",
                        "color": "#ffffff",
                        "font-weight": "bold",
                        "border": "2px solid #ff9999",
                        "box-shadow": "0px 0px 15px rgba(255, 51, 51, 0.6), inset 0px 1px 3px rgba(255, 255, 255, 0.4)",
                        "transition": "all 0.5s ease"
                    }
                }
                return {}
            }
        },
        29: {
            requirementDescription: "Tetr 5 [PERMANENT+]",
            effectDescription: "Unlock Layer Extenders... the most powerful feature in the game.",
            done() { return player[this.layer].tetr.gte(5) },
            style() {
                if (hasMilestone(this.layer, 29)) {
                    if (!document.getElementById("blue-milestone-style")) {
                        let styleSheet = document.createElement("style")
                        styleSheet.id = "blue-milestone-style"
                        styleSheet.innerText = `
                            @keyframes blueshift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                        `
                        document.head.appendChild(styleSheet)
                    }
                    
                    return {
                        "background": "linear-gradient(45deg, #2563eb, #1d4ed8, #3b82f6, #1e3a8a, #6366f1)",
                        "background-size": "300% 300%",
                        "animation": "blueshift 4s ease infinite",
                        "color": "#ffffff", 
                        "font-weight": "bold",
                        "border": "2px solid #93c5fd",
                        "box-shadow": "0px 0px 15px rgba(37, 99, 235, 0.7), inset 0px 1px 3px rgba(255, 255, 255, 0.4)",
                        "transition": "all 0.5s ease"
                    }
                }
                return {}
            }
        },
        30: {
            requirementDescription: "Tetr 30",
            effectDescription: "This is taking too long. Tetr resets nothing, and skip all the boring bits for once!!",
            done() { return player[this.layer].tetr.gte(30) },
        },
        31: {
            requirementDescription: "Tetr 127",
            effectDescription: "Oh no. OH NO. ^2 money again... WARNING: SEVERE LAG - but skip some bits.",
            done() { return player[this.layer].tetr.gte(127) },
        },
        32: {
            requirementDescription: "Tetr 544",
            effectDescription: "Uncap points. <i><strong>THY END IS NOW.</strong></i> *Though we do have to undo milestones 16 and 28 otherwise the game dies :(",
            done() { return player[this.layer].tetr.gte(544) },
        },
    },
    resetsNothing() {return hasUpgrade('ult',12)},
    branches:['ult'],
    row: 11, // Row the layer is in on the tree (0 is the first row)
    layerShown(){ return hasUpgrade('ult', 12) || hasMilestone('univ', 2) || player.univ.best.gte(2) },


})