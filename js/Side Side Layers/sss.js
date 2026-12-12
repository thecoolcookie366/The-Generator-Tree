addLayer("sss", {
    name: "gwa",
    symbol: "!",
    position: 5,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        cooldown: 0,
        keypadInput: "",
        keypadSolved: false
    }},
    color: "#00d2ff",
    nodeStyle: {
        background: "linear-gradient(#00d2ff, #002b49)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(255,255,255,0.3)",
        color: "#fff"
    },
    update(diff) {
        if (player.sss.cooldown > 0) {
            player.sss.cooldown = Math.max(0, player.sss.cooldown - diff)
        }
        if (hasUpgrade("sss", 12) && player.sss.cooldown <= 0) {
            let gain = new Decimal(1)
            if (hasUpgrade("sss", 13)) {
                gain = gain.mul(upgradeEffect("sss", 13))
            }
            if (hasUpgrade("sss", 14)) {
                gain = gain.mul(upgradeEffect("sss", 14))
            }
            
            let currentPoints = player.sss.points
            if (currentPoints.gte(25000) && !hasUpgrade('sss', 14)) {
                gain = gain.pow(0.01)
            }
            
            if (player.sss.keypadSolved) {
                player.sss.points = player.sss.points.add(gain)
            }
            else {
                player.sss.points = player.sss.points.add(gain).min(1048575)
            }
            let praises = Math.max(1, player.sss.points.toNumber())
            player.sss.cooldown = (1 / praises) * 300
        }
    },
    clickables: {
        11: {
            title() { return "praise" },
            display() { 
                if (player.sss.cooldown > 0) {
                    let hours = Math.floor(player.sss.cooldown / 3600)
                    let minutes = Math.floor((player.sss.cooldown % 3600) / 60)
                    let seconds = Math.floor(player.sss.cooldown % 60)
                    if (hours > 0) {
                        return `cooldown: ${hours}h ${minutes}m ${seconds}s`
                    }
                    return `cooldown: ${minutes}m ${seconds}s`
                }
                return "praise the gwa."
            },
            canClick() { 
                return player.sss.cooldown <= 0 && player.sss.points.lt(1048575)
            },
            onClick() {
                let gain = new Decimal(1)
                if (hasUpgrade("sss", 13)) {
                    gain = gain.mul(upgradeEffect("sss", 13))
                }
                if (hasUpgrade("sss", 14)) {
                    gain = gain.mul(upgradeEffect("sss", 14))
                }
                
                let currentPoints = player.sss.points
                if (currentPoints.gte(25000) && !hasUpgrade('sss', 14)) {
                    gain = gain.pow(0.01)
                }
                
                if (player.sss.keypadSolved) {
                    player.sss.points = player.sss.points.add(gain)
                }
                else {
                    player.sss.points = player.sss.points.add(gain).min(1048575)
                }
                if (hasUpgrade("sss", 12)) {
                    let praises = Math.max(1, player.sss.points.toNumber())
                    player.sss.cooldown = (1 / praises) * 300
                }
                else if (hasUpgrade("sss", 11)) {
                    player.sss.cooldown = 300
                }
                else {
                    player.sss.cooldown = 18000
                }
            },
            style() {
                return {
                    "background-color": (player.sss.cooldown > 0 || player.sss.points.gte(1048575)) ? "#555" : "#00d2ff",
                    "color": "white",
                    "border-radius": "8px",
                    "height": "80px",
                    "width": "120px"
                }
            }
        },
        21: { title: "1", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "1" }, style: { width: "50px", height: "50px", margin: "2px" } },
        22: { title: "2", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "2" }, style: { width: "50px", height: "50px", margin: "2px" } },
        23: { title: "3", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "3" }, style: { width: "50px", height: "50px", margin: "2px" } },
        31: { title: "4", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "4" }, style: { width: "50px", height: "50px", margin: "2px" } },
        32: { title: "5", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "5" }, style: { width: "50px", height: "50px", margin: "2px" } },
        33: { title: "6", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "6" }, style: { width: "50px", height: "50px", margin: "2px" } },
        41: { title: "7", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "7" }, style: { width: "50px", height: "50px", margin: "2px" } },
        42: { title: "8", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "8" }, style: { width: "50px", height: "50px", margin: "2px" } },
        43: { title: "9", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "9" }, style: { width: "50px", height: "50px", margin: "2px" } },
        51: { 
            title: "Room", 
            unlocked() { return player.sss.points.gte(1048575) },
            canClick() { return true }, 
            onClick() { 
                player.sss.keypadInput = ""
                if (player.sss.keypadSolved) {
                    player.sss.keypadSolved = false
                }
            }, 
            style: { width: "50px", height: "50px", margin: "2px", "background-color": "#a00" }
        },
        52: { title: "0", unlocked() { return player.sss.points.gte(1048575) }, canClick() { return !player.sss.keypadSolved }, onClick() { player.sss.keypadInput += "0" }, style: { width: "50px", height: "50px", margin: "2px" } },
        53: { 
            title: "42", 
            unlocked() { return player.sss.points.gte(1048575) },
            canClick() { return !player.sss.keypadSolved }, 
            onClick() { 
                if (player.sss.keypadInput === "6198") {
                    player.sss.keypadSolved = true
                }
                else if (player.sss.keypadInput === "310279475841094719926") {
                    player.sott.achievements.push(111)
                }
                else {
                    player.sss.keypadInput = ""
                }
            }, 
            style: { width: "50px", height: "50px", margin: "2px", "background-color": "#0a0" } 
        }
    },
    upgrades: {
        11: {
            title: "gwarking",
            description: "you now praise every 5 minutes.",
            cost: new Decimal(2),
            canAfford() {
                return player.sss.points.gte(2)
            },
            pay() {
            }
        },
        12: {
            title: "gwarking+",
            description: "you now auto-praise. the autopraise cooldown is (1/praises)*5 minutes.",
            cost: new Decimal(5),
            canAfford() {
                return player.sss.points.gte(5)
            },
            pay() {
            }
        },
        13: {
            title: "gwarking++",
            description: "gwa praises are multiplied by the cube root of your gwa praisings.",
            cost: new Decimal(420),
            canAfford() {
                return player.sss.points.gte(420)
            },
            pay() {
            },
            unlocked() {
                return player.sss.points.gte(400)
            },
            effect() {
                return player.sss.points.max(1).pow(1/3)
            },
            effectDisplay() {
                return format(upgradeEffect("sss", 13)) + "x"
            }
        },
        14: {
            title: "you have praised the gwa.",
            description: "gwa praises are multiplied by the square root of your gwa praisings.",
            cost: new Decimal(26000),
            canAfford() {
                return player.sss.points.gte(26000)
            },
            pay() {
            },
            unlocked() {
                return player.sss.points.gte(25500)
            },
            effect() {
                return player.sss.points.max(1).pow(1/2)
            },
            effectDisplay() {
                return format(upgradeEffect("sss", 14)) + "x"
            }
        }
    },
    tabFormat: [
        "main-display",
        "blank",
        ["clickables", [1]],
        "blank",
        ["clickables", [2,3,4,5]],
        "blank",
        "upgrades",
        "blank",
        "achievements"
    ],
    resource: "gwa praisings", 
    row: "side",
    tooltip() { 
        return "gwa"
    },
    achievements: {
        11: { name: "gwa", done() { return player.sss.points.gte(1048576) }, goalTooltip() { return "Hint: Praise the being that says 'gwa' 1,048,576 times." }, doneTooltip() { return "???" } }
    },
    layerShown(){return player.sss.points.gte(1) && player.sss.points.lte(1.796e308)}
})