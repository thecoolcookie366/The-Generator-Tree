addLayer("ult", {
    name: "ult", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "μ", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#aa00ff",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Ultra Generators"
    },
    requires: new Decimal(10),
    resource: "ultra generators", // Name of prestige currency
    baseResource: "money", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 9,
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('hyp', 12)) mult = mult.times(upgradeEffect('hyp', 12))
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    update(diff) {
        if (hasMilestone('univ', 2) && player.ult.points.eq(0) && player.points.lt(10)) {
            player.points = new Decimal(10)
        }
        if (hasUpgrade('hyp', 12)) {
            player.ult.points = player.ult.points.add(new Decimal(1).times(tmp.ult.gainMult).times(diff))
        }
    },
    resetsNothing() {return hasMilestone('univ',2)},
    autoPrestige() {return hasMilestone('univ',2)},
    effectDescription() {
        return "i love it when the updates take this long<br><br>Upgrade names from now on might be suggested by the community on Discord."
    },
    upgrades: {
        11: {
            title: "I... am upgrade",
            description: "<i>Upgrade name by robloxdking</i><br><br>Where should we start? I got it! Let's start with the world's most generic upgrade: 0.01 money per second.",
            cost: new Decimal("1"),
            canAfford() {
                return player[this.layer].points.gte(this.cost)
            },
            pay() {
            },
        },
        12: {
            title: "Why is this so heavy?!",
            description: "Unlock... mass? What the [censored]?",
            cost: new Decimal("11"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
        },
        13: {
            unlocked() {return hasUpgrade("terri", 74)},
            title: "it's a... upgrade",
            description: "<i>Upgrade name by thisisaperson.<br><br>There are times to Inflate and times to Slow Down.</i> However, ^3 to terrible generator gain >:]",
            cost: new Decimal(4),
            canAfford() {
                return player[this.layer].points.gte(this.cost)
            },
            pay() {
            },
        },
    },
    tabFormat: [
        "main-display",
        "blank",
        "upgrades",
    ],
    branches:['abs'],
    row: 11, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('univ',2)},


})