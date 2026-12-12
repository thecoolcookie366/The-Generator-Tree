addLayer("plv", {
    symbol: "∅",
    position: 1,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "#c388e1",
    nodeStyle: {
        background: "linear-gradient( #c388e1, #3e0e56)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
        color: "rgb(0, 0, 0)",
    },
    resource: "player levels", 
    row: "side",
    tooltip() { 
        return "Player Level " + formatWhole(player[this.layer].points)
    },
    effectDescription() {
        let baseAmount = player.points.add(1).log10().max(0)
        let prestigeMult = player.p.points.sqrt().max(1)
        let timeExponent = new Decimal(player.timePlayed).pow(0.01).max(1)
        let currentStage = 1 + Object.keys(this.achievements).filter(id => hasAchievement(this.layer, id)).length
        let rewardsText = ""
        if (hasAchievement(this.layer, 11)) {
            rewardsText += "Stage 1 completion reward: x25 money.<br>"
        }
        if (hasAchievement(this.layer, 12)) {
            rewardsText += "Stage 2 completion reward: Nothing unfortunately...<br>"
        }
        if (hasAchievement(this.layer, 13)) {
            rewardsText += "Stage 3 completion reward: ^1.011 money.<br>"
        }
        if (hasAchievement(this.layer, 14)) {
            rewardsText += "Stage 4 completion reward: Literally nothing, since ascension is so strong.<br>"
        }
        if (hasAchievement(this.layer, 21)) {
            rewardsText += "Stage 5 completion reward: You deserve a ^1 money boost, in this economy.<br>"
        }
        if (hasAchievement(this.layer, 22)) {
            rewardsText += "Stage 6 completion reward: hey man i kinda ran out of boosts... uhh<br>"
        }
        if (hasAchievement(this.layer, 23)) {
            rewardsText += "Stage 7 completion reward: [soon]<br>"
        }
        if (hasAchievement(this.layer, 24)) {
            rewardsText += "Stage 8 completion reward: [soon]<br>"
        }
        
        return "which is based on:<br>log10(money) (+" + format(baseAmount) + ")<br>sqrt(prestige) (x" + format(prestigeMult) + ")<br>playtime^0.01 (^" + format(timeExponent) + ")<br><br>You are currently at Stage " + currentStage + "/10.<br>" + rewardsText + "<br><br>There are some new themes in the game, and here's how to unlock them:<br>normal, binary - free<br>softcap, softcap2, softcap3, hardcap - reach the corresponding softcaps<br>purelight, puredark - reach softcap 3 or the easier way, ????????<br>terrible, awful, mediocre... - unlock that generator"
    },
    update(diff) {
        let baseAmount = player.points.add(1).log10().max(0)
        let prestigeMult = player.p.points.sqrt().max(1)
        let timeExponent = new Decimal(player.timePlayed).pow(0.01).max(1)
        let baseCombined = baseAmount.mul(prestigeMult)
        let calculatedLevel = baseCombined.pow(timeExponent).floor().max(1)
        player[this.layer].points = calculatedLevel
    },
    achievementPopups: true,
    achievements: {
        11: {
            name: "Stage 1 Complete",
            done() { return player.plv.points.gte(1000) },
            tooltip: "Get Player Level 1,000.",
            style() {
                if (hasAchievement(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff0000',
                        'border-color': '#ff0000'
                    }
                }
            },
        },
        12: {
            name: "Stage 2 Complete",
            done() { return player.plv.points.gte(1e6) },
            tooltip: "Get Player Level 1,000,000.",
            unlocked() { return player.plv.points.gte(1e3) || player.a.points.gte(1)},
            style() {
                if (hasAchievement(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffaa00',
                        'border-color': '#ffaa00'
                    }
                }
            },
        },
        13: {
            name: "Stage 3 Complete",
            done() { return player.plv.points.gte(1e11) },
            tooltip: "Get Player Level 1e11.",
            unlocked() { return player.plv.points.gte(1e6) || player.a.points.gte(1)},
            style() {
                if (hasAchievement(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffff00',
                        'border-color': '#ffff00'
                    }
                }
            },
        },
        14: {
            name: "Stage 4 Complete",
            done() { return player.a.points.gte(1) },
            tooltip: "Ascend once.",
            unlocked() { return player.plv.points.gte(1e11) || player.a.points.gte(1)},
            style() {
                if (hasAchievement(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00ff00',
                        'border-color': '#00ff00'
                    }
                }
            },
        },
        21: {
            name: "Stage 5 Complete",
            done() { return player.points.gte(1000) && player.a.points.gte(4) },
            tooltip: "Get 1,000 money in Ascension 4+.",
            unlocked() { return player.a.points.gte(1)},
            style() {
                if (hasAchievement(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00ffff',
                        'border-color': '#00ffff'
                    }
                }
            },
        },
        22: {
            name: "Stage 6 Complete",
            done() { return player.points.gte("(e^1000)2") },
            tooltip: "Reach F1,000 money.",
            unlocked() { return player.a.points.gte(4)},
            style() {
                if (hasAchievement(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #0000ff',
                        'border-color': '#0000ff'
                    }
                }
            },
        },
        23: {
            name: "Stage 7 Complete",
            done() { return false },
            tooltip: "Uh, NO.",
            unlocked() { return player.points.gte("(e^1000)2")},
            style() {
                if (hasAchievement(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #aa00ff',
                        'border-color': '#aa00ff'
                    }
                }
            },
        },
    },
})