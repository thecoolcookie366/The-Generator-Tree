addLayer("chg", {
    name: "charged electricity",
    symbol: "Φ",
    position: 1,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "#2979ff",
    nodeStyle() {
        return {
            "background": "radial-gradient(circle, #001a4d 0%, #00091a 100%)",
            "border": "3px solid #2979ff",
            "color": "#448aff",
            "text-shadow": "0px 0px 10px #2979ff, 0px 0px 20px #0044cc",
            "box-shadow": "0px 0px 15px rgba(41, 121, 255, 0.65), inset 0px 0px 12px rgba(41, 121, 255, 0.35)",
            "font-size": "44px",
        }
    },
    requires: new Decimal(11111111),
    resource: "charged electricity",
    baseResource: "electricity",
    baseAmount() { return player.elc.points },
    type: "normal",
    exponent: 0.5,
    gainMult() {
        let mult = new Decimal(1)
        if (player.ins && tmp.ins.layerShown) mult = mult.times(tmp.ins.insanityBoost)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    branches: ["spr"],
    row: 13,
    layerShown() { return isExperimental() && hasUpgrade('elc', 24) || player.chg.points.gte(1) || hasUpgrade('chg',11) || player.drv.points.gte(1) || hasUpgrade('drv',11) },
    resetsNothing() { return isExperimental() && hasUpgrade('elc', 24) || player.chg.points.gte(1) || hasUpgrade('chg',11) || player.drv.points.gte(1) || hasUpgrade('drv',11) },
    onPrestige(gain) {
        if (new Decimal(gain).gte(1)) {
            let keep32 = hasUpgrade("elc", 32)
            layerDataReset("elc")
            if (keep32) player.elc.upgrades.push(32)
            player.terri.points = new Decimal(0)
            player.per.points = new Decimal(0)
            player.sup.points = new Decimal(0)
        }
    },
    update(diff) {
        if (hasUpgrade('chg', 13) && layers.elc.getActiveSlots().includes("chg")) {
            player.chg.points = player.chg.points.add(layers.elc.genEffectiveOutput("chg").times(diff))
        }
    },
    tabFormat: [
        "main-display",
        "prestige-button",
        "resource-display",
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Heat Prevention",
            description: "Generators never go above 99% Heat, but the gain slowly goes down the more you stay at 99% heat.",
            cost: new Decimal(1),
        },
        12: {
            title: "I'm lazy",
            description: "Okay wow, increase generator cap to 3, and the best 3 generators are turned on.",
            cost: new Decimal(10),
            unlocked() { return hasUpgrade('chg', 11) },
        },
        13: {
            title: "It's Electricity Generators v2",
            description: "Unlock a Charged Electricity Generator.",
            cost: new Decimal(20),
            unlocked() { return hasUpgrade('chg', 12) },
        },
        14: {
            title: "I'M TIRED OF THIS STUFF!",
            description: "Hyper Generator tetration starts increasing instantly after a Super Generator reset, and the gain is x1e3/s.",
            cost: new Decimal(1e5),
            unlocked() { return hasUpgrade('chg', 13) },
        },
        21: {
            title: "MORE DIVISION",
            description: "Divide the requirement of super generators by 1e3 per upgrade bought in here.",
            cost: new Decimal(2e5),
            effect() {
                return Decimal.pow(1e3, player.chg.upgrades.length)
            },
            effectDisplay() { return "/" + format(upgradeEffect(this.layer, this.id)) },
            unlocked() { return hasUpgrade('chg', 14) },
        },
        22: {
            title: "Even more...",
            description: "Unlock Row 3 of Electricity upgrades.",
            cost: new Decimal(3e5),
            unlocked() { return hasUpgrade('chg', 21) },
        },
        23: {
            title: "It's going to turn into a singularity!",
            description: "Guess what, hyper gen ^^ starts at 1e303 and log the requirement of super gens.",
            cost: new Decimal(1e6),
            unlocked() { return hasUpgrade('chg', 22) },
        },
        24: {
            title: "money boost??? gimme gimme",
            description: "Multiply money gain based on the 5th root of this silly currency you just spent.",
            cost: new Decimal(1e14),
            effect() {
                return player.chg.points.add(1).pow(0.2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade('chg', 23) },
        },
        31: {
            title: "simpler times...",
            description: "Unlock Derived Electricity.",
            cost: new Decimal(2.5e14),
            unlocked() { return hasUpgrade('chg', 24) },
        },
    },
})