addLayer("rad", {
    name: "rad",
    symbol: "☢",
    position: 1,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        generating: false,
        overloadtimer: 0,
        currentGain: 0,
        cooldownTimer: 0,
        bonusCap: new Decimal(0),
    }},
    color: "#39ff14",
    nodeStyle: {
        background: "linear-gradient(135deg, #1a4d00, #000000)",
        backgroundOrigin: "border-box",
        borderColor: "#39ff14",
        borderWidth: "2px",
        color: "#39ff14",
        boxShadow: "0 0 15px #39ff14, inset 0 0 10px #1a4d00",
        textShadow: "0 0 5px #39ff14",
    },
    tooltip() { 
        return formatWhole(player[this.layer].points) + "% Radioactivity" 
    },
    requires: new Decimal("1e1e1e1e1e1e6"),
    resource: "radioactivity",
    baseResource: "money",
    baseAmount() {return player.points},
    type: "static",
    exponent: 2,
    gainMult() {
        mult = new Decimal(1)
        return mult
    },
    gainExp() {
        exp = new Decimal (1)
        return exp
    },
    maxRadiation() {
        let levels = getBuyableAmount(this.layer, 11)
        let baseCap = new Decimal(100).add(levels.times(5))
        return baseCap.add(player[this.layer].bonusCap || 0)
    },
    maxExpandCoreLevels() {
        let stabilizerLevels = getBuyableAmount(this.layer, 12)
        return new Decimal(3).add(stabilizerLevels)
    },
    effect() {
        return player[this.layer].points.times(0.01).add(1)
    },
    effectDescription() {
        if (player[this.layer].overloadtimer > 0) {
            return "oh noes! you got too much radioactivity and money gain is raised to ^0.001 for " + format(player[this.layer].overloadtimer) + "s!"
        }
        return "boosting money gain by ^" + format(this.effect()) + ". (this is kinda unsafe...)"
    },
    update(diff) {
        let maxRad = tmp[this.layer].maxRadiation

        if (player[this.layer].cooldownTimer > 0) {
            player[this.layer].cooldownTimer = Math.max(0, player[this.layer].cooldownTimer - diff)
        }

        if (hasUpgrade(this.layer, 12)) {
            let bonus = new Decimal(player[this.layer].bonusCap || 0)
            let maxClickableCap = hasUpgrade(this.layer, 22) ? 300 : 60
            
            if (player[this.layer].cooldownTimer <= 0 && player[this.layer].overloadtimer <= 0 && bonus.lt(maxClickableCap)) {
                player[this.layer].bonusCap = new Decimal(player[this.layer].bonusCap || 0).add(1)
                let currentCooldown = 60
                if (hasUpgrade(this.layer, 22)) currentCooldown = 1
                else if (hasUpgrade(this.layer, 21)) currentCooldown = 6
                player[this.layer].cooldownTimer = currentCooldown
            }
        }

        if (hasUpgrade(this.layer, 13)) {
            if (tmp[this.layer].buyables[11].canAfford) {
                buyBuyable(this.layer, 11)
            }
            if (tmp[this.layer].buyables[12].canAfford) {
                buyBuyable(this.layer, 12)
            }
        }

        if (hasUpgrade(this.layer, 14)) {
            player[this.layer].generating = false 
            player[this.layer].overloadtimer = 0  
            player[this.layer].currentGain = 0
            let difference = new Decimal(5).sub(getBuyableAmount(this.layer, 13))
            player[this.layer].points = maxRad.sub(difference).max(0) 
        }
        else {
            if (player[this.layer].overloadtimer > 0) {
                player[this.layer].overloadtimer = player[this.layer].overloadtimer - diff
                if (player[this.layer].overloadtimer <= 0) {
                    player[this.layer].overloadtimer = 0
                    player[this.layer].points = new Decimal(0)
                    player[this.layer].generating = false
                    player[this.layer].currentGain = 0
                }
            }
            if (player[this.layer].generating) {
                player[this.layer].currentGain = Math.random() * 30 - 10
                let gain = new Decimal(player[this.layer].currentGain)
                let nextpoints = player[this.layer].points.add(gain.times(diff))
                if (nextpoints.gte(maxRad)) {
                    player[this.layer].points = maxRad
                    player[this.layer].generating = false
                    player[this.layer].overloadtimer = 10
                    player[this.layer].currentGain = 0
                } else {
                    player[this.layer].points = nextpoints
                }
            } else {
                if (player[this.layer].overloadtimer <= 0) {
                    player[this.layer].currentGain = 0
                }
            }
        }
    },
    clickables: {
        11: {
            display() { 
                let displayValue = format(player[this.layer].currentGain)
                return "<h2>start generating</h2><br>get " + displayValue + " radioactivity/s." 
            },
            canClick() { 
                let maxRad = tmp[this.layer].maxRadiation
                return !player[this.layer].generating && player[this.layer].points.lt(maxRad) && player[this.layer].overloadtimer <= 0 && !hasUpgrade(this.layer, 14) 
            },
            unlocked() { return !hasUpgrade(this.layer, 14) },
            onClick() { player[this.layer].generating = true },
            style: {
                "border-radius": "30px",
                "height": "140px",
                "width": "140px",
                "font-family": "monospace"
            }
        },
        12: {
            display() { 
                return "<h2>stop generating</h2><br>you no longer get radioactivity." 
            },
            canClick() { return player[this.layer].generating && !hasUpgrade(this.layer, 14) },
            unlocked() { return !hasUpgrade(this.layer, 14) },
            onClick() { player[this.layer].generating = false },
            style: {
                "border-radius": "30px",
                "height": "140px",
                "width": "140px",
                "font-family": "monospace"
            }
        },
        13: {
            display() { 
                return "<h2>restart</h2><br>set radioactivity to 0, just in case." 
            },
            canClick() { return player[this.layer].points.gt(0) && player[this.layer].overloadtimer <= 0 },
            onClick() { 
                player[this.layer].points = new Decimal(0)
                player[this.layer].generating = false
            },
            style: {
                "border-radius": "30px",
                "height": "140px",
                "width": "140px",
                "font-family": "monospace"
            }
        },
        14: {
            unlocked() { return hasUpgrade(this.layer, 11) },
            display() { 
                let bonus = new Decimal(player[this.layer].bonusCap || 0)
                let maxClickableCap = hasUpgrade(this.layer, 22) ? 300 : 60
                
                if (bonus.gte(maxClickableCap)) {
                    return "<h2>add</h2><br>maximum limit reached (+" + maxClickableCap + ")"
                }
                if (player[this.layer].cooldownTimer > 0) {
                    return "<h2>overheating</h2><br>cooldown: " + format(player[this.layer].cooldownTimer) + "s.<br> progress: " + formatWhole(bonus) + "/" + maxClickableCap
                }
                return "<h2>add</h2><br>adds +1 to radioactivity cap.<br><br>progress: " + formatWhole(bonus) + "/" + maxClickableCap 
            },
            canClick() { 
                let bonus = new Decimal(player[this.layer].bonusCap || 0)
                let maxClickableCap = hasUpgrade(this.layer, 22) ? 300 : 60
                return player[this.layer].cooldownTimer <= 0 && player[this.layer].overloadtimer <= 0 && bonus.lt(maxClickableCap) 
            },
            onClick() { 
                player[this.layer].bonusCap = new Decimal(player[this.layer].bonusCap || 0).add(1)
                let currentCooldown = 60
                if (hasUpgrade(this.layer, 22)) currentCooldown = 1
                else if (hasUpgrade(this.layer, 21)) currentCooldown = 6
                
                player[this.layer].cooldownTimer = currentCooldown
            },
            style: {
                "border-radius": "30px",
                "height": "140px",
                "width": "140px",
                "font-family": "monospace"
            }
        },
        21: {
            unlocked() { return hasUpgrade(this.layer, 24) },
            display() { 
                return "<h2>the most useless(?) feature</h2><br>adds +0.001 money per click." 
            },
            canClick() { return player[this.layer].overloadtimer <= 0 },
            onClick() { 
                player.points = player.points.add(0.001)
            },
            style: {
                "border-radius": "30px",
                "height": "140px",
                "width": "140px",
                "font-family": "monospace"
            }
        },
    },
    upgrades: {
        11: {
            title: "too radioactive!!",
            description: "unlock a new clickable that increases your radioactivity cap.",
            cost: new Decimal(124.5),
            currencyDisplayName: "radioactivity",
            currencyInternalName: "points",
            currencyLayer: "rad",
        },
        12: {
            title: "the afk universe",
            description: "autoclicks the last clickable!",
            cost: new Decimal(149.5),
            currencyDisplayName: "radioactivity",
            currencyInternalName: "points",
            currencyLayer: "rad",
        },
        13: {
            title: "the greatest automator that's ever lived.",
            description: "automates the buyables! does NOT automate the 3rd buyable.",
            cost: new Decimal(174.5),
            currencyDisplayName: "radioactivity",
            currencyInternalName: "points",
            currencyLayer: "rad",
        },
        14: {
            title: "riskgrade? idk",
            description() {
                let currentPercent = new Decimal(5).sub(getBuyableAmount(this.layer, 13))
                return "you can no longer start/stop radioactivity generation, but radioactivity is always " + formatWhole(currentPercent) + "% below the cap."
            },
            cost: new Decimal(199.5),
            currencyDisplayName: "radioactivity",
            currencyInternalName: "points",
            currencyLayer: "rad",
        },
        21: {
            title: "i'm impatient",
            description: "reduces the cooldown of the last clickable to 6s, from 60s.",
            cost: new Decimal(204.5),
            currencyDisplayName: "radioactivity",
            currencyInternalName: "points",
            currencyLayer: "rad",
        },
        22: {
            title: "no, i'm like REALLY impatient.",
            description: "increase cap of the last clickable to 300 from 60, and reduce the cooldown AGAIN to 1s, from 6s.",
            cost: new Decimal(236.5),
            currencyDisplayName: "radioactivity",
            currencyInternalName: "points",
            currencyLayer: "rad",
        },
        23: {
            title: "can finally forget about it",
            description: "automate absurd generator gain.",
            cost: new Decimal(599.5),
            currencyDisplayName: "radioactivity",
            currencyInternalName: "points",
            currencyLayer: "rad",
        },
        24: {
            title: "the final",
            description: "unlock a clickable that gives +0.001 money per click. how is this useful?",
            cost: new Decimal(723.5),
            currencyDisplayName: "radioactivity",
            currencyInternalName: "points",
            currencyLayer: "rad",
        },
    },
    buyables: {
        11: {
            title: "the greatest upgrade that's ever lived",
            cost(x) { 
                return new Decimal(98).add(x.times(5)) 
            },
            display() { 
                let maxLevels = tmp[this.layer].maxExpandCoreLevels
                return "increase maximum radioactivity cap by +5.\n\n" +
                    "amount: " + formatWhole(player[this.layer].buyables[this.id]) + "/" + formatWhole(maxLevels) + "\n" +
                    "current cap: " + formatWhole(tmp[this.layer].maxRadiation) + "%\n\n" +
                    "cost: " + formatWhole(this.cost()) + " radioactivity"
            },
            canAfford() { 
                let maxLevels = tmp[this.layer].maxExpandCoreLevels
                return player[this.layer].points.gte(this.cost()) && player[this.layer].buyables[this.id].lt(maxLevels)
            },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            style: {
                "border-radius": "30px",
                "height": "220px",
                "width": "190px",
                "font-family": "monospace"
            }
        },
        12: {
            title: "peak upgrade",
            cost(x) { 
                return new Decimal(108).add(x.times(10)) 
            },
            display() { 
                return "increase the maximum level cap of the greatest upgrade that's ever lived by +1.\n\n" +
                    "amount: " + formatWhole(player[this.layer].buyables[this.id]) + "\n\n" +
                    "cost: " + formatWhole(this.cost()) + " radioactivity"
            },
            canAfford() { 
                return player[this.layer].points.gte(this.cost()) 
            },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            style: {
                "border-radius": "30px",
                "height": "220px",
                "width": "190px",
                "font-family": "monospace"
            }
        },
        13: {
            title: "broke the cap",
            unlocked() { return hasUpgrade(this.layer, 14) },
            cost(x) { 
                return new Decimal(215).add(x.times(15)) 
            },
            display() { 
                let currentDiff = new Decimal(5).sub(player[this.layer].buyables[this.id])
                return "reduces the difference between the 'riskgrade? idk' upgrade cap and radioactivity by 1% per level.\n\n" +
                    "amount: " + formatWhole(player[this.layer].buyables[this.id]) + " / 4\n" +
                    "difference: -" + formatWhole(currentDiff) + "%\n\n" +
                    "cost: " + formatWhole(this.cost()) + " radioactivity"
            },
            canAfford() { 
                return player[this.layer].points.gte(this.cost()) && player[this.layer].buyables[this.id].lt(4)
            },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            style: {
                "border-radius": "30px",
                "height": "220px",
                "width": "190px",
                "font-family": "monospace"
            }
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "effect-description",
        "blank",
        "clickables",
        "blank",
        "upgrades",
        "milestones",
        "blank",
        "buyables"
    ],
    branches:['abs'],
    row: 10,
    layerShown(){return hasChallenge('univ',32)},
})