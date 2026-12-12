addLayer("pri", {
    name: "primary", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "1st", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        clickOrder: [],
    }},
    color: "#455666",
    nodeStyle: {
        background: "radial-gradient( #455666, #000000)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
        color: "rgb(0, 0, 0)",
    },
    tooltip() { 
        return formatWhole(player[this.layer].points) + "/5 Primary" 
    },
    requires() {
        if (player[this.layer].points.gte(5)) return new Decimal(Infinity)
        return new Decimal(240)
    }, 
    resource: "primary", // Name of prestige currency
    baseResource: "prestiges", // Name of resource prestige is based on
    baseAmount() {return player.p.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 1, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    effect() {
        let order = player[this.layer].clickOrder
        let isCorrect = order.length === 4 && order[0] === 2 && order[1] === 7 && order[2] === 6 && order[3] === 3
        if (!isCorrect) return new Decimal(1)
        return player.p.points.add(1).pow(1250)
    },
    effectDescription() {
        let order = player[this.layer].clickOrder
        let isCorrect = order.length === 4 && order[0] === 2 && order[1] === 7 && order[2] === 6 && order[3] === 3
        if (isCorrect) {
            return "and with the help of your prestiges it is boosting your money by x" + format(tmp[this.layer].effect)
        }
        let spoilerHTML = `
            <br><br>
            <details style="background: #1c1c1c; border: 2px solid #66ff47; padding: 8px 12px; border-radius: 6px; cursor: pointer; max-width: 280px; margin: 8px auto; text-align: center; display: inline-block;">
                <summary style="font-weight: bold; color: #dfdfdf; outline: none; user-select: none; font-size: 0.95em;">stuck? click here to reveal answer</summary>
                <div style="margin-top: 6px; color: #ff6b6b; font-size: 1.15em; font-weight: bold; letter-spacing: 2px;">2763</div>
            </details>
        `
        if (order.length >= 4) {
            return "and unfortunately, that code was wrong. Hint: a battle for an island. (code: " + order.join("") + ")" + spoilerHTML
        }
        return "and a code is required to progress further. (code: " + (order.join("") || "...i'm still waiting") + ")" + spoilerHTML
    },
    upgrades: {
        11: {
            title: "2",
            description: "type '2', however this is one-use.",
            cost: new Decimal(1),
            canAfford() { return player[this.layer].points.gte(1) && !player[this.layer].clickOrder.includes(2) },
            pay() { player[this.layer].points = player[this.layer].points.sub(1) },
            onPurchase() { player[this.layer].clickOrder.push(2) },
            unlocked() {
                let order = player[this.layer].clickOrder
                let isCorrect = order.length === 4 && order[0] === 2 && order[1] === 7 && order[2] === 6 && order[3] === 3
                return !isCorrect
            }
        },
        12: {
            title: "3",
            description: "type '3', however this is one-use.",
            cost: new Decimal(1),
            canAfford() { return player[this.layer].points.gte(1) && !player[this.layer].clickOrder.includes(3) },
            pay() { player[this.layer].points = player[this.layer].points.sub(1) },
            onPurchase() { player[this.layer].clickOrder.push(3) },
            unlocked() {
                let order = player[this.layer].clickOrder
                let isCorrect = order.length === 4 && order[0] === 2 && order[1] === 7 && order[2] === 6 && order[3] === 3
                return !isCorrect
            }
        },
        13: {
            title: "6",
            description: "type '6', however this is one-use.",
            cost: new Decimal(1),
            canAfford() { return player[this.layer].points.gte(1) && !player[this.layer].clickOrder.includes(6) },
            pay() { player[this.layer].points = player[this.layer].points.sub(1) },
            onPurchase() { player[this.layer].clickOrder.push(6) },
            unlocked() {
                let order = player[this.layer].clickOrder
                let isCorrect = order.length === 4 && order[0] === 2 && order[1] === 7 && order[2] === 6 && order[3] === 3
                return !isCorrect
            }
        },
        14: {
            title: "7",
            description: "type '7', however this is one-use.",
            cost: new Decimal(1),
            canAfford() { return player[this.layer].points.gte(1) && !player[this.layer].clickOrder.includes(7) },
            pay() { player[this.layer].points = player[this.layer].points.sub(1) },
            onPurchase() { player[this.layer].clickOrder.push(7) },
            unlocked() {
                let order = player[this.layer].clickOrder
                let isCorrect = order.length === 4 && order[0] === 2 && order[1] === 7 && order[2] === 6 && order[3] === 3
                return !isCorrect
            }
        }
    },
   clickables: {
        11: {
            title: "Refund",
            display() { return "Press this and get your numbers back. (you won't get your Primary back!)" },
            canClick() { return player[this.layer].clickOrder.length > 0 },
            onClick() {
                player[this.layer].clickOrder = []
                let puzzleUpgrades = [11, 12, 13, 14]
                player[this.layer].upgrades = player[this.layer].upgrades.filter(id => !puzzleUpgrades.includes(Number(id)))
            },
            style: { "background-color": "#552222", "color": "#ffffff", "border-radius": "10px" },
            unlocked() {
                let order = player[this.layer].clickOrder
                let isCorrect = order.length === 4 && order[0] === 2 && order[1] === 7 && order[2] === 6 && order[3] === 3
                return !isCorrect
            }
        }
    },
    resetsNothing() {return hasMilestone('p',30)},
    autoPrestige() {return hasMilestone('p',31)},
    canBuyMax() {return hasMilestone('p',30)},
    branches:['dec'],
    row: 4, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',30) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})