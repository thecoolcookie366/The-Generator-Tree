addLayer("drv", {
    name: "derived electricity",
    symbol: "Δ",
    position: 1,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "#ff2a2a",
    nodeStyle() {
        return {
            "background": "radial-gradient(circle, #2b0505 45%, #5c0a0a 100%)",
            "border-color": "#ff2a2a",
            "color": "#ff2a2a",
            "box-shadow": "0px 0px 18px #ff2a2a, inset 0px 0px 12px #ff2a2a",
            "text-shadow": "0px 0px 8px #ff2a2a",
        }
    },
    requires: new Decimal(2.5e14),
    resource: "derived electricity",
    baseResource: "charged electricity",
    baseAmount() { return player.chg.points },
    type: "normal",
    exponent: 0.4,
    branches: ["ins"],
    gainMult() {
        let mult = new Decimal(1)
        if (player.ins && player.ins.unlocked) mult = mult.times(tmp.ins.insanityBoost)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 14,
    layerShown() { return isExperimental() && (hasUpgrade('chg', 31) || player.drv.points.gte(1) || hasUpgrade('drv', 11)) },
    tabFormat: [
        "main-display",
        "prestige-button",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "One more generator, please.",
            description: "Unlock Insane Generators.",
            cost: new Decimal(1),
            unlocked() { return player.drv.unlocked },
        },
    },
    resetsNothing() { return true },
    onPrestige(gain) {
        if (new Decimal(gain).gte(1)) {
            player.drv.points = new Decimal(0)
            layerDataReset("elc")
            layerDataReset("chg")
        }
    },
})
