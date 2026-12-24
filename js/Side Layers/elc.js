addLayer("elc", {
    name: "electricity",
    symbol: "ϟ",
    nodeStyle() {
        return {
            "background": "radial-gradient(circle, #2b2600 0%, #110f00 100%)",
            "border": "3px solid #ffe600",
            "color": "#ffe600",
            "text-shadow": "0px 0px 10px #ffe600, 0px 0px 20px #ffaa00",
            "box-shadow": "0px 0px 15px rgba(255, 230, 0, 0.6), inset 0px 0px 12px rgba(255, 230, 0, 0.35)",
            "font-size": "44px",
        }
    },
    position: 1,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        activeSlots: [],
        heat: { abs: 0, ult: 0, hyp: 0, spr: 0, terri: 0, per: 0, sup: 0, elc: 0, chg: 0, all: 0},
        overheat: { abs: 0, ult: 0, hyp: 0, spr: 0, terri: 0, per: 0, sup: 0, elc: 0, chg: 0, all: 0 },
        maxHeatTime: { abs: 0, ult: 0, hyp: 0, spr: 0, terri: 0, per: 0, sup: 0, elc: 0, chg: 0, all: 0 },
    }},
    color: "#ffe600",
    requires: new Decimal(1),
    resource: "electricity",
    baseResource: "super generators",
    baseAmount() { return player.spr.points },
    type: "none",
    row: 12,
    layerShown() { return isExperimental() && hasUpgrade('spr', 11) || player.elc.points.gte(1) },
    branches: ["hyp"],

    getActiveSlots() {
        if (!Array.isArray(player.elc.activeSlots)) {
            player.elc.activeSlots = (player.elc.activeSlot && player.elc.activeSlot !== "none") ? [player.elc.activeSlot] : []
        }
        return player.elc.activeSlots
    },

    genBaseOutput(key) {
      if (key === "abs" && player.abs.points.gt(0)) return player.abs.points.add(10).slog(10).max(1).log10()
      if (key === "ult" && player.ult.points.gt(0)) return player.ult.points.add(10).slog(10).max(1).log10().div(10)
      if (key === "hyp" && player.hyp.points.gt(0)) return player.hyp.points.add(10).slog(10).max(1).log10().div(3)
      if (key === "spr" && player.spr.points.gt(0)) return player.spr.points.pow(1.5).times(250)
      if (key === "terri" && player.terri.points.gt(0)) return player.terri.points.add(10).slog(10).max(1).log10().add(1)
      if (key === "per" && player.per.points.gt(0)) return player.per.points.add(10).slog(10).max(1).log10().add(1).times(3)
      if (key === "sup" && player.sup.points.gt(0)) return player.sup.points.add(10).slog(10).max(1).log10().add(1).times(10)
      if (key === "elc" && player.elc.points.gt(0)) return player.elc.points.add(1).pow(0.45).times(2)
      if (key === "chg") return player.chg.points.add(1).pow(0.45).times(0.5)
      if (key === "all") return player.elc.points.add(10).log10().pow(1.5)
      return new Decimal(0)
    },

    everythingBoost() {
        if (!hasUpgrade('elc', 34) || !layers.elc.getActiveSlots().includes("all")) return new Decimal(1)
        let base = layers.elc.genBaseOutput("all")
        let heat = (player.elc.heat && player.elc.heat.all) ? player.elc.heat.all : 0
        let oh = (player.elc.overheat && player.elc.overheat.all) ? player.elc.overheat.all : 0
        if (oh > 0) return base.sqrt().max(1)
        let heatMult = hasUpgrade('elc', 12) ? (1 + heat * 0.24) : (1 + heat / 25)
        let decay = (hasUpgrade('chg', 11) && !hasUpgrade('elc', 32) && player.elc.maxHeatTime) ? (1 + (player.elc.maxHeatTime.all || 0) / 30) : 1
        return base.times(heatMult).div(decay).max(1)
    },

    genHeatRate(key) {
        let rates = { terri: 1.5, per: 2.5, sup: 3.5, abs: 4.0, ult: 6.0, hyp: 9.0, spr: 14.0, elc: 18.0, chg: 22.0, all: 25.0 }
        let baseRate = rates[key] || 5
        if (hasUpgrade('elc', 13)) baseRate *= 0.7
        return baseRate
    },

    genEffectiveOutput(key) {
        let base = layers.elc.genBaseOutput(key)
        if (base.lte(0)) return new Decimal(0)
        if (!player.elc.heat) player.elc.heat = { abs: 0, ult: 0, hyp: 0, spr: 0, terri: 0, per: 0, sup: 0, elc: 0, chg: 0, all: 0 }
        if (!player.elc.overheat) player.elc.overheat = { abs: 0, ult: 0, hyp: 0, spr: 0, terri: 0, per: 0, sup: 0, elc: 0, chg: 0, all: 0 }
        if (!player.elc.maxHeatTime) player.elc.maxHeatTime = { abs: 0, ult: 0, hyp: 0, spr: 0, terri: 0, per: 0, sup: 0, elc: 0, chg: 0, all: 0 }

        if (player.elc.overheat[key] > 0) return base.sqrt()
        let heatMult = hasUpgrade('elc', 12) ? (1 + player.elc.heat[key] * 0.24) : (1 + player.elc.heat[key] / 25)
        let decay = (hasUpgrade('chg', 11) && !hasUpgrade('elc', 32)) ? (1 + (player.elc.maxHeatTime[key] || 0) / 30) : 1
        return base.times(heatMult).div(decay).times(key !== "all" ? layers.elc.everythingBoost() : 1)
    },

    elcGen() {
        let slots = layers.elc.getActiveSlots()
        let gain = new Decimal(0)
        for (let s of slots) {
            if (s === "chg" || s === "all") continue
            gain = gain.add(layers.elc.genEffectiveOutput(s))
        }
        if (hasUpgrade('elc', 11)) gain = gain.times(upgradeEffect('elc', 11))
        return gain
    },

    update(diff) {
        if (hasUpgrade('chg', 12)) {
            let hadChg = layers.elc.getActiveSlots().includes("chg")
            let hadAll = layers.elc.getActiveSlots().includes("all")
            let available = ["abs", "ult", "hyp", "spr", "terri", "per", "sup"]
            if (hasUpgrade('elc', 23)) available.push("elc")
            available.sort((a, b) => {
                let outA = layers.elc.genEffectiveOutput(a)
                let outB = layers.elc.genEffectiveOutput(b)
                if (outB.gt(outA)) return 1
                if (outB.lt(outA)) return -1
                return 0
            })
            let limit = hasUpgrade('elc', 33) ? available.length : 3
            let nextSlots = available.slice(0, limit)
            if (hadChg) nextSlots.push("chg")
            if (hadAll) nextSlots.push("all")
            player.elc.activeSlots = nextSlots
        }
        
        if (!player.elc.heat) player.elc.heat = { abs: 0, ult: 0, hyp: 0, spr: 0, terri: 0, per: 0, sup: 0 }
        if (!player.elc.overheat) player.elc.overheat = { abs: 0, ult: 0, hyp: 0, spr: 0, terri: 0, per: 0, sup: 0 }

        let slots = layers.elc.getActiveSlots()
        let keys = ["abs", "ult", "hyp", "spr", "terri", "per", "sup", "elc", "chg", "all"]
        let coolRate = hasUpgrade('elc', 13) ? 4 : 2.5

        for (let k of keys) {
            let isActive = slots.includes(k)
            if (player.elc.overheat[k] > 0) {
                let ohCool = isActive ? 1 : (hasUpgrade('elc', 13) ? 4 : 2.5)
                player.elc.overheat[k] = Math.max(0, player.elc.overheat[k] - ohCool * diff)
                player.elc.heat[k] = 0
            } else if (isActive) {
                player.elc.heat[k] += layers.elc.genHeatRate(k) * diff
            if (hasUpgrade('chg', 11)) {
                if (player.elc.heat[k] >= 99) {
                    player.elc.heat[k] = 99
                    player.elc.maxHeatTime[k] = hasUpgrade('elc', 32) ? 0 : ((player.elc.maxHeatTime[k] || 0) + diff)
                }
            }
            else if (player.elc.heat[k] >= 100) {
                    player.elc.heat[k] = 100
                    player.elc.overheat[k] = 180
                }
            } else {
                player.elc.heat[k] = Math.max(0, player.elc.heat[k] - coolRate * diff)
                player.elc.maxHeatTime[k] = Math.max(0, (player.elc.maxHeatTime[k] || 0) - coolRate * 0.5 * diff)
            }
        }

        if (tmp.elc.elcGen.gt(0)) {
            player.elc.points = player.elc.points.add(tmp.elc.elcGen.times(diff))
        }
        if (hasUpgrade('elc', 22)) {
            let tetExp = player.hyp.upg14Tet.max(1)
            let baseTerri = player.terri.points.max(2)
            let powerPerTick = tetExp.pow(diff)
            player.terri.points = baseTerri.pow(powerPerTick).min("(e^1.79e308)1")
            player.per.points = player.terri.points.max(1).log10()
            player.sup.points = player.per.points.add(10).slog(10)
        }
    },

    tabFormat: [
        "main-display",
        ["display-text", function() {
            return "You are generating <h2 style='color: #ffe600; text-shadow: 0px 0px 8px #ffe600;'>+" + format(tmp.elc.elcGen) + "</h2> electricity/sec"
        }],
        ["display-text", function() {
            if (hasUpgrade('elc', 33)) {
                return "<span style='color: #aaaaaa; font-size: 12px;'><b>All</b> generators can be enabled at the same time.</span>"
            }
            let maxSlots = hasUpgrade('chg', 12) ? 3 : (hasUpgrade('elc', 14) ? 2 : 1)
            return "<span style='color: #aaaaaa; font-size: 12px;'>Up to <b>" + maxSlots + "</b> generator" + (maxSlots > 1 ? "s" : "") + " can be enabled at a time.</span>"
        }],
        "blank",
        ["display-text", "<span style='color: #cccccc; font-size: 13px; font-weight: bold; letter-spacing: 1px;'>Universe 1, 2, 3</span>"],
        ["row", [
            ["clickable", 11],
            ["clickable", 12],
            ["clickable", 13],
            ["clickable", 14],
        ]],
        "blank",
        ["display-text", "<span style='color: #cccccc; font-size: 13px; font-weight: bold; letter-spacing: 1px;'>RGB</span>"],
        ["row", [
            ["clickable", 21],
            ["clickable", 22],
            ["clickable", 23],
        ]],
        "blank",
        ["display-text", function() {
            if (!hasUpgrade('elc', 23)) return ""
            return "<span style='color: #ffe600; font-size: 13px; font-weight: bold; letter-spacing: 1px;'>Electricity</span>"
        }],
        ["row", [
            ["clickable", 31],
            ["clickable", 32],
        ]],
        "blank",
        ["display-text", function() {
            if (!hasUpgrade('elc', 34)) return ""
            return "<span class='rainbow-text' style='font-size: 13px; font-weight: bold; letter-spacing: 1px;'>Everything</span>"
        }],
        ["row", [
            ["clickable", 41],
        ]],
        "blank",
        "upgrades",
    ],

    clickables: {
        11: makeElcClickable("abs", "Absurd Generators", "abs", "#5500ff", "#110033", "#2b0080", "#9980cc", "#ffffff", "180px"),
        12: makeElcClickable("ult", "Ultra Generators", "ult", "#aa00ff", "#220033", "#550080", "#b380cc", "#ffffff", "200px"),
        13: makeElcClickable("hyp", "Hyper Generators", "hyp", "#ff00ff", "#330033", "#800080", "#cc80cc", "#ffffff", "200px"),
        14: makeElcClickable("spr", "Super Generators", "spr", "#ff69c3", "#331527", "#803562", "#cc99b8", "#000000", "200px"),
        21: makeElcClickable("terri", "Terrible Generators", "terri", "#ff0000", "#330000", "#800000", "#cc8080", "#ffffff", "180px"),
        22: makeElcClickable("per", "Perfect Generators", "per", "#00ff00", "#003300", "#008000", "#80cc80", "#000000", "180px"),
        23: makeElcClickable("sup", "Supreme Generators", "sup", "#0000ff", "#000033", "#000080", "#8080cc", "#ffffff", "180px"),
        31: makeElcClickable("elc", "Electricity Generators", "elc", "#ffe600", "#2b2600", "#807300", "#ccbf66", "#000000", "220px", () => hasUpgrade('elc', 23)),
        32: makeElcClickable("chg", "Charged Electricity Generators", "chg", "#2979ff", "#001a4d", "#0044cc", "#80b3ff", "#ffffff", "220px", () => hasUpgrade('chg', 13)),
        41: makeElcClickable("all", "Everything Generator", "Everything", "#ffffff", "#220033", "#cc99ff", "#ffffff", "#000000", "280px", () => hasUpgrade('elc', 34)),
    },

    upgrades: {
        11: {
            title: "Convenience!",
            description: "Electricity boosts itself.",
            cost: new Decimal(1e4),
            effect() {
                return player.elc.points.add(1).pow(0.2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        12: {
            title: "Hah! Overheating is worth it now!",
            description: "The Heat multiplier can go up further.",
            cost: new Decimal(1e5),
            unlocked() { return hasUpgrade('elc', 11) },
        },
        13: {
            title: "They're not data centers, aren't they?",
            description: "Generators heat up 30% slower and cool down 60% faster.",
            cost: new Decimal(1e6),
            unlocked() { return hasUpgrade('elc', 12) },
        },
        14: {
            title: "More efficency!",
            description: "Unlock the second generator slot.",
            cost: new Decimal(2e6),
            unlocked() { return hasUpgrade('elc', 13) },
        },
        21: {
            title: "More electricity!",
            description: "Divide the requirement of the next Super Generator by 10 for each electricity upgrade you have.",
            cost: new Decimal(3e6),
            effect() {
                let eff = Decimal.pow(10, player.elc.upgrades.length)
                if (hasUpgrade('elc', 31)) eff = eff.pow(2)
                return eff
            },
            effectDisplay() { return "/" + format(upgradeEffect(this.layer, this.id)) },
            unlocked() { return hasUpgrade('elc', 14) },
        },
        22: {
            title: "Red, green, blue, tetrate, wait-",
            description: "Tetration is stronger! Terrible generators get exponentiated per second by your tetration (^tetr/s). Perfect Generators are set to log10(terrible gens), and Supreme Generators are set to slog(perfect gens).",
            cost: new Decimal(4e6),
            effect() {
                return player.hyp.upg14Tet
            },
            effectDisplay() { return "^" + format(upgradeEffect(this.layer, this.id)) + "/s" },
            unlocked() { return hasUpgrade('elc', 21) },
        },
        23: {
            title: "What?!",
            description: "Unlock Electricity Generators. (THIS IS NOT A REAL GENERATOR TYPE, IT'S JUST A WAY TO GENERATE MORE ELECTRICITY)",
            cost: new Decimal(5e6),
            unlocked() { return hasUpgrade('elc', 22) },
        },
        24: {
            title: "More electricity!!!",
            description: "Unlock Charged Electricity.",
            cost: new Decimal(1e7),
            unlocked() { return hasUpgrade('elc', 23) },
        },
        31: {
            title: "Square it... square it.....",
            description: "Square the effect of the upgrade above me. (the /10 one)",
            cost: new Decimal(1e9),
            unlocked() { return hasUpgrade('chg', 22) && hasUpgrade('elc', 24) },
        },
        32: {
            title: "Not too hot, not too cold, it's just x24.76",
            description: "Generators no longer lose multiplier at 99% Heat.",
            cost: new Decimal(2.5e9),
            onPurchase() {
                player.elc.maxHeatTime = { abs: 0, ult: 0, hyp: 0, spr: 0, terri: 0, per: 0, sup: 0, elc: 0, chg: 0 }
            },
            unlocked() { return hasUpgrade('elc', 31) },
        },
        33: {
            title: "I'm bored of these limits",
            description: "All the generators can run at the same time.",
            cost: new Decimal(3e29),
            unlocked() { return hasUpgrade('elc', 32) },
        },
        34: {
            title: "Everything, everywhere, all at once",
            description: "Unlock the Everything Generator, which boosts all previous generators.",
            cost: new Decimal(1e30),
            unlocked() { return hasUpgrade('elc', 33) },
        },
    },
})

function makeElcClickable(key, title, layerName, activeBg, offBg, offBorder, offText, activeText, width, unlockedFn) {
    return {
        title: title,
        unlocked() { return unlockedFn ? unlockedFn() : true },
        display() {
            let heat = (player.elc.heat && player.elc.heat[key]) ? player.elc.heat[key] : 0
            let oh = (player.elc.overheat && player.elc.overheat[key]) ? player.elc.overheat[key] : 0
            let active = layers.elc.getActiveSlots().includes(key)
            let out = key === "all" ? layers.elc.everythingBoost() : layers.elc.genEffectiveOutput(key)
            let effectLine = key === "all"
                ? "Boost: " + format(out) + "x"
                : "Output: +" + format(out) + "/s"
            let amtLine = (key !== "all" && player[key])
                ? "<br>Amount: " + format(player[key].points)
                : ""

            if (oh > 0) {
                if (active) {
                    return "<b style='color:#ff4444;'>Enabled - Overheat! (" + Math.ceil(oh) + "s)</b><br>" + effectLine + " (√2)" + amtLine
                } else {
                    let ohMult = hasUpgrade('elc', 13) ? "4x" : "2.5x"
                    return "<b style='color:#44ccff;'>Cooling down (" + Math.ceil(oh) + "s - " + ohMult + ")</b><br>" + effectLine + " (√2)" + amtLine
                }
            }
            let rawMult = hasUpgrade('elc', 12) ? (1 + heat * 0.24) : (1 + heat / 25)
            let decay = (hasUpgrade('chg', 11) && !hasUpgrade('elc', 32) && player.elc.maxHeatTime) ? (1 + (player.elc.maxHeatTime[key] || 0) / 30) : 1
            let mult = (rawMult / decay).toFixed(2)
            let hRate = layers.elc.genHeatRate(key).toFixed(1)
            let status = active ? "<b>Enabled</b>" : "Click to enable"
            return status + "<br>" + effectLine + " (" + mult + "x)<br>Heat: " + heat.toFixed(0) + "% (+" + hRate + "%/s)" + amtLine
        },
        canClick() {
            return true
        },
        onClick() {
            let slots = layers.elc.getActiveSlots()
            let idx = slots.indexOf(key)
            if (key === "chg") {
                if (idx !== -1) slots.splice(idx, 1)
                else slots.push("chg")
                player.elc.activeSlots = [...slots]
                return
            }
            let maxSlots = hasUpgrade('elc', 33) ? Infinity : (hasUpgrade('chg', 12) ? 3 : (hasUpgrade('elc', 14) ? 2 : 1))
            if (idx !== -1) {
                slots.splice(idx, 1)
            } else {
                let normalSlots = slots.filter(s => s !== "chg")
                while (normalSlots.length >= maxSlots) {
                    let removed = normalSlots.shift()
                    let rIdx = slots.indexOf(removed)
                    if (rIdx !== -1) slots.splice(rIdx, 1)
                }
                slots.push(key)
            }
            player.elc.activeSlots = [...slots]
        },
        style() {
            let oh = (player.elc.overheat && player.elc.overheat[key]) ? player.elc.overheat[key] : 0
            let active = Array.isArray(player.elc.activeSlots) ? player.elc.activeSlots.includes(key) : player.elc.activeSlot === key
            if (key === "all") {
                return {
                    "width": width || "280px",
                    "min-height": "125px",
                    "background": active
                        ? "linear-gradient(120deg, #ff004c, #ff8800, #ffe600, #00e676, #00b0ff, #aa00ff, #ff004c)"
                        : "linear-gradient(120deg, #4d0017, #4d2900, #4d4500, #004523, #00354d, #33004d, #4d0017)",
                    "background-size": "300% 300%",
                    "animation": active ? "rainbowShift 4s ease infinite" : "rainbowShift 10s ease infinite",
                    "border": active ? "3px solid #ffffff" : "2px solid #cc99ff",
                    "color": active ? "#000000" : "#ffffff",
                    "box-shadow": active ? "0px 0px 20px rgba(255, 255, 255, 0.75)" : "0px 0px 12px rgba(170, 0, 255, 0.45)",
                }
            }
            if (oh > 0) {
                if (active) {
                    return {
                        "width": width,
                        "min-height": "125px",
                        "background-color": "#3d0c0c",
                        "border": "3px solid #ff4444",
                        "color": "#ffaaaa",
                        "box-shadow": "0px 0px 14px rgba(255, 68, 68, 0.6)",
                    }
                } else {
                    return {
                        "width": width,
                        "min-height": "125px",
                        "background-color": "#091e33",
                        "border": "2px dashed #44ccff",
                        "color": "#99ddff",
                        "box-shadow": "0px 0px 10px rgba(68, 204, 255, 0.35)",
                    }
                }
            }
            return {
                "width": width,
                "min-height": "125px",
                "background-color": active ? activeBg : offBg,
                "border": active ? "3px solid #ffffff" : "2px solid " + offBorder,
                "color": active ? activeText : offText,
                "box-shadow": active ? "0px 0px 16px " + activeBg : "none",
            }
        },
    }
}