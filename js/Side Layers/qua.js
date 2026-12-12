addLayer("qua", {
    name: "last", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "4th", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order 
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#f5ac22",
    nodeStyle: {
        background: "radial-gradient( #f5ac22, #000000)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
        color: "rgb(0, 0, 0)",
    },
    tooltip() { 
        return formatWhole(player[this.layer].points) + "/∞ Quaternary"
    },
    requires() {
        return new Decimal("1e2e502")
    },
    resource: "quaternary", // Name of prestige currency
    baseResource: "prestiges", // Name of resource prestige is based on
    baseAmount() {return player.p.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 10000,
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    effectDescription() {
        if (player.qua.points.gte(2)) {
            return "sorry man there isn't a puzzle... but there's an upgrade, at least."
        }
        let spoilerHTML = `
            <br><br>
            <details style="background: #1c1c1c; border: 2px solid #66ff47; padding: 8px 12px; border-radius: 6px; cursor: pointer; max-width: 280px; margin: 8px auto; text-align: center; display: inline-block;">
                <summary style="font-weight: bold; color: #dfdfdf; outline: none; user-select: none; font-size: 0.95em;">stuck? click here to reveal answer</summary>
                <div style="margin-top: 6px; color: #ff6b6b; font-size: 1.15em; font-weight: bold; letter-spacing: 2px;">get 1 perfect generator, then get 2 quaternary.</div>
            </details>
        `
        return "what is happening." + spoilerHTML
    },
    upgrades: {
        11: {
            title: "The end of a long adventure",
            description: "You'll never notice the ^^1.000000000000001 money.",
            cost: new Decimal("1e1e2e504"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { return player.qua.points.gte(2) }
        },
    },
    resetsNothing() {return hasMilestone('a',4)},
    canBuyMax() {return hasMilestone('a',4)},
    branches:['flw'],
    row: 8, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('a',4) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})