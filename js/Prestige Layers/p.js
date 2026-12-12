addLayer("p", {
    name: "prestige", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "P", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#545454",
    nodeStyle: {
        background: "linear-gradient( #ff0000, #000000, #0000ff)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
        color: "rgb(255, 255, 255)",
    },
    tooltip() { 
        return "Prestige " + formatWhole(player[this.layer].points)
    },
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    resource: "prestiges", // Name of prestige currency
    baseResource: "money", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 2, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return true},
    canBuyMax() {return hasMilestone('p',27) || hasMilestone('a',0)},
    autoPrestige() {return hasMilestone('snd',0) || hasMilestone('a',0)},
    onReset() {
        if (player.points.lte(1)) player.points = new Decimal(1)
        if (hasUpgrade('per', 24)) player.p.points = player.p.points.mul(11)
    },
    effectDescription() {
        return 'here is the color index:<br>'+
               '<span style="color: #5cb85c; font-weight: bold; font-size: 14px;">Green</span> means first milestone.<br>' +
               '<span style="color: #ff4d4d; font-weight: bold; font-size: 14px;">Red</span> means last milestone.<br>' +
               '<span style="color: #f4e50b; font-weight: bold; font-size: 14px;">Yellow</span> means new generator.<br>' +
               '<span style="color: #0f0bf4; font-weight: bold; font-size: 14px;">Blue</span> means new side layer.<br>' +
               '<span style="color: #f4780b; font-weight: bold; font-size: 14px;">Orange</span> means new layer upgrades.<br>' +
               '<span style="color: #9f0bf4; font-weight: bold; font-size: 14px;">Purple</span> means other boosts.<br>' +
               '<span style="color: #0bf4e1; font-weight: bold; font-size: 14px;">Cyan</span> means new bonus upgrades.<br>' +
               '<span style="color: #f40bcd; font-weight: bold; font-size: 14px;">Pink</span> means QoL features.<br>' +
               '<span style="color: #404040; font-weight: bold; font-size: 14px;">Black</span> means a part of a rant.<br><br>'+
               'The text colors on a milestone mean what layer the milestone affects.<br>'+
               'No color means it is a general boost.'
    },
    /*onPrestige(gain) {
        if ((!hasMilestone('a',0) && !hasMilestone('snd',0))) {
            document.body.style.background = "linear-gradient( #ff0000, #000000, #0000ff)"
            document.body.style.transition = "none"
            setTimeout(() => {
                document.body.style.transition = "background 0.5s ease"
                document.body.style.background = ""
            }, 250)
        }
    },
    */
    milestones: {
        0: {
        requirementDescription: "<h3><span>Prestige I</span></h3>",
        effectDescription: "<i>Start generating 1 money per second.</i>",
        done() { return player.p.points.gte(1) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#085408',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00ff00',
                        'border-color': '#00ff00'
                    }
                }
            },
        },
        1: {
        requirementDescription: "<h3><span style='color:#ff0000;'>Prestige II</span></h3>",
        effectDescription: "<i>Unlock Terrible Generators.</i>",
        done() { return player.p.points.gte(2) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#544e08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffff00',
                        'border-color': '#ffff00'
                    }
                }
            },
        },
        2: {
        requirementDescription: "<h3><span style='color:#ff0000;'>Prestige III</span></h3>",
        effectDescription: "<i>Unlock Terrible Generator upgrades.</i>",
        done() { return player.p.points.gte(3) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#542d08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
        3: {
        requirementDescription: "<h3><span style='color:#d42a00;'>Prestige IV</span></h3>",
        effectDescription: "<i>Unlock Awful Generators.</i>",
        done() { return player.p.points.gte(4) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#544e08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffff00',
                        'border-color': '#ffff00'
                    }
                }
            },
        },
        4: {
        requirementDescription: "<h3><span style='color:#00ffff;'>Prestige V</span></h3>",
        effectDescription: "<i>Unlock Diamonds.</i>",
        done() { return player.p.points.gte(5) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#080954',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #0000ff',
                        'border-color': '#0000ff'
                    }
                }
            },
        },
        5: {
        requirementDescription: "<h3><span style='color:#d42a00;'>Prestige VI</span></h3>",
        effectDescription: "<i>Unlock Awful Generator Upgrades.</i>",
        done() { return player.p.points.gte(6) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#542d08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
        6: {
        requirementDescription: "<h3><span style='color:#a95600;'>Prestige VII</span></h3>",
        effectDescription: "<i>Unlock Mediocre Generators.</i>",
        done() { return player.p.points.gte(7) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#544e08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffff00',
                        'border-color': '#ffff00'
                    }
                }
            },
        },
        7: {
        requirementDescription: "<h3><span style='color:#00ffff;'>Prestige VIII</span></h3>",
        effectDescription: "<i>Unlock Diamond Upgrades, and x10 money.</i>",
        done() { return player.p.points.gte(8) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#542d08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
        8: {
        requirementDescription: "<h3><span style='color:#a95600;'>Prestige IX</span></h3>",
        effectDescription: "<i>Unlock Mediocre Generator upgrades.</i>",
        done() { return player.p.points.gte(9) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#542d08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
        9: {
        requirementDescription: "<h3><span>Prestige X</span></h3>",
        effectDescription: "<i>x3.333 money.</i>",
        done() { return player.p.points.gte(10) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#400854',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #bb00ff',
                        'border-color': '#bb00ff'
                    }
                }
            },
        },
        10: {
        requirementDescription: "<h3><span style='color:#7e8100;'>Prestige XI</span></h3>",
        effectDescription: "<i>Unlock Alright Generators.</i>",
        done() { return player.p.points.gte(11) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#544e08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffff00',
                        'border-color': '#ffff00'
                    }
                }
            },
        },
        11: {
        requirementDescription: "<h3><span style='color:#0000bb;'>Prestige XII</span></h3>",
        effectDescription: "<i>Unlock XP.</i>",
        done() { return player.p.points.gte(12) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#080954',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #0000ff',
                        'border-color': '#0000ff'
                    }
                }
            },
        },
        12: {
        requirementDescription: "<h3><span style='color:#bb0000;'>Prestige XIII</span></h3>",
        effectDescription: "<i>Unlock Levels.</i>",
        done() { return player.p.points.gte(13) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#080954',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #0000ff',
                        'border-color': '#0000ff'
                    }
                }
            },
        },
        13: {
        requirementDescription: "<h3><span>Prestige XIV</span></h3>",
        effectDescription: "<i>An ever so slightly helpful x1.00001 money boost.</i>",
        done() { return player.p.points.gte(14) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#400854',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #bb00ff',
                        'border-color': '#bb00ff'
                    }
                }
            },
        },
        14: {
        requirementDescription: "<h3><span style='color:#ffd700;'>Prest</span></h3><h3><span style='color:#7e8100;'>ige XV</span></h3>",
        effectDescription: "<i>Unlock 1 bonus upgrade. Alright Generator Upgrades too.</i>",
        done() { return player.p.points.gte(15) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#084f54',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00ffff',
                        'border-color': '#00ffff'
                    }
                }
            },
        },
        15: {
        requirementDescription: "<h3><span style='color:#ffd700;'>Prestige XVI</span></h3>",
        effectDescription: "<i>Unlock another bonus upgrade.</i>",
        done() { return player.p.points.gte(16) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#084f54',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00ffff',
                        'border-color': '#00ffff'
                    }
                }
            },
        },
        16: {
        requirementDescription: "<h3><span style='color:#ffd700;'>Prestige XVII</span></h3>",
        effectDescription: "<i>Let's just do one more...</i>",
        done() { return player.p.points.gte(17) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#084f54',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00ffff',
                        'border-color': '#00ffff'
                    }
                }
            },
        },
        17: {
        requirementDescription: "<h3><span style='color:#ffd700;'>Prestige XVIII</span></h3>",
        effectDescription: "<i>Okay last one.</i>",
        done() { return player.p.points.gte(18) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#084f54',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #00ffff',
                        'border-color': '#00ffff'
                    }
                }
            },
        },
        18: {
        requirementDescription: "<h3><span style='color:#d42a00;'>Prestige XIX</span></h3>",
        effectDescription: "<i>Some more upgrades that will boost terrible generation.</i>",
        done() { return player.p.points.gte(19) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#542d08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
        19: {
        requirementDescription: "<h3><span style='color:#53ac00;'>Prestige XX</span></h3>",
        effectDescription: "<i>Unlock Decent Generators.</i>",
        done() { return player.p.points.gte(20) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#544e08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffff00',
                        'border-color': '#ffff00'
                    }
                }
            },
        },
        20: {
        requirementDescription: "<h3><span>Prestige XXI</span></h3>",
        effectDescription: "<i>Okay welcome to my little rant that will last for about 4 prestiges.</i>",
        done() { return player.p.points.gte(21) },
        unlocked() { return player.p.points.gte(21) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #606060',
                        'border-color': '#606060'
                    }
                }
            },
        },
        21: {
        requirementDescription: "<h3><span>Prestige XXII</span></h3>",
        effectDescription: "<i>You might be wondering - Why aren't we getting boosts?</i>",
        done() { return player.p.points.gte(22) },
        unlocked() { return player.p.points.gte(22) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #606060',
                        'border-color': '#606060'
                    }
                }
            },
        },
        22: {
        requirementDescription: "<h3><span>Prestige XXIII</span></h3>",
        effectDescription: "<i>Well you see, I gave decent generators a little too much boost...</i>",
        done() { return player.p.points.gte(23) },
        unlocked() { return player.p.points.gte(23) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #606060',
                        'border-color': '#606060'
                    }
                }
            },
        },
        23: {
        requirementDescription: "<h3><span>Prestige XXIV</span></h3>",
        effectDescription: "<i>So I had to skip a few prestige effects. Okay my rant is over, enjoy the prestige 25 boost!</i>",
        done() { return player.p.points.gte(24) },
        unlocked() { return player.p.points.gte(24) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #606060',
                        'border-color': '#606060'
                    }
                }
            },
        },
        24: {
        requirementDescription: "<h3><span style='color:#7e8100;'>Prestige XXV</span></h3>",
        effectDescription: "<i>A few more generation upgrades in Alright Generators... (one)</i>",
        done() { return player.p.points.gte(25) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#542d08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
        25: {
        requirementDescription: "<h3><span>Prestige XXVI</span></h3>",
        effectDescription: "<i>Hi! I'll skip most of the prestige milestones for you, otherwise your save will become 20MB.</i>",
        done() { return player.p.points.gte(26) },
        unlocked() { return player.p.points.gte(26) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #606060',
                        'border-color': '#606060'
                    }
                }
            },
        },
        26: {
        requirementDescription: "<h3><span style='color:#0000bb;'>Prestige XXVII</span></h3>",
        effectDescription: "<i>How much XP? Yeah increase the cap by ^5.</i>",
        done() { return player.p.points.gte(27) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#400854',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #bb00ff',
                        'border-color': '#bb00ff'
                    }
                }
            },
        },
        27: {
        requirementDescription: "<h3><span style='color:#ff0000;'>Pres</span></h3><h3><span style='color:#000000;'>tig</span></h3><h3><span style='color:#0000ff;'>e XLV</span></h3>",
        effectDescription: "<i>You can now bulk buy prestiges. Also, 1 diamond a second, capping out at 100.</i>",
        done() { return player.p.points.gte(45) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#540838',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff00ff',
                        'border-color': '#ff00ff'
                    }
                }
            },
        },
        28: {
        requirementDescription: "<h3><span style='color:#bb0000;'>Prestige LX</span></h3>",
        effectDescription: "<i>You can now bulk buy levels.</i>",
        done() { return player.p.points.gte(60) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#540838',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff00ff',
                        'border-color': '#ff00ff'
                    }
                }
            },
        },
        29: {
        requirementDescription: "<h3><span style='color:#28d700;'>Prestige CCX</span></h3>",
        effectDescription: "<i>Unlock Good Generators.</i>",
        done() { return player.p.points.gte(210) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#544e08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffff00',
                        'border-color': '#ffff00'
                    }
                }
            },
        },
        30: {
        requirementDescription: "<h3><span style='color:#455666;'>Prestige CCXL</span></h3>",
        effectDescription: "<i>Unlock Primary.</i>",
        done() { return player.p.points.gte(240) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#080954',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #0000ff',
                        'border-color': '#0000ff'
                    }
                }
            },
        },
        31: {
        requirementDescription: "<h3><span style='color:#35658d;'>Prestige CCLXX</span></h3>",
        effectDescription: "<i>Unlock Secondary, also unlock auto Primary.</i>",
        done() { return player.p.points.gte(270) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#080954',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #0000ff',
                        'border-color': '#0000ff'
                    }
                }
            },
        },
        32: {
        requirementDescription: "<h3><span style='color:#a95600;'>Prestige DLXVI</span></h3>",
        effectDescription: "<i>Mediocre Generator Upgrades...?</i>",
        done() { return player.p.points.gte(566) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#542d08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
        33: {
        requirementDescription: "<h3><span style='color:#7e8100;'>Prestige MCXXIX</span></h3>",
        effectDescription: "<i>Something's like, very wrong... (Alright Generators)</i>",
        done() { return player.p.points.gte(1129) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#542d08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
        34: {
        requirementDescription: "<h3><span style='color:#00ff00;'>Prestige MCXCVIII</span></h3>",
        effectDescription: "<i>After all this time... Perfect Generators.</i>",
        done() { return player.p.points.gte(1198) },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#544e08',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ffff00',
                        'border-color': '#ffff00'
                    }
                }
            },
        },
        35: {
        requirementDescription: "<h3><span>The Finale (Prestige 1e1,500)</span></h3>",
        effectDescription: "<i>^1e6 money. Also unlock a new peculiar layer...</i>",
        done() { return player.p.points.gte("1e1500") },
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#540808',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff0000',
                        'border-color': '#ff0000'
                    }
                }
            },
        },
    },
    //hotkeys:[{key:"p",description:"P: Reset for points (universe 1)",onPress(){if (canReset(this.layer))doReset(this.layer);}}],
    branches:[''],
    row: 0, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return true},


})