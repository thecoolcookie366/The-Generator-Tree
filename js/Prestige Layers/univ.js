addLayer("univ", {
    name: "universe", 
    symbol: "U", 
    position: 1, 
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#d6d5d5",
    nodeStyle: {
        background: "linear-gradient( #25b425, #000000, #e7fe00)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
        color: "rgb(255, 255, 255)",
    },
    tooltip() { 
        return "Universe " + formatWhole(player[this.layer].points)
    },
    requires() {
        let costs = [
            new Decimal("(e^1e15)2"),
            new Decimal("(e^1e15)2"),
            new Decimal("(e^1e15)2"),
            new Decimal("(e^1e15)2"),
        ]
        let currentPoints = Math.min(player[this.layer].points.floor().toNumber(), costs.length - 1)
        return costs[Math.max(0, currentPoints)]
    },
    resource: "universes",
    baseResource: "money",
    baseAmount() { return player.points },
    type: "static",
    base: new Decimal(1),
    exponent: new Decimal(0),
    canBuyMax: false,
    update(diff) {
        if ((player.univ.points.eq(3)) && (player.points.gt(1e10))) player.points = new Decimal(1e10)
    },
    doReset(resettingLayer) {
        return
    },
    onPrestige(gain) {
        if (player.sup !== undefined) {
            player.sup.points = new Decimal(0)
            player.sup.upgrades = []
        }
        layers.mass.doReset("univ")
        let overlay = document.createElement("div")
        overlay.id = "prestige-overlay"
        
        Object.assign(overlay.style, {
            position: "fixed",
            top: "0",
            left: "0",
            width: "100vw",
            height: "100vh",
            backgroundColor: "#ffffff",
            zIndex: "999999",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: "0",
            transition: "opacity 0.5s ease"
        })

        let text = document.createElement("div")
        
        Object.assign(text.style, {
            color: "#000000",
            fontSize: "32px",
            fontFamily: "monospace",
            textAlign: "center",
            fontWeight: "bold",
            padding: "20px",
            transition: "opacity 0.5s ease"
        })

        overlay.appendChild(text)
        document.body.appendChild(overlay)

        let messages = [
            "Welcome back.",
            "What else is there to find?",
            "All those universes... it's all just a hardcap.",
            "And those generators... gone.",
            "All that money no longer has meaning.",
            "But this isn't the end yet.",
            "It is merely another hardcap, waiting to be broken.",
            "Do you regret what you've done?",
            "Let's see how you handle the finale.",
            "[ ??? THE END IS NEAR ??? ]"
        ]

        setTimeout(() => {
            overlay.style.opacity = "1"
        }, 50)

        let currentPoints = player.univ && player.univ.points ? new Decimal(player.univ.points) : new Decimal(0)
        let parsedGain = new Decimal(gain)
        let totalPoints = currentPoints.add(parsedGain).toNumber()
        
        let targetIndex = Math.min(totalPoints, messages.length) - 1

        function showMessage() {
            if (targetIndex >= 0 && targetIndex < messages.length) {
                text.style.opacity = "0"
                setTimeout(() => {
                    text.innerHTML = messages[targetIndex]
                    text.style.opacity = "1"
                    
                    setTimeout(() => {
                        overlay.style.transition = "opacity 2s ease"
                        overlay.style.opacity = "0"
                        setTimeout(() => {
                            overlay.remove()
                        }, 2000)
                    }, 3000)
                }, 500)
            } else {
                overlay.remove()
            }
        }

        setTimeout(showMessage, 1000)
    },
    gainMult() { 
        let mult = new Decimal(1)
        return mult
    },
    gainExp() { 
        let exp = new Decimal(1)
        return exp
    },
    milestones: {
        0: {
            requirementDescription: "<h3><span>The Original Universe (u0)</span></h3>",
            effectDescription: "<i>You start here. It has gotten quite corrupted, hasn't it?</i><br>Nerf: None.<br>Buff: None.",
            done() { return hasUpgrade('sup', 21)},
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(0)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                    'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                    'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        1: {
            requirementDescription: "<h3><span>The Stable? Universe (u1)</span></h3>",
            effectDescription: "<i>A universe of stability, where inflation doesn't exist. Or does it?</i><br>Nerf: You no longer have Supreme/Perfect generators, and money gain is set to 0.<br>Buff: Unlock 'The Stable? Planet' Challenge.",
            done() { return player.univ.points.gte(1) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(1)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                    'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                    'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        2: {
            requirementDescription: "<h3><span>The Heavy Universe (u2)</span></h3>",
            effectDescription: "<i>This universe is actually stable, with little to no inflation. But heavy??</i><br>Nerf: Money gain set to 0, yet again.<br>Buff: Unlock Ultra Generators, and all previous layers are always visible.",
            done() { return player.univ.points.gte(2) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(2)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                    'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                    'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        3: {
            requirementDescription: "<h3><span>The Electric Universe (u3)</span></h3>",
            effectDescription() {
                return "<i>You can feel the electricity from far away.</i><br>" +
                    "Nerf: Money is CAPPED at 1e10, and mass does nothing.<br>" +
                    "Buff: Unlock the next 2 generators."
            },
            done() { return player.univ.points.gte(3) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(3)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#a0a0a0',
                        'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                        'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        4: {
            requirementDescription: "<h3><span>The Timewall Universe (u4)</span></h3>",
            effectDescription: "<i>The universe that most likely takes the longest.. due to clocks, and walls. Somehow.</i><br>Nerf: soon.<br>Buff: soon.",
            done() { return player.univ.points.gte(4) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(4)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                    'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                    'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        5: {
            requirementDescription: "<h3><span>The Fast Universe (u5)</span></h3>",
            effectDescription: "<i>This univer- WHY IS IT SO FAST!! HELP!!!</i><br>Nerf: soon.<br>Buff: soon.",
            done() { return player.univ.points.gte(5) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(5)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                    'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                    'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        6: {
            requirementDescription: "<h3><span>The Unsafe Universe (u6)</span></h3>",
            effectDescription: "<i>Whatever happens in u6 stays in u6.</i><br>Nerf: soon.<br>Buff: soon.",
            done() { return player.univ.points.gte(6) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(6)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                    'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                    'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        7: {
            requirementDescription: "<h3><span>The Update Universe (u7)</span></h3>",
            effectDescription: "<i>Update in 5. Also, new feature in 5. And new generator in 5?!</i><br>Nerf: soon.<br>Buff: soon.",
            done() { return player.univ.points.gte(7) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(7)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                    'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                    'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        8: {
            requirementDescription: "<h3><span>The Void <s>Universe</s> (u8)</span></h3>",
            effectDescription: "<i>[ DESCRIPTION REDACTED ]</i><br>Nerf: soon.<br>Buff: soon.",
            done() { return player.univ.points.gte(8) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(8)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                    'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                    'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        9: {
            requirementDescription: "<h3><span>The Cookie Universe (u9)</span></h3>",
            effectDescription: "<i>Whoever made this universe must be really evil.</i><br>Nerf: soon.<br>Buff: soon.",
            done() { return player.univ.points.gte(9) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(9)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00f5ff, inset 0px 0px 10px rgba(148, 0, 211, 0.5)',
                        'border-color': '#00f5ff'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                    'background': 'linear-gradient(135deg, #2b1055 0%, #112233 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': '0px 0px 5px rgba(0, 245, 255, 0.2)',
                    'border-color': '#443366'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #140d21 0%, #090e14 100%)',
                    'color': '#a0a0a0',
                    'box-shadow': 'none',
                    'border-color': '#332244'
                }
            },
        },
        10: {
            requirementDescription: "<h3><i><span>The Finale (u?)</span></i></h3>",
            effectDescription: "<i>There is nothing left.</i><br>Nerf: Everything is gone.<br>Buff: ...",
            done() { return player.univ.points.gte(10) },
            style() {
                if (hasMilestone(this.layer, this.id) && player[this.layer].points.floor().eq(10)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b0b0b 0%, #1a0505 100%)',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff0000, inset 0px 0px 10px rgba(139, 0, 0, 0.5)',
                        'border-color': '#ff0000'
                    }
                }
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b0b0b 0%, #111111 100%)',
                        'color': '#a0a0a0',
                        'box-shadow': '0px 0px 5px rgba(255, 0, 0, 0.2)',
                        'border-color': '#662222'
                    }
                }
                return {
                    'background': 'linear-gradient(135deg, #050000 0%, #000000 100%)',
                    'color': '#411c1c',
                    'box-shadow': 'none',
                    'border-color': '#4f2222',
                    'opacity': '0.75'
                }
            },
        },
    },
    challenges: {
        11: {
            name() {
                let completions = player[this.layer].challenges[this.id] || 0
                let maxComps = (player[this.layer].challenges[32] >= 3) ? 3 : 2
                return "The Stable? Planet<br> (" + completions + "/" + maxComps + ")"
            },
            challengeDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "You gain a fixed 0.01 money per second."
                if (completions == 1) return "You gain a fixed 0.001 money per second."
                return "You gain a fixed 0 money per second."
            },
            completionLimit() {
                return (player[this.layer].challenges[32] >= 3) ? 3 : 2
            },
            goalDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "11 money"
                if (completions == 1) return "10.5 money"
                return "10.25 money"
            },
            rewardDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "Nothing... yet.<br>Next: Increase base money gain to 1 and unlock 'The Stable? Galaxy' challenge."
                if (completions == 1) return "Increase base money gain to 1 and unlock 'The Stable? Galaxy' challenge.<br>Next: Increase base money gain to 1, unlock 'The Stable? Galaxy' challenge, and multiply money gain by 10."
                if (completions == 2) return "Increase base money gain to 1, unlock 'The Stable? Galaxy' challenge, and multiply money gain by 10.<br>Next: You'd break the multiverse if you could!"
                return "Increase base money gain to 1, unlock 'The Stable? Galaxy' challenge, multiply money gain by 10 and ^12 the money cap in Black Hole.<br>Next: ..."
            },
            canComplete() { 
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return player.points.gte(11)
                if (completions == 1) return player.points.gte(10.5)
                return player.points.gte(10.25)
            },
            unlocked() { return hasMilestone("univ", 1) && !hasMilestone("univ", 2) },
            style() {
                if (hasChallenge(this.layer, this.id)) {
                    return {
                        'background': 'linear-gradient(135deg, #0b2b11 0%, #113322 100%)',
                        'box-shadow': '0px 0px 15px #39ff14',
                        'border-color': '#39ff14',
                        'color': '#ffffff'
                    }
                }
                return {
                    'background': '#111111',
                    'border-color': '#333333',
                    'color': '#a0a0a0'
                }
            }
        },
        12: {
            name() {
                let completions = player[this.layer].challenges[this.id] || 0
                return "The Stable? Galaxy<br>(" + completions + "/1)"
            },
            completionLimit: 1,
            challengeDescription: "Money doubles every second. You also don't have Absurd Generators.",
            goalDescription: "1e100 money",
            rewardDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "Nothing yet...<br>Next: Unlock Absurd Generators, and 'The Stable? Universe Corruption' challenge."
                return "Unlock Absurd Generators, and 'The Stable? Universe Corruption' challenge.<br>Next: You maxed this challenge!"
            },
            canComplete() { return player.points.gte("1e100") },
            unlocked() { return hasChallenge("univ", 11) && !hasMilestone("univ", 2)},
            style() {
                if (hasChallenge(this.layer, this.id)) {
                    return {
                        'background': 'linear-gradient(135deg, #0b2b11 0%, #113322 100%)',
                        'box-shadow': '0px 0px 15px #39ff14',
                        'border-color': '#39ff14',
                        'color': '#ffffff'
                    }
                }
                return {
                    'background': '#111111',
                    'border-color': '#333333',
                    'color': '#a0a0a0'
                }
            }
        },
        21: {
            name() {
                let completions = player[this.layer].challenges[this.id] || 0
                return "The Stable? Universe<br> <i>Corruption</i> (" + completions + "/5)"
            },
            challengeDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "Money gain ^0.5."
                if (completions == 1) return "Money gain ^0.25."
                if (completions == 2) return "Money gain ^0.125."
                if (completions == 3) return "Money gain ^0.0625."
                return "Money gain ^0."
            },
            rewardDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "Nothing yet...<br>Next: ^1.025 money."
                if (completions == 1) return "Money gain ^1.025.<br>Next: ^1.05 money."
                if (completions == 2) return "Money gain ^1.05.<br>Next: ^1.1 money."
                if (completions == 3) return "Money gain ^1.1.<br>Next: ^1.2 money."
                if (completions == 4) return "Money gain ^1.2.<br>Next: Money gain ^1.2 and ???."
                return "Money gain ^1.2 and remove the 2nd nerf of Universe 1.<br>Next: Maxed. The singularity is neverending."
            },
            completionLimit: 5,
            goalDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "1e10 money"
                if (completions == 1) return "1e25 money"
                if (completions == 2) return "1e50 money"
                if (completions == 3) return "1e566,543 money"
                return "35 Black Hole completions & 5,000 money."
            },
            canComplete() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return player.points.gte("1e10")
                if (completions == 1) return player.points.gte("1e25")
                if (completions == 2) return player.points.gte("1e50")
                if (completions == 3) return player.points.gte("1e566543")
                let bhCompletions = (player['univ'] && player['univ'].challenges[22]) ? player['univ'].challenges[22] : 0
                return new Decimal(bhCompletions).gte(35) && player.points.gte(5000)
            },
            unlocked() { return hasChallenge("univ", 12) && !hasMilestone("univ", 2)},
            style() {
                if (hasChallenge(this.layer, this.id)) {
                    return {
                        'background': 'linear-gradient(135deg, #2b0b0b 0%, #331111 100%)',
                        'box-shadow': '0px 0px 15px #ff0000',
                        'border-color': '#ff0000',
                        'color': '#ffffff'
                    }
                }
                return {
                    'background': '#111111',
                    'border-color': '#333333',
                    'color': '#a0a0a0'
                }
            }
        },
        22: {
            name() {
                let completions = player[this.layer].challenges[this.id] || 0
                return "The Stable? Black Hole<br>(" + completions + "/35)"
            },
            completionLimit: 35,
            challengeDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                let cap = new Decimal(1000).mul(Decimal.pow(1000, completions))
                if (hasUpgrade('abs', 22)) {
                    let completions = player.univ.challenges[21] || 1
                    cap = cap.mul(Decimal.pow(2500, completions))
                }
                if (hasUpgrade('abs', 23)) {
                    let completions = player.univ.challenges[21] || 1
                    cap = cap.mul(Decimal.pow(25000, completions))
                }
                if (hasUpgrade('abs', 24)) {
                    let completions = player.univ.challenges[21] || 1
                    cap = cap.mul(Decimal.pow(250000, completions))
                }
                if (hasUpgrade('abs', 31)) {
                    cap = cap.mul(1e10)
                }
                if (hasUpgrade('abs', 32)) {
                    cap = cap.mul(1e10)
                }
                if (hasUpgrade('abs', 33)) {
                    cap = cap.mul(1e10)
                }
                if (hasUpgrade('abs', 34)) {
                    cap = cap.mul(1e20)
                }
                if (hasUpgrade('abs', 41)) {
                    cap = cap.mul(1e30)
                }
                if (hasUpgrade('abs', 42)) {
                    cap = cap.mul(1e100)
                }
                if (hasUpgrade('abs', 43)) {
                    cap = cap.mul("1e1000")
                }
                if (hasUpgrade('abs', 44)) {
                    cap = cap.mul("1e10000")
                }
                if (hasUpgrade('abs', 51)) {
                    cap = cap.mul("1e10000000")
                }
                if ((player[this.layer].challenges && player[this.layer].challenges[11]) >= 3) {
                    cap = cap.pow(12)
                }
                if (hasUpgrade('abs', 52)) {
                    cap = cap.pow("50")
                }
                return "Money gain is capped at " + format(cap) + " (cap is x1,000 each completion). x1.01 money gain per second. Oh yeah, you also don't have Absurd Generators."
            },
            goalDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                let goal = new Decimal(5).add(completions)
                if (completions >= 25 && completions < 30) {
                    let extraComps = completions - 25
                    goal = new Decimal(30).add(Decimal.pow(5, extraComps))
                } else if (completions >= 30) {
                    let extraComps = completions - 30
                    goal = new Decimal(3155).add(Decimal.pow(25, extraComps))
                }
                return format(goal) + " Prestiges"
            },
            canComplete() {
                let completions = player[this.layer].challenges[this.id] || 0
                let goal = new Decimal(5).add(completions)
                if (completions >= 25 && completions < 30) {
                    let extraComps = completions - 25
                    goal = new Decimal(30).add(Decimal.pow(5, extraComps))
                } else if (completions >= 30) {
                    let extraComps = completions - 30
                    goal = new Decimal(3155).add(Decimal.pow(25, extraComps))
                }
                return player.p.points.gte(goal)
            },
            rewardDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "Nothing yet...<br>Next: [1 completion] Unlock two new absurd upgrades."
                if (completions < 3) return "[1 completion] Unlock two new absurd upgrades.<br>Next: [3 completions] Unlock four new absurd upgrades."
                if (completions < 5) return "[3 completions] Unlock four new absurd upgrades.<br>Next: [5 completions] Unlock six new absurd upgrades."
                if (completions < 8) return "[5 completions] Unlock six new absurd upgrades.<br>Next: [8 completions] Unlock seven new absurd upgrades."
                if (completions < 10) return "[8 completions] Unlock seven new absurd upgrades.<br>Next: [10 completions] Unlock ten new absurd upgrades."
                if (completions < 16) return "[10 completions] Unlock ten new absurd upgrades.<br>Next: [16 completions] Unlock twelve new absurd upgrades."
                if (completions < 26) return "[16 completions] Unlock twelve new absurd upgrades.<br>Next: [26 completions] Unlock fourteen new absurd upgrades."
                if (completions < 29) return "[26 completions] Unlock fourteen new absurd upgrades.<br>Next: [29 completions] Unlock fifteen new absurd upgrades."
                if (completions < 31) return "[29 completions] Unlock fifteen new absurd upgrades.<br>Next: [31 completions] Unlock fifteen new absurd upgrades, and unlock one Stable? challenge."
                if (completions < 33) return "[31 completions] Unlock fifteen new absurd upgrades, and unlock one Stable? challenge.<br>Next: [33 completions] Unlock fifteen new absurd upgrades, and unlock two Stable? challenges."
                if (completions < 35) return "[33 completions] Unlock fifteen new absurd upgrades, and unlock two Stable? challenges.<br>Next: [35 completions] Unlock fifteen new absurd upgrades, unlock two Stable? challenges, and ???."
                return "[35 completions] Unlock fifteen new absurd upgrades, unlock two Stable? challenges, and makes the 5th completion of Corruption challenge possible.<br>Next: You maxed this challenge!"
            },
            unlocked() { return hasUpgrade('abs', 12) && !hasMilestone("univ", 2)},
            style() {
                if (hasChallenge(this.layer, this.id)) {
                    return {
                        'background': 'linear-gradient(135deg, #0b2b11 0%, #113322 100%)',
                        'box-shadow': '0px 0px 15px #39ff14',
                        'border-color': '#39ff14',
                        'color': '#ffffff'
                    }
                }
                return {
                    'background': '#111111',
                    'border-color': '#333333',
                    'color': '#a0a0a0'
                }
            }
        },
        31: {
            name() {
                let completions = player[this.layer].challenges[this.id] || 0
                let nextComps = 0
                if (inChallenge('univ', 31) && player.points.gte("1e5") && completions < 1000000) {
                    let totalPossible = player.points.div("1e5").log("1e5").floor().toNumber() + 1
                    if (totalPossible > 1000000) totalPossible = 1000000
                    if (totalPossible > completions) {
                        nextComps = totalPossible - completions
                    }
                }
                if (nextComps > 0) {
                    return "The Stable? Infinity<br>(" + completions + "/1000000 - +" + nextComps + ")"
                }
                return "The Stable? Infinity<br>(" + completions + "/1000000)"
            },
            completionLimit: 1000000,
            challengeDescription() {
                return "This is just a regular run. Goal is x100,000 each completion."
            },
            rewardDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions < 1) return "Nothing yet...<br>Next: [1 completion] Boost money by x2^completions."
                if (completions < 1000000) return "[1 completion] Boost money by 10^completions.<br>Next: [1,000,000 completions] ???"
                return "[1,000,000 completions] You wasted your time.<br>Next: No, there won't be a next."
            },
            goalDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions >= 1000000) return "Maxed out!"
                let goal = new Decimal("1e5").mul(Decimal.pow("1e5", completions))
                return format(goal) + " money"
            },
            canComplete() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions >= 1000000) return false
                let goal = new Decimal("1e5").mul(Decimal.pow("1e5", completions))
                return player.points.gte(goal)
            },
            onComplete() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions >= 1000000) return

                if (player.points.gte("1e5")) {
                    let totalComps = player.points.div("1e5").log("1e5").floor().toNumber() + 1
                    if (totalComps > 1000000) totalComps = 1000000
                    if (totalComps > completions) {
                        player[this.layer].challenges[this.id] = totalComps
                    }
                }
            },
            unlocked() { 
                let c22 = (player.univ.challenges && player.univ.challenges[22]) ? player.univ.challenges[22] : 0
                return c22 >= 31 && !hasMilestone("univ", 2)
            },
            style() {
                if (hasChallenge(this.layer, this.id)) {
                    return {
                        'background': 'linear-gradient(135deg, #0b1a3a 0%, #112244 100%)',
                        'box-shadow': '0px 0px 15px #0055ff',
                        'border-color': '#0055ff',
                        'color': '#ffffff'
                    }
                }
                return {
                    'background': '#111111',
                    'border-color': '#333333',
                    'color': '#a0a0a0'
                }
            }
        },
        32: {
            name() {
                    let completions = player[this.layer].challenges[this.id] || 0
                    return "The Stable? Atomizer<br>(" + completions + "/3)"
                },
            completionLimit: 3,
            challengeDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "Money gain is rooted once."
                if (completions == 1) return "Money gain is rooted twice."
                return "Money gain is rooted thrice."
            },
            goalDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "1e50 money"
                if (completions == 1) return "1e34 money"
                return "1e18 money"
            },
            rewardDescription() {
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return "Nothing yet...<br>Next: [1 completion] Unlock Radiation."
                if (completions < 3) return "[1 completion] Unlock Radiation.<br>Next: [3 completions] Unlock Radiation, and add a completion to 'The Stable? Planet'."
                return "[3 completions] Unlock Radiation, and add a completion to 'The Stable? Planet'.<br>Next: You maxed this challenge!"
            },
            canComplete() { 
                let completions = player[this.layer].challenges[this.id] || 0
                if (completions == 0) return player.points.gte("1e50")
                if (completions == 1) return player.points.gte("1e34")
                return player.points.gte("1e18")
            },
            unlocked() { 
                let c22 = (player.univ.challenges && player.univ.challenges[22]) ? player.univ.challenges[22] : 0
                return c22 >= 33 && !hasMilestone("univ", 2)
            },
            style() {
                if (hasChallenge(this.layer, this.id)) {
                    return {
                        'background': 'linear-gradient(135deg, #0b2b11 0%, #113322 100%)',
                        'box-shadow': '0px 0px 15px #39ff14',
                        'border-color': '#39ff14',
                        'color': '#ffffff'
                    }
                }
                return {
                    'background': '#111111',
                    'border-color': '#333333',
                    'color': '#a0a0a0'
                }
            }
        },
    },
    branches: ['sup'], 
    row: 9, 
    layerShown(){ return hasUpgrade('sup', 21) || player.univ.points.gte(1) || player.univ.best.gte(1) || player.univ.total.gte(1) || hasMilestone('univ', 0) },
})