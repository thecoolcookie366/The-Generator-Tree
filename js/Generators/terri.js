addLayer("terri", {
    name: "terri", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "α", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        prestige: new Decimal(0),
        totalPrestige: new Decimal(0),
    }},
    color: "#ff0000",
    //nodeStyle: {
    //    background: "linear-gradient( #ff0000, #0000ff)",
    //    backgroundOrigin: "border-box",
    //    borderColor: "rgba(0,0,0,0.5)",
    //    color: "rgb(255, 255, 255)",
    //},
    tooltip() { 
        return formatWhole(player[this.layer].points) + " Terrible Generators"
    },
    requires: new Decimal(30), // Can be a function that takes requirement increases into account
    resource: "terrible generators", // Name of prestige currency
    baseResource: "money", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 1, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        mult = mult.mul(player.terri.prestige.add(1)).pow(2)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal (1)
        return exp
    },
    resetsNothing() {return hasMilestone('p',1)},
    autoPrestige() {return hasMilestone('p',1)},
    canBuyMax() {return hasMilestone('p',1)},
    autoUpgrade() {return hasMilestone('a', 0)},
    effect() {
        return player[this.layer].points.pow(0.5)
    },
    effectDescription() {
        return "adding +" + format(tmp[this.layer].effect) + " to your money base"
    },
    pointGen() {
        let Gen = new Decimal(0)
        if (hasUpgrade('terri',54)) Gen = new Decimal(1)
        if (hasUpgrade('awf',22)) Gen = new Decimal(10)
        if (hasUpgrade('awf',23)) Gen = new Decimal(100)
        if (hasUpgrade('awf',24)) Gen = new Decimal(1000)
        if (hasUpgrade('terri',64)) Gen = new Decimal(1e5)
        if (hasUpgrade('dia',14)) Gen = new Decimal(1e6)
        if ((hasUpgrade('alr',14)) && (!hasUpgrade("terri", 84))) Gen = player.terri.points
        if (player.terri.points.gte(1e6) && (!hasUpgrade('dia',14) && (!hasUpgrade("terri", 61)))) Gen = new Decimal(0)
        if (player.terri.points.gte(1e9) && (!hasUpgrade('alr',14) && (!hasUpgrade("terri", 61)))) Gen = new Decimal(0)
        if ((player.terri.points.gte(9.0071993e15)) && (!hasUpgrade("terri", 81))) Gen = new Decimal(0)
        if (hasUpgrade("terri", 62)) Gen = Gen.mul(player.terri.points.max(2).log2())
        if (hasUpgrade("ult", 13) && (hasUpgrade("terri", 54))) Gen = Gen.pow(3)
        if ((hasUpgrade("good", 11)) && (hasUpgrade("terri", 54))) Gen = Gen.mul(1e75)
        if ((player.terri.points.gte(1e100)) && (!hasMilestone("terri", 2)))  Gen = new Decimal(0)
        return Gen
    }, 
    update(diff) {
        let gain = layers.terri.pointGen()
        addPoints("terri", gain.mul(diff))
    },
    upgrades: {
        11: {
            title: "This is terrible!",
            description: "x2 money.",
            cost: new Decimal(3),
            unlocked(){return hasMilestone('p',2)},
        },
        12: {
            title: "How about something new?",
            description: "x3 money.",
            cost: new Decimal(4),
            unlocked(){return hasMilestone('p',2)},
        },
        13: {
            title: "Maybe??",
            description: "x4 money.",
            cost: new Decimal(5),
            unlocked(){return hasMilestone('p',2)},
        },
        14: {
            title: "Finally Understanding",
            description: "x5 money.",
            cost: new Decimal(10),
            unlocked(){return hasMilestone('p',3)},
        },
        21: {
            title: "When all else fails...",
            description: "x6 money.",
            cost: new Decimal(12),
            unlocked(){return hasMilestone('p',3)},
        },
        22: {
            title: "What do you think?",
            description: "x7 money.",
            cost: new Decimal(14),
            unlocked(){return hasMilestone('p',3)},
        },
        23: {
            title: "This is why this is terrible",
            description: "x8 money.",
            cost: new Decimal(22),
            unlocked(){return hasMilestone('p',4)},
        },
        24: {
            title: "The finale",
            description: "x9 money.",
            cost: new Decimal(32),
            unlocked(){return hasMilestone('p',5)},
        },
        31: {
            title: "The end is never",
            description: "x10 money.",
            cost: new Decimal(39),
            unlocked(){return hasMilestone('p',6)},
        },
        32: {
            title: "The answer to life... is generators.",
            description: "x11 money.",
            cost: new Decimal(42),
            unlocked(){return hasMilestone('p',6)},
        },
        33: {
            title: "Enough already!",
            description: "x12 money.",
            cost: new Decimal(47),
            unlocked(){return hasMilestone('p',6)},
        },
        34: {
            title: "4 more upgrades",
            description: "x13 money.",
            cost: new Decimal(59),
            unlocked(){return hasMilestone('p',7)},
        },
        41: {
            title: "So much multi...",
            description: "x14 money.",
            cost: new Decimal(70),
            unlocked(){return hasMilestone('p',8)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#518240',
                        'color': '#ffffff'
                    }
                }
            },
        },
        42: {
            title: "Nearing an end",
            description: "x15 money.",
            cost: new Decimal(74),
            unlocked(){return hasMilestone('p',8)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#365a2b',
                        'color': '#ffffff'
                    }
                }
            },
        },
        43: {
            title: "One more...",
            description: "x16 money.",
            cost: new Decimal(78),
            unlocked(){return hasMilestone('p',8)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#182913',
                        'color': '#ffffff'
                    }
                }
            },
        },
        44: {
            title: "The end of terrible upgrades...",
            description: "x17<i>0</i> money.",
            cost: new Decimal(89),
            unlocked(){return hasMilestone('p',9)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#000000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff0000',
                        'border-color': '#ff0000'
                    }
                }
            },
        },
        51: {
            title: "<h3><span style='color:#ffd700;'>Bonus upgrades!!!</span></h3>",
            description: "So each gen has 16 upgrades but this one has 4 bonus ones! x2,500 money.",
            cost: new Decimal(198),
            unlocked(){return hasMilestone('p',14)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#ac9616',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #8b7b1d',
                        'border-color': '#8b7b1d'
                    }
                }
            },
        },
        52: {
            title: "<h3><span style='color:#ffd700;'>Generators are made out of cables</span></h3>",
            description: "Okay how are they made out of cables. Anyways, x25,000 money.",
            cost: new Decimal(236),
            unlocked(){return hasMilestone('p',15)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#ac9616',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #8b7b1d',
                        'border-color': '#8b7b1d'
                    }
                }
            },
        },
        53: {
            title: "<h3><span style='color:#ffd700;'>Added the zero</span></h3>",
            description: "What was i thinking when i made this game!!! x2,500,000 money.",
            cost: new Decimal(263),
            unlocked(){return hasMilestone('p',16)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#ac9616',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #8b7b1d',
                        'border-color': '#8b7b1d'
                    }
                }
            },
        },
        54: {
            title: "<h3><span style='color:#ffd700;'>The actual end of terrible upgrades</span></h3>",
            description: "You will now generate 1 terrible generator per second. How is this useful?",
            cost: new Decimal(289),
            unlocked(){return hasMilestone('p',17)},
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#ac9616',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #8b7b1d',
                        'border-color': '#8b7b1d'
                    }
                }
            },
        },
        61: {
            title: "A Hundred Thousand Years Later",
            description: "Uncap terrible generators once again...",
            cost: new Decimal("1e3029"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { 
                return getBuyableAmount('mass', 51).gte(1) 
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#4a2c5a',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #8e44ad',
                        'border-color': '#8e44ad'
                    }
                }
            }
        },
        62: {
            title: "ONWARD TO YOUR DESTINY, MY FRIEND",
            description: "Multiply base terrible generator gain by log2(terrible generators).",
            cost: new Decimal(1100000),
            unlocked() { 
                return hasUpgrade("terri", 61)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#3e1f4f',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #783894',
                        'border-color': '#783894'
                    }
                }
            }
        },
        63: {
            title: "Wow this is so useful",
            description: "Money gain boosts itself.",
            cost: new Decimal(5e6),
            unlocked() { 
                return hasUpgrade("terri", 62)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#3a144e',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #721798',
                        'border-color': '#721798'
                    }
                }
            }
        },
        64: {
            title: "Why does every universe eventually get going again???",
            description: "Start gaining a base rate of 100000 terrible generators per second.",
            cost: new Decimal("1e3037"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { 
                return hasUpgrade("terri", 63)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#270937',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #4d026c',
                        'border-color': '#4d026c'
                    }
                }
            }
        },
        71: {
            title: "I CAN HAS THE POWER",
            description: "Terrible and awful generator milestones actually work now!!",
            cost: new Decimal("1e9"),
            unlocked() { 
                return hasUpgrade("terri", 64)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#feb760',
                        'color': '#000000',
                        'box-shadow': '0px 0px 15px #b9560f',
                        'border-color': '#b9560f'
                    }
                }
            }
        },
        72: {
            title: "Milestone Jumpscare",
            description: "Uncap awful generators, and generate 1000 awful gens/s.",
            cost: new Decimal("2e5677"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { 
                return hasUpgrade("terri", 71)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#c4fe60',
                        'color': '#000000',
                        'box-shadow': '0px 0px 15px #9db90f',
                        'border-color': '#9db90f'
                    }
                }
            }
        },
        73: {
            title: "I fear for my life",
            description: "Multiply money by log2(money), then x1e308",
            cost: new Decimal("2e9"),
            unlocked() { 
                return hasUpgrade("terri", 72)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#60fe8d',
                        'color': '#000000',
                        'box-shadow': '0px 0px 15px #0fb93f',
                        'border-color': '#0fb93f'
                    }
                }
            }
        },
        74: {
            title: "New layer WHEN",
            description: "Unlock another ultra generator upgrade :>",
            cost: new Decimal("1e7500"),
            currencyInternalName: "points",
            currencyLocation() { return player },
            currencyDisplayName: "money",
            unlocked() { 
                return hasUpgrade("terri", 73)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#60a4fe',
                        'color': '#000000',
                        'box-shadow': '0px 0px 15px #0fb9b0',
                        'border-color': '#0fb9b0'
                    }
                }
            }
        },
        81: {
            title: "The last frontier",
            description: "Remove the last cap...",
            cost: new Decimal("9e15"),
            unlocked() { 
                return hasUpgrade("terri", 74)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#fff',
                        'color': '#000000',
                        'box-shadow': '0px 0px 15px #000',
                        'border-color': '#000'
                    }
                }
            }
        },
        82: {
            title: "These upgrades are dumb...",
            description: "Generate 1 more diamond per second, and uncap diamonds.",
            cost: new Decimal("5e22"),
            unlocked() { 
                return hasUpgrade("terri", 81)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#aaa',
                        'color': '#000000',
                        'box-shadow': '0px 0px 20px #555',
                        'border-color': '#555'
                    }
                }
            }
        },
        83: {
            title: "...BUT THIS ONE IS BETTER",
            description: "Get 10,000,000 awful gens/second, and unlock an extra mediocre generator upgrade.",
            cost: new Decimal("2e26"),
            unlocked() { 
                return hasUpgrade("terri", 82)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#555',
                        'color': '#fff',
                        'box-shadow': '0px 0px 25px #aaa',
                        'border-color': '#aaa'
                    }
                }
            }
        },
        84: {
            title: "New Mechanic Time!",
            description: "Unlock Terrible Prestige.",
            cost: new Decimal("1e100"),
            unlocked() { 
                return hasUpgrade("good", 11)
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) {
                    return {
                        'background-color': '#000',
                        'color': '#fff',
                        'box-shadow': '0px 0px 30px #fff',
                        'border-color': '#fff'
                    }
                }
            },
        },
    },
    milestones: {
        0: {
        requirementDescription: "100,000,000 Terrible Generators",
        effectDescription: "<i>The second ever exponent boost! ^1.25 money. <s>Exponents apply after all boosts.</s></i>",
        done() { return player.terri.points.gte(100e6) },
        unlocked(){return hasMilestone('snd',0)},
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#7d0000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff0000',
                        'border-color': '#ff0000'
                    }
                }
            },
        },
        1: {
        requirementDescription: "9e15 Terrible Generators",
        effectDescription: "<i>+1 square. Sorry! I meant ^1.025 money.</i>",
        done() { return player.terri.points.gte(9e15) },
        unlocked(){return hasUpgrade('alr', 14)},
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#7d0000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff0000',
                        'border-color': '#ff0000'
                    }
                }
            },
        },
        2: {
        requirementDescription: "1 Improved Generator",
        effectDescription: "<i>REMOVE THE CAP AGAIN!</i>",
        done() { return player.terri.prestige.gte(1) },
        unlocked(){return hasUpgrade('terri', 84)},
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#3f0000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #800000',
                        'border-color': '#800000'
                    }
                }
            },
        },
        3: {
        requirementDescription: "25 Improved Generators",
        effectDescription: "<i>Keep upgrades on reset.</i>",
        done() { return player.terri.prestige.gte(25) },
        unlocked() {return hasMilestone('terri', 2)},
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#3f0000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #800000',
                        'border-color': '#800000'
                    }
                }
            },
        },
        4: {
        requirementDescription: "100 Improved Generators",
        effectDescription: "<i>^10 money!!</i> WARNING: TIMEWALL!! Breaks the game....",
        done() { return player.terri.prestige.gte(100) },
        unlocked() {return hasMilestone('terri', 3)},
        style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#3f0000',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #800000',
                        'border-color': '#800000'
                    }
                }
            },
        },
    },
    clickables: {
        11: {
            display() {
                return "<h2 style='margin-bottom: 6px; letter-spacing: 1px;'>Terrible Prestige</h2><br>" +
                       "Reset your terrible generators & upgrades for +" + formatWhole(player.terri.points.div(1e100).pow(Decimal.div(1, 3)).floor()) + " Improved Generators!<br>" +
                       "<span style='font-size: 12px; opacity: 0.85;'>Requires: " + format(1e100) + " terrible generators</span>"
            },
            tooltip() { return "OH MY GOD" },
            unlocked() { return hasUpgrade('terri', 84) },
            canClick() { return player.terri.points.gte(1e100) },
            onClick() {
                if (!hasMilestone("terri", 3)) player.terri.upgrades = [84]
                let more = player.terri.points.div(1e100).pow(Decimal.div(1, 3)).floor()
                player.terri.prestige = player.terri.prestige.add(more)
                player.terri.points = new Decimal(0)
            },
            style() {
                if (this.canClick()) {
                    return {
                        'width': '340px',
                        'min-height': '100px',
                        'background': 'radial-gradient(circle, #590d22 0%, #1a0007 100%)',
                        'color': '#ffffff',
                        'border': '2px solid #ff4d6d',
                        'border-radius': '12px',
                        'box-shadow': '0px 0px 20px rgba(255, 77, 109, 0.65)',
                        'text-shadow': '0px 0px 8px #ff4d6d',
                        'cursor': 'pointer',
                        'transition': 'all 0.2s ease'
                    }
                }
                return {
                    'width': '340px',
                    'min-height': '100px',
                    'background-color': '#181818',
                    'color': '#777777',
                    'border': '2px solid #333333',
                    'border-radius': '12px',
                    'box-shadow': 'none'
                }
            },
        },
    },
    branches:['p'],
    row: 0, // Row the layer is in on the tree (0 is the first row)
    tabFormat: [
        "main-display",
        ["display-text", function() {
            if (!hasUpgrade("terri", 84) && player.terri.prestige.eq(0)) return ""
            return "You have <h3 style='color: #ff0000; font-weight: bold;'>" + formatWhole(player.terri.prestige) + "</h3> improved generators, multiplying terrible generators by " + format(player.terri.prestige.add(1).pow(2)) + "x"
        }],
        ["display-text", function() {
            if ((!hasUpgrade("terri", 54)) && (!hasUpgrade("awf", 22)) && (!hasUpgrade("dia", 14))) return ""
            return "You are gaining <h3 style='color: #ff0000; font-weight: bold;'>" + format(layers[this.layer].pointGen()) + "</h3> terrible generators per second"
        }],
        "blank",
        ["milestones", [0,1]],
        "blank",
        "clickables",
        ["milestones", [2,3,4,5,6,7,8,9]],
        "blank",
        "blank",
        ["upgrades", [1,2,3,4,5,6,7,8]],
    ],
    layerShown(){return hasMilestone('p',1) || (hasMilestone('univ',2) && (!hasMilestone("univ", 3)))},


})