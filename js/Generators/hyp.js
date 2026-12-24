addLayer("hyp", {
    name: "hyper",
    symbol: "ν",
    position: 0,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        generatorPoints: new Decimal(0),
        upg14Tet: new Decimal(1.01),
    }},
    color: "#ff00ff",
    requires: new Decimal(10),
    resource: "hyper generators",
    baseResource: "money",
    baseAmount() { return player.points },
    type: "static",
    exponent: 0.666,
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade('hyp', 22)) mult = mult.times(upgradeEffect('hyp', 22))
        return mult
    },
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Hyper Generators"
    },
    effectDescription() {
        return "and we're back..."
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 12,
    layerShown() { return isExperimental() && player.univ.points.gte(3) || player.hyp.points.gte(1) },
    resetsNothing() { return isExperimental() && player.univ.points.gte(3) || player.hyp.points.gte(1) },
    autoPrestige() { return isExperimental() && player.univ.points.gte(3) || player.hyp.points.gte(1) },
    branches: ["ult"],
    gpGain() {
        if (player.hyp.points.lte(0)) return new Decimal(0)
        let gain = player.hyp.points.pow(1.2)
        if (hasUpgrade('hyp', 11)) gain = gain.times(upgradeEffect('hyp', 11))
        return gain
    },
    autoUpgrade() { return hasUpgrade('spr', 12) },
    update(diff) {
        if (player.hyp.points.gt(0)) {
            player.hyp.generatorPoints = player.hyp.generatorPoints.add(tmp.hyp.gpGain.times(diff))
        }
        let maxVal = new Decimal("(e^1.79e308)1")
        let hasTet = hasUpgrade('hyp', 14) || hasUpgrade('chg', 14)
        if (hasTet) {
            if (!player.hyp.previewRun) {
                let startTet = hasUpgrade('spr', 14) ? new Decimal("1e308") : (hasUpgrade('spr', 13) ? new Decimal("1e306") : (hasUpgrade('chg', 23) ? new Decimal("1e303") : new Decimal(1.01)))
                if (player.hyp.upg14Tet.lt(startTet)) {
                    player.hyp.upg14Tet = startTet
                }
            }
            let baseRate = hasUpgrade('chg', 14) ? 1000 : (hasUpgrade('hyp', 23) ? 2 : (hasUpgrade('hyp', 22) ? 1.25 : (hasUpgrade('hyp', 21) ? 1.05 : 1.01)))
            let tetRate = player.hyp.previewRun ? (player.hyp.previewSpeed || 10) : baseRate
            player.hyp.upg14Tet = player.hyp.upg14Tet.times(Decimal.pow(tetRate, diff)).min("1.79e308")
            if (player.hyp.previewRun && player.hyp.upg14Tet.gte("1.79e308")) {
                player.hyp.previewRun = false
            }
        }
        if (hasUpgrade('hyp', 13)) {
            let hypGain = upgradeEffect('hyp', 13)
            if (hasTet) {
                let tet = player.hyp.upg14Tet
                if (tet.lt(1e15)) {
                    hypGain = hypGain.max(10).tetrate(tet)
                } else {
                    let newSlog = hypGain.max(10).slog(10).add(tet).min("1.79e308")
                    let layer = newSlog.floor()
                    let rem = newSlog.sub(layer).toNumber()
                    hypGain = Decimal.fromComponents(1, layer.toNumber(), Math.pow(10, rem))
                }
            }
            if (isNaN(hypGain.mag) || !isFinite(hypGain.layer) || hypGain.gt(maxVal)) hypGain = maxVal
            player.hyp.points = player.hyp.points.add(hypGain.times(diff))
            if (isNaN(player.hyp.points.mag) || !isFinite(player.hyp.points.layer) || player.hyp.points.gt(maxVal)) player.hyp.points = maxVal
        }
    },
    tabFormat: [
        "main-display",
        ["display-text", function() {
            return "You have <h2 style='color: #ff00ff; text-shadow: 0px 0px 8px #ff00ff;'>" + format(player.hyp.generatorPoints) + "</h2> generator points (+" + format(tmp.hyp.gpGain) + "/s)"
        }],
        ["display-text", function() {
            if (!hasUpgrade('hyp', 14) && !hasUpgrade('chg', 14)) return ""
            let baseRate = hasUpgrade('chg', 14) ? 1000 : (hasUpgrade('hyp', 23) ? 2 : (hasUpgrade('hyp', 22) ? 1.25 : (hasUpgrade('hyp', 21) ? 1.05 : 1.01)))
            let activeRate = player.hyp.previewRun ? (player.hyp.previewSpeed || 10) : baseRate
            return "<br>Your Hyper Generator gain is being tetrated by <h2 style='color: #ff00ff; text-shadow: 0px 0px 8px #ff00ff;'>^^" + format(player.hyp.upg14Tet) + "</h2> (x" + formatWhole(activeRate) + "/s)"
        }],
        "blank",
        ["row", [["clickable", 11], ["clickable", 12]]],
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Wait wait wait...",
            description: "Hyper Generators boost Generator Point gain.",
            cost: new Decimal(10),
            currencyDisplayName: "generator points",
            currencyInternalName: "generatorPoints",
            currencyLayer: "hyp",
            effect() {
                return player.hyp.points.add(1).pow(2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        12: {
            title: "Impossible...",
            description: "Start getting Ultra Generators automatically at 1/s. Generator Points boost Ultra Generator gain.",
            cost: new Decimal(50),
            currencyDisplayName: "generator points",
            currencyInternalName: "generatorPoints",
            currencyLayer: "hyp",
            effect() {
                return player.hyp.generatorPoints.add(1).pow(0.35)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "/s" },
            unlocked() { return hasUpgrade('hyp', 11) },
        },
        13: {
            title: "Feedback loop, first edition",
            description: "The square root of generator points generate hyper generators.",
            cost: new Decimal(250),
            currencyDisplayName: "generator points",
            currencyInternalName: "generatorPoints",
            currencyLayer: "hyp",
            effect() {
                let hypGain = player.hyp.generatorPoints.sqrt()
                let softcapStart = new Decimal("e1e33")
                if (hypGain.gt(softcapStart)) {
                    hypGain = hypGain.div(softcapStart).root(10).times(softcapStart)
                }
                return hypGain
            },
            effectDisplay() {
                let eff = upgradeEffect(this.layer, this.id)
                let soft = player.hyp.generatorPoints.sqrt().gt("e1e33") ? " (softcapped)" : ""
                return "+" + format(eff) + "/s" + soft
            },
            unlocked() { return hasUpgrade('hyp', 12) },
        },
        14: {
            title: "Feedback loop, second edition",
            description: "Start tetrating the gain of hyper generators. It starts at ^^1.01, and is x1.01'd every second. Also, log10(slog(hyper gens)) multiply money gain.",
            cost: new Decimal("e3.42851e33"),
            currencyDisplayName: "generator points",
            currencyInternalName: "generatorPoints",
            currencyLayer: "hyp",
            effect() {
                let moneyMult = player.hyp.points.add(10).slog(10).max(1).log10().max(1)
                return { tet: player.hyp.upg14Tet, mult: moneyMult }
            },
            effectDisplay() {
                let eff = upgradeEffect(this.layer, this.id)
                return "^^" + format(eff.tet) + ", " + format(eff.mult) + "x"
            },
            unlocked() { return hasUpgrade('hyp', 13) },
        },
        21: {
            title: "Feedback loop, third edition",
            description: "Increase the previous feedback loop's tetration from x1.01/s to x1.05/s.",
            cost: new Decimal(2),
            currencyDisplayName: "tetration",
            currencyInternalName: "upg14Tet",
            currencyLayer: "hyp",
            canAfford() {
                return player.hyp.upg14Tet.gte(2)
            },
            pay() {},
            unlocked() { return hasUpgrade('hyp', 14) },
        },
        22: {
            title: "Feedback loop, fourth edition",
            description: "Increase the previous feedback loop's tetration from x1.05/s to x1.25/s.",
            cost: new Decimal(1e3),
            currencyDisplayName: "tetration",
            currencyInternalName: "upg14Tet",
            currencyLayer: "hyp",
            canAfford() {
                return player.hyp.upg14Tet.gte(1e3)
            },
            pay() {},
            unlocked() { return hasUpgrade('hyp', 21) },
        },
        23: {
            title: "Feedback loop, fifth edition",
            description: "Increase the previous feedback loop's tetration from x1.25/s to x2/s.",
            cost: new Decimal(3.429e33),
            currencyDisplayName: "tetration",
            currencyInternalName: "upg14Tet",
            currencyLayer: "hyp",
            canAfford() {
                return player.hyp.upg14Tet.gte(3.429e33)
            },
            pay() {},
            unlocked() { return hasUpgrade('hyp', 22) },
        },
        24: {
            title: "The second one in the list!",
            description: "Unlock Super Generators.",
            cost: new Decimal("1e300"),
            currencyDisplayName: "tetration",
            currencyInternalName: "upg14Tet",
            currencyLayer: "hyp",
            canAfford() {
                return player.hyp.upg14Tet.gte("1e300")
            },
            pay() {},
            unlocked() { return hasUpgrade('hyp', 23) },
        },
    },
    clickables: {
        11: {
            title: "Reset",
            display() {
                return "Reset Hyper Generators, and watch the new notation that cookie added!"
            },
            canClick() { return true },
            onClick() {
                layerDataReset("hyp")
                player.hyp.previewRun = true
                player.hyp.upg14Tet = new Decimal(1.01)
            },
            style() {
                return {
                    "width": "220px",
                    "min-height": "110px",
                    "background": "#330033",
                    "border": "2px solid #ff00ff",
                    "color": "#ffccff",
                    "box-shadow": "0px 0px 12px rgba(255, 0, 255, 0.45)",
                }
            },
        },
        12: {
            title: "Preview Speed",
            display() {
                let speed = player.hyp.previewSpeed || 10
                return "Current: <b>" + formatWhole(speed) + "x/s</b><br><br>Click to change (10x / 2x / 1,000x)."
            },
            canClick() { return true },
            onClick() {
                let speed = player.hyp.previewSpeed || 10
                player.hyp.previewSpeed = speed === 10 ? 2 : (speed === 2 ? 1000 : 10)
            },
            style() {
                return {
                    "width": "180px",
                    "min-height": "110px",
                    "background": "#220033",
                    "border": "2px solid #cc66ff",
                    "color": "#f2ccff",
                }
            },
        },
    },
})
