addLayer("a", {
    name: "ascension", 
    symbol: "A", 
    position: 1, 
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#9a9797",
    nodeStyle: {
        background: "linear-gradient( #ff6200, #000000, #d400ff)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(0,0,0,0.5)",
        color: "rgb(255, 255, 255)",
    },
    tooltip() { 
        return "Ascension " + formatWhole(player[this.layer].points)
    },
    requires() {
        let costs = [
            new Decimal("5e9999"), 
            new Decimal("5e99999"),
            new Decimal("1e2e6"),
            new Decimal("1e1e9"),
            new Decimal("1e1e22"),
            new Decimal("1e1e1e1e100"),
            new Decimal("(e^4)500000008"),
            new Decimal("(e^1.79e308)2"),
        ]
        let currentPoints = player[this.layer].points.toNumber()
        return costs[currentPoints]
    },
    resource: "ascensions", 
    baseResource: "prestiges", 
    baseAmount() { return player.p.points }, 
    type: "static", 
    onPrestige(gain) {
        if (layers["per"] !== undefined) {
            layerDataReset("terri")
            layerDataReset("p")
            layerDataReset("awf")
            layerDataReset("dia")
            layerDataReset("med")
            layerDataReset("xp")
            layerDataReset("alr")
            layerDataReset("lv")
            layerDataReset("dec")
            layerDataReset("pri")
            layerDataReset("good")
            layerDataReset("snd")
            layerDataReset("per")
        }
        /*
        document.body.style.background = "linear-gradient( #ff6200, #000000, #d400ff)"
        document.body.style.transition = "none"
        setTimeout(() => {
            document.body.style.transition = "background 1s ease"
            document.body.style.background = ""
        }, 500)
        */
    },
    autoPrestige() {return true},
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
            requirementDescription: "<h3><span>Ascension I</span></h3>",
            effectDescription: "<i>Welcome back! Here is what you get:<br>1. Keep most QoL such as buy max prestiges.<br>2. Generator upgrades are automatic now.<br>3. ^2 money, but ^1e303 if above 1.79e308 prestiges.<br>How's that sound?</i>",
            done() { return player.a.points.gte(1) },
            style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#543008',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
        1: {
            requirementDescription: "<h3><span>Ascension II</span></h3>",
            effectDescription: "<i>Welcome back! Unlock Exquisite Generators.</i>",
            done() { return player.a.points.gte(2) },
            style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#540854',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #d400ff',
                        'border-color': '#d400ff'
                    }
                }
            },
        },
        2: {
            requirementDescription: "<h3><span>Ascension III</span></h3>",
            effectDescription: "<i>Exquisite Generator expansion (really?)</i>",
            done() { return player.a.points.gte(3) },
            style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#540854',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #d400ff',
                        'border-color': '#d400ff'
                    }
                }
            },
        },
        3: {
            requirementDescription: "<h3><span>Ascension IV</span></h3>",
            effectDescription: "<i>How endless is endless numbers? Let's find out!<br>^0 money, however unlock the next generator.</i>",
            done() { return player.a.points.gte(4) },
            style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#540854',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #d400ff',
                        'border-color': '#d400ff'
                    }
                }
            },
        },
        4: {
            requirementDescription: "<h3><span>Ascension V</span></h3>",
            effectDescription: "<i>Unlock Quaternary. Oh, god.</i>",
            done() { return player.a.points.gte(5) },
            style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#540854',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #d400ff',
                        'border-color': '#d400ff'
                    }
                }
            },
        },
        5: {
            requirementDescription: "<h3><span>Ascension VI</span></h3>",
            effectDescription: "<i>Unlock Supreme Generators. Also, ^0 money again. :)</i>",
            done() { return player.a.points.gte(6) },
            style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#540854',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #d400ff',
                        'border-color': '#d400ff'
                    }
                }
            },
        },
        6: {
            requirementDescription: "<h3><span>Ascension VII</span></h3>",
            effectDescription: "<i>The absolute limit. Remove the second ^0. </i>",
            done() { return player.a.points.gte(7) },
            style() {
                if (hasMilestone(this.layer, this.id)) {
                    return {
                        'background-color': '#543008',
                        'color': '#ffffff',
                        'box-shadow': '0px 0px 15px #ff8800',
                        'border-color': '#ff8800'
                    }
                }
            },
        },
    },
    branches: ['per'], 
    row: 6, 
    layerShown(){ return hasMilestone('p', 35) || hasMilestone('a', 0) || hasMilestone('univ',2)},
})