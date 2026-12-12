addLayer("ter", {
    name: "third", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "3rd", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order 
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#ec5f30",
    nodeStyle: {
        background: "radial-gradient( #ec5f30, #000000)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
        color: "rgb(0, 0, 0)",
    },
    tooltip() { 
        return formatWhole(player[this.layer].points) + "/∞ Tertiary"
    },
    requires() {
        return new Decimal("1e105000")
    },
    resource: "tertiary", // Name of prestige currency
    baseResource: "prestiges", // Name of resource prestige is based on
    baseAmount() {return player.p.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent() {
        if (player[this.layer].points.gte("6.66e666")) {
            return 6.66e-66
        }
        if (player[this.layer].points.toNumber() >= 3.4e38) {
            return 0.01
        }
        if (player[this.layer].points.toNumber() >= 4000) {
            return 0.1
        }
        if (player[this.layer].points.toNumber() >= 3) {
            return 1
        }
        return 10
    },
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    effectDescription() {
        if (hasUpgrade('ter', 11) && hasUpgrade('ter', 12) && hasUpgrade('ter', 13) && hasUpgrade('ter', 14)) {
            return "that was not the puzzle??"
        }
        if (hasUpgrade('exc', 13)) {
            return "maybe this is the puzzle?"
        }
        if (player.ter.points.gte("6.66e666")) {
            return "you're limitless now. Go for the 3rd ascension! But i still don't see the puzzle???"
        }
        if (player.ter.points.gte(3.4e38)) {
            return "and welcome back to inflation! But... where's the puzzle? Get 6.66e666 tertiary."
        }
        if (player.ter.points.gte(4e3)) {
            return "but i still don't see a puzzle! Try getting 3.4e38 tertiary..."
        }
        if (player.ter.points.gte(3)) {
            return "but where is the puzzle? Try getting 4,000 tertiary..."
        }
        let spoilerHTML = `
            <br><br>
            <details style="background: #1c1c1c; border: 2px solid #66ff47; padding: 8px 12px; border-radius: 6px; cursor: pointer; max-width: 280px; margin: 8px auto; text-align: center; display: inline-block;">
                <summary style="font-weight: bold; color: #dfdfdf; outline: none; user-select: none; font-size: 0.95em;">stuck? click here to reveal answer</summary>
                <div style="margin-top: 6px; color: #ff6b6b; font-size: 1.15em; font-weight: bold; letter-spacing: 2px;">i actually don't remember the code for this... you know what, just get 3 tertiary, you'll figure it out.</div>
            </details>
        `
        return "what do you think?" + spoilerHTML
    },
    upgrades: {
        11: {
            title: "Third",
            description: "First",
            cost: new Decimal("1e1.22e66"),
            unlocked() { return hasUpgrade('exc', 13) }
        },
        12: {
            title: "First",
            description: "Fourth",
            cost: new Decimal("1e1.2e66"),
            unlocked() { return hasUpgrade('exc', 13) }
        },
        13: {
            title: "Second",
            description: "Third",
            cost: new Decimal("1e1.21e66"),
            unlocked() { return hasUpgrade('exc', 13) }
        },
        14: {
            title: "Fourth",
            description: "Second",
            cost: new Decimal("1e1.23e66"),
            unlocked() { return hasUpgrade('exc', 13) }
        },
        21: {
            title: "What are you doing?!",
            description: "^1e1,000,000 money.",
            cost: new Decimal("1e1.24e66"),
            unlocked() { return hasUpgrade('ter', 11) && hasUpgrade('ter', 12) && hasUpgrade('ter', 13) && hasUpgrade('ter', 14)}
        },
    },
    resetsNothing() {return hasUpgrade('exc',11)},
    autoPrestige() {return player.ter.points.gte("6.66e666")},
    canBuyMax() {return hasUpgrade('exc',11)},
    branches:['exc'],
    row: 7, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasUpgrade('exc',11) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})