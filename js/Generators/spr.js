addLayer("spr", {
    name: "super",
    symbol: "ξ",
    position: 0,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        coins: new Decimal(0),
        streak: 0,
        bestStreak: 0,
        lastFlip: "Flip the coin!",
        flipTimer: 0,
        shieldUsed: false,
    }},
    color: "#ff69c3",
    tooltip() {
        return formatWhole(player[this.layer].points) + " Super Generators"
    },
    effectDescription() {
        return "are you still amazed that these give something?"
    },
    requires: new Decimal("1.79e308"),
    resource: "super generators",
    baseResource: "tetration",
    baseAmount() { return player.hyp.upg14Tet },
    type: "static",
    exponent: 2,
        gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('elc', 21)) mult = mult.div(upgradeEffect('elc', 21))
        if (hasUpgrade('chg', 21)) mult = mult.div(upgradeEffect('chg', 21))
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    getNextAt(canMax) {
        let base = new Decimal(layers.spr.base || 2)
        let logBase = base.log10()
        let logRaw = layers.spr.requires.log10().add(player.spr.points.pow(layers.spr.exponent).times(logBase)).add(tmp.spr.gainMult.log10())
        if (hasUpgrade('chg', 23)) {
            return logRaw.max(1)
        }
        return Decimal.pow(10, logRaw).max(layers.spr.requires)
    },
    canReset() {
        return player.hyp.upg14Tet.gte(tmp.spr.nextAt)
    },
    branches: ['hyp'],
    row: 13,
    layerShown() { return isExperimental() && hasUpgrade('hyp', 24) || player.spr.points.gte(1) },
    resetsNothing() { return isExperimental() && hasUpgrade('hyp', 24) || player.spr.points.gte(1) },
    autoPrestige() { return isExperimental() && hasUpgrade('hyp', 24) || player.spr.points.gte(1) },
    onPrestige(gain) {
        if (new Decimal(gain).gte(1)) {
            if (!hasUpgrade('spr', 21)) {
                layerDataReset("hyp")
            }
            if (hasUpgrade('spr', 22)) {
                let bonus = upgradeEffect('spr', 22).sub(1)
                if (bonus.gt(0)) player.spr.points = player.spr.points.add(bonus)
            }
        }
    },
    update(diff) {
        if (hasUpgrade('spr', 41) && !inChallenge('spr', 13)) {
            let rate = hasChallenge('spr', 13) ? 20 : (hasUpgrade('spr', 44) ? 5 : 1)
            player.spr.flipTimer = (player.spr.flipTimer || 0) + diff * rate
            while (player.spr.flipTimer >= 1) {
                player.spr.flipTimer -= 1
                layers.spr.clickables[11].onClick()
            }
        }
    },
    componentStyles: {
        "microtabs"() {
            return { "border": "none" }
        },
    },
    microtabs: {
        stuff: {
            "Main": {
                content: [
                    ["display-text", function() {
                        let perTick = hasUpgrade('spr', 22) ? upgradeEffect('spr', 22) : new Decimal(1)
                        let perSec = canReset("spr") ? perTick.times(20) : new Decimal(0)
                        let capText = player.spr.points.gte(1e10) ? " <span style='color: #ff69c3; font-size: 12px;'>(Softcapped)</span>" : ""
                        return "You have <h2 style='color: #ff69c3; text-shadow: 0px 0px 8px #ff69c3;'>" + formatWhole(player.spr.points) + "</h2> super generators <span style='color: #ff99d6;'>(+" + format(perSec) + "/s)</span>" + capText + ", are you still amazed that these give something?"
                    }],
                    ["display-text", function() {
                        return "You have <h2 style='color: #ff69c3; text-shadow: 0px 0px 8px #ff69c3;'>^^" + format(player.hyp.upg14Tet) + "</h2> tetration (Next super generator at <h2 style='color: #ff69c3; text-shadow: 0px 0px 8px #ff69c3;'>^^" + format(tmp.spr.nextAt) + "</h2>)"
                    }],
                    "blank",
                    ["upgrades", [1, 2]],
                ],
            },
            "Anti-Boredom": {
                unlocked() { return hasUpgrade('spr', 23) },
                content: [
                    ["display-text", function() {
                        return "You have <h2 style='color: #ffd700; text-shadow: 0px 0px 8px #ffd700;'>" + formatWhole(player.spr.coins) + "</h2> coins"
                    }],
                    "blank",
                    ["clickable", 11],
                    "blank",
                    ["upgrades", [3,4,5]],
                    "blank",
                    ["challenges", [1]],
                ],
            },
        },
    },
    tabFormat: [
        ["microtabs", "stuff"],
    ],
    upgrades: {
        11: {
            title: "Very... interesting",
            description: "Unlock Electricity.",
            cost: new Decimal(1),
            canAfford() { return player.spr.points.gte(1) },
            pay() {},
            unlocked() { return true },
        },
        12: {
            title: "This is boring",
            description: "Automate Hyper Generator Upgrades",
            cost: new Decimal(10),
            canAfford() { return player.spr.points.gte(10) },
            pay() {},
            unlocked() { return true },
        },
        13: {
            title: "GO FASTER!!!",
            description: "Hyper generator ^^ starts at 1e306 instead of 1e303.",
            cost: new Decimal(100),
            canAfford() { return player.spr.points.gte(100) },
            pay() {},
            unlocked() { return hasUpgrade('spr', 12) },
        },
        14: {
            title: "It's about time",
            description: "Hyper generator ^^ starts at 1e308 instead of 1e306.",
            cost: new Decimal(250),
            canAfford() { return player.spr.points.gte(250) },
            pay() {},
            unlocked() { return hasUpgrade('spr', 13) },
        },
        21: {
            title: "No more flashing!",
            description: "Super Generators no longer reset Hyper Generators.",
            cost: new Decimal(1e3),
            canAfford() { return player.spr.points.gte(1e3) },
            pay() {},
            unlocked() { return hasUpgrade('spr', 14) },
        },
        22: {
            title: "Exponential bulking?",
            description: "You can bulk reset for Super Generators, and every OoM of Super Generators multiplies bulk by 5.",
            cost: new Decimal(5e3),
            canAfford() { return player.spr.points.gte(5e3) },
            pay() {},
            effect() {
                let oom = player.spr.points.max(1).log10().floor()
                if (oom.gt(10)) {
                    let scExp = hasUpgrade('spr', 24) ? 0.75 : 0.5
                    oom = new Decimal(10).add(oom.sub(10).pow(scExp))
                }
                let eff = Decimal.pow(5, oom)
                if (hasUpgrade('spr', 24)) eff = eff.times(1.5)
                if (hasUpgrade('ins', 11)) eff = eff.times(upgradeEffect('ins', 11))
                return eff
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade('spr', 21) },
        },
        23: {
            title: "Anti-Boredom? What the hell?",
            description: "Unlock the Anti-Boredom tab.",
            cost: new Decimal(1e9),
            canAfford() { return player.spr.points.gte(1e9) },
            pay() {},
            unlocked() { return hasUpgrade('spr', 22) },
        },
        24: {
            title: "The last one!",
            description: "Lower the 1e10 bulk softcap (^0.5 -> ^0.75).",
            cost: new Decimal(1.5e11),
            canAfford() { return player.spr.points.gte(1.5e11) },
            pay() {},
            unlocked() { return hasUpgrade('spr', 23) },
        },
        31: {
            title: "More coins!!!",
            description: "Double all coins earned from heads.",
            cost: new Decimal(5),
            currencyDisplayName: "coins",
            currencyInternalName: "coins",
            currencyLayer: "spr",
            unlocked() { return hasUpgrade('spr', 23) },
        },
        32: {
            title: "That's cheating",
            description: "Increase heads chance from 50% to 60%.",
            cost: new Decimal(25),
            currencyDisplayName: "coins",
            currencyInternalName: "coins",
            currencyLayer: "spr",
            unlocked() { return hasUpgrade('spr', 31) },
        },
        33: {
            title: "Even that's important.",
            description: "Multiply coins by (best streak + 1).",
            cost: new Decimal(100),
            currencyDisplayName: "coins",
            currencyInternalName: "coins",
            currencyLayer: "spr",
            effect() {
                return new Decimal(player.spr.bestStreak + 1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade('spr', 32) },
        },
        34: {
            title: "That's more cheating! Wait, wait...",
            description: "Increase heads chance to 70% and 3x Coin gain.",
            cost: new Decimal(500),
            currencyDisplayName: "coins",
            currencyInternalName: "coins",
            currencyLayer: "spr",
            unlocked() { return hasUpgrade('spr', 33) },
        },
        41: {
            title: "What does this even DO?",
            description: "Auto flip at 1/s.",
            cost: new Decimal(2500),
            currencyDisplayName: "coins",
            currencyInternalName: "coins",
            currencyLayer: "spr",
            unlocked() { return hasUpgrade('spr', 34) },
        },
        42: {
            title: "So, 100% chance and then 70? I don't get it.",
            description: "You can get 1 tails without breaking your streak.",
            cost: new Decimal(15000),
            currencyDisplayName: "coins",
            currencyInternalName: "coins",
            currencyLayer: "spr",
            unlocked() { return hasUpgrade('spr', 41) },
        },
        43: {
            title: "Coin coin",
            description: "Multiply coins based on coins.",
            cost: new Decimal(1e5),
            currencyDisplayName: "coins",
            currencyInternalName: "coins",
            currencyLayer: "spr",
            effect() {
                return player.spr.coins.add(10).log10().pow(1.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade('spr', 42) },
        },
        44: {
            title: "Finally a useful upgrade! Nevermind 5/s is too slow",
            description: "Increase Heads chance to 80%, and auto-flip 5 times per second.",
            cost: new Decimal(1e6),
            currencyDisplayName: "coins",
            currencyInternalName: "coins",
            currencyLayer: "spr",
            unlocked() { return hasUpgrade('spr', 43) },
        },
        51: {
            title: "*yawn* i'm getting kinda bored",
            description: "NOT ANYMORE! Unlock the anti-boredom challenges.",
            cost: new Decimal(1e12),
            currencyDisplayName: "coins",
            currencyInternalName: "coins",
            currencyLayer: "spr",
            unlocked() { return hasUpgrade('spr', 44) },
        },
    },
    clickables: {
        11: {
            title: "Flip Coin",
            display() {
                let chance = inChallenge('spr', 11) ? 50 : (hasUpgrade('spr', 44) ? 80 : (hasUpgrade('spr', 34) ? 70 : (hasUpgrade('spr', 32) ? 60 : 50)))
                let mult = new Decimal(1)
                if (hasUpgrade('spr', 31)) mult = mult.times(2)
                if (hasUpgrade('spr', 33)) mult = mult.times(upgradeEffect('spr', 33))
                if (hasUpgrade('spr', 34)) mult = mult.times(3)
                if (hasUpgrade('spr', 43)) mult = mult.times(upgradeEffect('spr', 43))
                if (hasChallenge('spr', 11)) mult = mult.times(10)
                let streakBase = inChallenge('spr', 12) ? 1 : (hasChallenge('spr', 12) ? 3 : 2)
                let nextGain = Decimal.pow(streakBase, player.spr.streak).times(mult)
                return player.spr.lastFlip + "<br><br>heads chance: <b>" + chance + "%</b><br>streak: <b>" + player.spr.streak + "</b> (best: " + player.spr.bestStreak + ")<br>next gain: <b>+" + formatWhole(nextGain) + "</b> coins"
            },
            canClick() { return hasUpgrade('spr', 23) },
            onClick() {
                let chance = inChallenge('spr', 11) ? 0.50 : (hasUpgrade('spr', 44) ? 0.80 : (hasUpgrade('spr', 34) ? 0.70 : (hasUpgrade('spr', 32) ? 0.60 : 0.50)))
                if (Math.random() < chance) {
                    let mult = new Decimal(1)
                    if (hasUpgrade('spr', 31)) mult = mult.times(2)
                    if (hasUpgrade('spr', 33)) mult = mult.times(upgradeEffect('spr', 33))
                    if (hasUpgrade('spr', 34)) mult = mult.times(3)
                    if (hasUpgrade('spr', 43)) mult = mult.times(upgradeEffect('spr', 43))
                    if (hasChallenge('spr', 11)) mult = mult.times(10)
                    let streakBase = inChallenge('spr', 12) ? 1 : (hasChallenge('spr', 12) ? 3 : 2)
                    let gain = Decimal.pow(streakBase, player.spr.streak).times(mult)
                    player.spr.coins = player.spr.coins.add(gain)
                    player.spr.streak += 1
                    if (player.spr.streak > player.spr.bestStreak) player.spr.bestStreak = player.spr.streak
                    player.spr.lastFlip = "<b style='color:#0b5300;'>heads! (+" + formatWhole(gain) + " coins)</b>"
                } else if (hasUpgrade('spr', 42) && !player.spr.shieldUsed && player.spr.streak > 0) {
                    player.spr.shieldUsed = true
                    player.spr.lastFlip = "<b style='color:#003366;'>tails! streak saved.</b>"
                } else {
                    player.spr.streak = 0
                    player.spr.shieldUsed = false
                    if (inChallenge('spr', 13)) player.spr.coins = player.spr.coins.div(2).floor()
                    player.spr.lastFlip = "<b style='color:#7a0000;'>tails! streak reset.</b>"
                }
            },
            style() {
                return {
                    "width": "220px",
                    "height": "140px",
                    "border-radius": "50%",
                    "background": "radial-gradient(circle, #ffe066 0%, #cc9900 100%)",
                    "border": "4px solid #fff3b0",
                    "color": "#1a1400",
                    "font-size": "13px",
                    "box-shadow": "0px 0px 18px rgba(255, 215, 0, 0.5)",
                }
            },
        },
    },
    challenges: {
        11: {
            name: "Get lucky",
            challengeDescription: "Heads chance is always 50%.",
            goalDescription: "10,000 coins and relying on your own luck",
            canComplete() { return player.spr.coins.gte(1e4) },
            rewardDescription: "10x coins.",
            onEnter() {
                player.spr.coins = new Decimal(0)
                player.spr.streak = 0
                player.spr.shieldUsed = false
                player.spr.lastFlip = "challenge started!"
            },
            unlocked() { return hasUpgrade('spr', 51) },
        },
        12: {
            name: "No scaling?",
            challengeDescription: "Heads don't double the gain anymore.",
            goalDescription: "1,000,000 coins",
            canComplete() { return player.spr.coins.gte(1e6) },
            rewardDescription: "Coin gain is 3^streak instead of 2^streak now.",
            onEnter() {
                player.spr.coins = new Decimal(0)
                player.spr.streak = 0
                player.spr.shieldUsed = false
                player.spr.lastFlip = "challenge started!"
            },
            unlocked() { return hasUpgrade('spr', 51) },
        },
    },
})
