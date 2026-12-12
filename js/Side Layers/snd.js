addLayer("snd", {
    name: "second", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "2nd", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    solution: "THECOOLCOOKIE366", 
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        typedCode: "",
    }},
    update(diff) {
        if (player.a.points.gte(1)) {
            player[this.layer].typedCode = "THECOOLCOOKIE366"
        }
    },
    color: "#35658d",
    nodeStyle: {
        background: "radial-gradient( #35658d, #000000)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
        color: "rgb(0, 0, 0)",
    },
    tooltip() { 
        return formatWhole(player[this.layer].points) + "/1 Secondary"
    },
    requires() {
        if (player[this.layer].points.gte(1)) return new Decimal(Infinity)
        return new Decimal(270)
    },
    resource: "secondary", // Name of prestige currency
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
        let isCorrect = player[this.layer].typedCode === tmp[this.layer].solution
        if (!isCorrect) return new Decimal(1)
    },
    effectDescription() {
        let isCorrect = player[this.layer].typedCode === tmp[this.layer].solution
        if (isCorrect) {
            return "which is giving you boosts via milestones!"
        }
        let spoilerHTML = `
            <br><br>
            <details style="background: #1c1c1c; border: 2px solid #66ff47; padding: 8px 12px; border-radius: 6px; cursor: pointer; max-width: 280px; margin: 8px auto; text-align: center; display: inline-block;">
                <summary style="font-weight: bold; color: #dfdfdf; outline: none; user-select: none; font-size: 0.95em;">stuck? click here to reveal answer</summary>
                <div style="margin-top: 6px; color: #ff6b6b; font-size: 1.15em; font-weight: bold; letter-spacing: 2px;">thecoolcookie366</div>
            </details>
        `
        return "and you're doing something... but what are you doing?<br> (code: " + (player[this.layer].typedCode || "...i'm being patient") + ")<br> Hint: Think outside the box, maybe... who made this?<br><small>Note: code is supposed to be lowercase, but there is only uppercase.</small>" + spoilerHTML
    },
    clickables: {
        11: { title: "1", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "1" } },
        12: { title: "2", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "2" } },
        13: { title: "3", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "3" } },
        14: { title: "4", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "4" } },
        21: { title: "5", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "5" } },
        22: { title: "6", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "6" } },
        23: { title: "7", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "7" } },
        24: { title: "8", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "8" } },
        31: { title: "9", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "9" } },
        32: { title: "0", style: { "background-color": "#ff0000", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "0" } },
        33: { title: "!", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "!" } },
        34: { title: "@", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "@" } },
        41: { title: "#", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "#" } },
        42: { title: "$", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "$" } },
        43: { title: "%", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "%" } },
        44: { title: "^", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "^" } },
        51: { title: "&", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "&" } },
        52: { title: "*", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "*" } },
        53: { title: "(", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "(" } },
        54: { title: ")", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += ")" } },
        61: { title: "-", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "-" } },
        62: { title: "_", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "_" } },
        63: { title: "=", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "=" } },
        64: { title: "+", style: { "background-color": "#00ff00", "color": "#000000" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "+" } },
        71: { title: "A", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "A" } },
        72: { title: "B", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "B" } },
        73: { title: "C", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "C" } },
        74: { title: "D", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "D" } },
        81: { title: "E", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "E" } },
        82: { title: "F", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "F" } },
        83: { title: "G", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "G" } },
        84: { title: "H", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "H" } },
        91: { title: "I", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "I" } },
        92: { title: "J", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "J" } },
        93: { title: "K", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "K" } },
        94: { title: "L", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "L" } },
        101: { title: "M", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "M" } },
        102: { title: "N", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "N" } },
        103: { title: "O", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "O" } },
        104: { title: "P", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "P" } },
        111: { title: "Q", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "Q" } },
        112: { title: "R", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "R" } },
        113: { title: "S", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "S" } },
        114: { title: "T", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "T" } },
        121: { title: "U", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "U" } },
        122: { title: "V", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "V" } },
        123: { title: "W", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "W" } },
        124: { title: "X", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "X" } },
        131: { title: "Y", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "Y" } },
        132: { title: "Z", style: { "background-color": "#0000ff", "color": "#ffffff" }, unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution }, canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution }, onClick() { player[this.layer].typedCode += "Z" } },
        133: {
            title: "SPACE",
            style: { "background-color": "#808080", "color": "#ffffff" },
            unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution },
            canClick() { return player[this.layer].typedCode !== tmp[this.layer].solution },
            onClick() { player[this.layer].typedCode += " " }
        },
        134: { 
            title: "CLR", 
            style: { "background-color": "#552222", "color": "#ffffff" },
            unlocked() { return player[this.layer].typedCode !== tmp[this.layer].solution },
            canClick() { return player[this.layer].typedCode.length > 0 && player[this.layer].typedCode !== tmp[this.layer].solution }, 
            onClick() { player[this.layer].typedCode = "" }
        }
    },
    milestones: {
        0: {
        requirementDescription: "Complete the puzzle",
        effectDescription: "<i>Welcome to the first milestone that gives multiple boosts.<br>1. Get auto prestige. Yay!<br>2. x2.22e22,222 money. What else?<br>3. Some new upgrades in diamonds.</i>",
        done() { return player[this.layer].typedCode === tmp[this.layer].solution },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#ffffff',
                        'color': '#000000',
                        'box-shadow': '0px 0px 15px #000000',
                        'border-color': '#000000'
                    }
                }
            },
        },
    },
    resetsNothing() {return hasMilestone('p',31)},
    autoPrestige() {return hasMilestone('p',32)},
    canBuyMax() {return hasMilestone('p',31)},
    branches:['good'],
    row: 5, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return hasMilestone('p',31) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})