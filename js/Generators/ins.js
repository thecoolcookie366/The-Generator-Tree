addLayer("ins", {
    name: "ins",
    symbol: "ο",
    position: 0,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        insanity: new Decimal(0),
        resonance: new Decimal(0),
    }},
    color: "#988fff",
    tooltip() { return formatWhole(player[this.layer].points) + " Insane Generators" },
    requires: new Decimal(1e12),
    resource: "insane generators",
    baseResource: "super generators",
    baseAmount() { return player.spr.points },
    type: "static",
    exponent: 1.5,
    gainMult() {
        return new Decimal(1)
    },
    gainExp() {
        return new Decimal(1)
    },
    branches: ['spr'],
    row: 14,
    layerShown() { return isExperimental() && hasUpgrade('drv', 11) || player.ins.points.gte(1) },
    insanityGain() {
        if (player.ins.points.lte(0)) return new Decimal(0)
        return player.ins.points.pow(1.25).times(player.ins.resonance.add(1))
    },
    insanityCap() {
        return Decimal.pow(10, player.ins.resonance.add(2))
    },
    insanityBoost() {
        return player.ins.insanity.add(1).pow(0.5).times(Decimal.pow(2, player.ins.resonance))
    },
    update(diff) {
        if (player.ins.points.gt(0)) {
            let cap = tmp.ins.insanityCap
            player.ins.insanity = player.ins.insanity.add(tmp.ins.insanityGain.times(diff)).min(cap)
        }
    },
    bars: {
        insanityBar: {
            direction: RIGHT,
            width: 340,
            height: 28,
            progress() {
                return player.ins.insanity.div(tmp.ins.insanityCap).clamp(0, 1)
            },
            display() {
                return "Insanity: " + format(player.ins.insanity) + " / " + format(tmp.ins.insanityCap) + " (+" + format(tmp.ins.insanityGain) + "/s)"
            },
            fillStyle: {
                "background": "linear-gradient(90deg, #6254ff, #c299ff)",
            },
            borderStyle: {
                "border": "2px solid #988fff",
            },
        },
    },
    effectDescription() {
        return "oh my god is that 3 gens in 1 universe"
    },
    clickables: {
        11: {
            title: "Go insane",
            display() {
                let ready = player.ins.insanity.gte(tmp.ins.insanityCap)
                return (ready ? "<b>Ready!</b>" : "Reach 100% Insanity") + "<br>Go insane to gain <b>+1 Resonance Tier</b> (Currently: " + formatWhole(player.ins.resonance) + ")<br>Doubles Insanity boost."
            },
            canClick() {
                return player.ins.insanity.gte(tmp.ins.insanityCap)
            },
            onClick() {
                player.ins.insanity = new Decimal(0)
                player.ins.resonance = player.ins.resonance.add(1)
            },
            style() {
                let ready = player.ins.insanity.gte(tmp.ins.insanityCap)
                return {
                    "width": "260px",
                    "min-height": "95px",
                    "background": ready ? "#2a1f66" : "#16122b",
                    "border": ready ? "2px solid #c299ff" : "2px solid #4d4480",
                    "color": ready ? "#ffffff" : "#8880b3",
                    "box-shadow": ready ? "0px 0px 16px rgba(152, 143, 255, 0.65)" : "none",
                }
            },
        },
    },
    tabFormat: [
        "main-display",
        "prestige-button",
        "blank",
        ["bar", "insanityBar"],
        ["display-text", function() {
            return "<br>Your Insanity is multiplying <b>Derived Electricity</b> & <b>Charged Electricity</b> gain by <h2 style='color: #988fff; text-shadow: 0px 0px 8px #988fff;'>" + format(tmp.ins.insanityBoost) + "x</h2>"
        }],
        "blank",
        ["clickable", 11],
        "blank",
        "upgrades",
    ],
    upgrades: {
        11: {
            title: "Yes, i lost my mind",
            description: "Insane Generators boost Super Generator bulk.",
            cost: new Decimal(2),
            effect() {
                return player.ins.points.add(1).pow(0.75)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return player.ins.points.gte(1) },
        },
    },
    resetsNothing() { return hasUpgrade('drv', 11) || player.ins.points.gte(1) },
    autoPrestige() { return hasUpgrade('drv', 11) || player.ins.points.gte(1) },
})