function makeInfBuyable(id, title, desc, bg1, bg2, border, darkBg, darkTxt, textCol = "#111") {
    return {
        title: title,
        display() {
            let c = layers.inf.getBuyableCost(id, getBuyableAmount("inf", id))
            return desc + "<br><br>Amount: <b>" + formatWhole(getBuyableAmount("inf", id)) + "</b><br>Cost: " + layers.inf.formatCostObj(c)
        },
        canAfford() {
            let c = layers.inf.getBuyableCost(id, getBuyableAmount("inf", id))
            return layers.inf.hasHyper(c.a, c.h, c.t)
        },
        buy() { setBuyableAmount("inf", id, getBuyableAmount("inf", id).add(1)) },
        style() {
            let c = layers.inf.getBuyableCost(id, getBuyableAmount("inf", id))
            let ok = layers.inf.hasHyper(c.a, c.h, c.t)
            return {
                "width": id == 31 ? "260px" : "180px",
                "min-height": "115px",
                "background": ok ? "linear-gradient(135deg, " + bg1 + ", " + bg2 + ")" : darkBg,
                "border": "2px solid " + border,
                "color": ok ? textCol : darkTxt,
            }
        },
    }
}

addLayer("inf", {
    name: "numbergoupfunni",
    symbol: "⟁",
    position: 7,
    row: "side",
    color: "#ffd700",
    tooltip() { return "Number: " + layers.inf.formatHyper() },
    startData() { return { unlocked: true, points: new Decimal(0), arrows: new Decimal(1), height: new Decimal(1), top: new Decimal(10) } },
    nodeStyle() {
        return {
            "background": "linear-gradient(135deg, #cd7f32 0%, #e0e0e0 50%, #ffd700 100%)",
            "border": "3px solid #fff3b0",
            "color": "#1a1100",
            "box-shadow": "0px 0px 16px rgba(255, 215, 0, 0.65)",
        }
    },
    layerShown() { return true },
    formatHyper() {
        let a = player.inf.arrows, h = player.inf.height, t = player.inf.top
        if (a.eq(1) && h.eq(1)) return format(t)
        if (a.eq(1)) return "10^" + format(h)
        if (a.eq(2)) return "10^^" + format(h)
        if (a.eq(3)) return "10^^^" + format(h)
        if (a.eq(4)) return "10^^^^" + format(h)
        return "10{" + format(a, 2) + "}10"
    },
    hasHyper(reqA, reqH, reqT = 1) {
        let a = player.inf.arrows, h = player.inf.height, t = player.inf.top
        if (!a.eq(reqA)) return a.gt(reqA)
        if (!h.eq(reqH)) return h.gt(reqH)
        return t.gte(reqT)
    },
    getBuyableCost(id, amt) {
        amt = new Decimal(amt)
        let mod4 = amt.sub(amt.div(4).floor().times(4))
        let mod2 = amt.sub(amt.div(2).floor().times(2))
        if (id == 11) return { a: new Decimal(1), h: amt.div(4).floor().add(1), t: Decimal.pow(10, mod4.times(70).add(1)) }
        if (id == 12) return { a: new Decimal(1), h: amt.div(2).floor().add(1), t: Decimal.pow(10, mod2.times(140).add(3)) }
        if (id == 13) return { a: new Decimal(1), h: amt.times(2).add(2), t: new Decimal(10) }
        if (id == 21) return { a: new Decimal(2), h: amt.times(3).add(3), t: new Decimal(10) }
        if (id == 22) return { a: new Decimal(3), h: amt.times(3).add(3), t: new Decimal(10) }
        if (id == 23) return { a: new Decimal(4), h: amt.times(3).add(3), t: new Decimal(10) }
        return { a: amt.add(5), h: new Decimal(10), t: new Decimal(10) }
    },
    formatCostObj(c) {
        if (!c || !c.a) return "10"
        if (c.a.eq(1) && c.h.eq(1)) return format(c.t)
        if (c.a.eq(1)) return "10^" + format(c.h)
        if (c.a.eq(2)) return "10^^" + format(c.h)
        if (c.a.eq(3)) return "10^^^" + format(c.h)
        if (c.a.eq(4)) return "10^^^^" + format(c.h)
        return "10{" + formatWhole(c.a) + "}10"
    },
    update(diff) {
        let b11 = getBuyableAmount('inf', 11), b12 = getBuyableAmount('inf', 12), b13 = getBuyableAmount('inf', 13)
        let b21 = getBuyableAmount('inf', 21), b22 = getBuyableAmount('inf', 22), b23 = getBuyableAmount('inf', 23), b31 = getBuyableAmount('inf', 31)
        if (b11.lte(0)) return
        if (player.inf.arrows.eq(1) && player.inf.height.eq(1)) {
            player.inf.top = player.inf.top.add(b11.times(Decimal.pow(5, b12)).times(diff))
            if (b13.gt(0)) player.inf.top = player.inf.top.pow(Decimal.pow(1.25, b13.times(diff)))
            if (player.inf.top.gte("1e300")) { player.inf.height = player.inf.top.log10(); player.inf.top = new Decimal(10) }
        } else if (player.inf.arrows.eq(1)) {
            player.inf.height = player.inf.height.add(b11.add(b12.times(5)).times(Decimal.pow(2, b13)).times(diff))
            if (b13.gt(0)) player.inf.height = player.inf.height.times(Decimal.pow(1.5, b13.times(diff)))
            if (player.inf.height.gte("1e300")) { player.inf.arrows = new Decimal(2); player.inf.height = new Decimal(301) }
        } else if (player.inf.arrows.gte(5)) {
            let maxA = b31.add(5)
            let rate = new Decimal(0.25).times(Decimal.pow(1.5, b31))
            player.inf.arrows = player.inf.arrows.add(rate.times(diff)).min(maxA)
        } else {
            let opRate = new Decimal(1).add(b13.times(0.5))
            if (player.inf.arrows.eq(2) && b21.gt(0)) opRate = opRate.times(Decimal.pow(2.5, b21))
            if (player.inf.arrows.eq(3) && b22.gt(0)) opRate = opRate.times(Decimal.pow(3, b22))
            if (player.inf.arrows.eq(4) && b23.gt(0)) opRate = opRate.times(Decimal.pow(4, b23))
            player.inf.height = player.inf.height.times(Decimal.pow(opRate.max(1.2), diff))
            let maxA = b23.gt(0) ? new Decimal(5) : (b22.gt(0) ? new Decimal(4) : (b21.gt(0) ? new Decimal(3) : new Decimal(2)))
            if (player.inf.height.gte("1e300") && player.inf.arrows.lt(maxA)) { player.inf.arrows = player.inf.arrows.add(1); player.inf.height = new Decimal(10) }
        }
    },
    buyables: {
        11: makeInfBuyable(11, "Generators", "Generate numbers.", "#8c5219", "#cd7f32", "#cd7f32", "#26180a", "#997a5c", "#fff"),
        12: makeInfBuyable(12, "Multipliers", "5x Generator speed.", "#9c6224", "#d99b52", "#d99b52", "#26180a", "#997a5c", "#fff"),
        13: makeInfBuyable(13, "Exponentiators", "Go fast.", "#ad7230", "#e3ad6b", "#e3ad6b", "#26180a", "#997a5c", "#fff"),
        21: makeInfBuyable(21, "Tetrators", "Go faster.", "#7a7a7a", "#c0c0c0", "#c0c0c0", "#1f1f1f", "#888"),
        22: makeInfBuyable(22, "Pentators", "Go fast more.", "#8e8e8e", "#d8d8d8", "#d8d8d8", "#1f1f1f", "#888"),
        23: makeInfBuyable(23, "Hexators", "Go faster more.", "#a6a6a6", "#f0f0f0", "#f0f0f0", "#1f1f1f", "#888"),
        31: makeInfBuyable(31, "Bracketers", "More number!!!!", "#b8860b", "#ffd700", "#ffd700", "#261f05", "#998533"),
    },
    tabFormat: [
        ["display-text", () => "Your Number is <h2 style='color: #ffd700; text-shadow: 0px 0px 8px #ffd700;'>" + layers.inf.formatHyper() + "</h2>"],
        ["display-text", () => "Infinity Level: <b>" + formatWhole(player.inf.arrows) + " arrow" + (player.inf.arrows.eq(1) ? "" : "s") + "</b> - Buyables don't spend your number."],
        "blank",
        ["row", [["buyable", 11], ["buyable", 12], ["buyable", 13]]],
        "blank",
        ["row", [["buyable", 21], ["buyable", 22], ["buyable", 23]]],
        "blank",
        ["row", [["buyable", 31]]],
    ],
})