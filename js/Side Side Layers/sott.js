addLayer("sott", {
    name: "Secrets of the Tree",
    symbol: "?",
    position: 4,
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        antiChud: false,
        dialogStage: 0,
        dialogTimer: 0
    }},
    color: "#ff0000",
    nodeStyle: {
        background: "linear-gradient(#ff0000, #4a0000)",
        backgroundOrigin: "border-box",
        borderColor: "rgba(255,255,255,0.2)",
        color: "#fff"
    },
    resource: "secrets found", 
    row: "side",
    tooltip() { 
        return "Secrets of the Tree"
    },
    tabFormat: {
        "1-100": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#007b00", "border": "2px solid #007b00", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#007b00'>Difficulty 1-100</h3>"], "blank", ["achievements", [1]]] 
        },
        "101-200": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#aa8e00", "border": "2px solid #aa8e00", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#aa8e00'>Difficulty 101-200</h3>"], "blank", ["achievements", [2]]] 
        },
        "201-300": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#b76400", "border": "2px solid #b76400", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#b76400'>Difficulty 201-300</h3>"], "blank", ["achievements", [3]]] 
        },
        "301-400": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#640000", "border": "2px solid #640000", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#640000'>Difficulty 301-400</h3>"], "blank", ["achievements", [4]]] 
        },
        "401-500": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#a90055", "border": "2px solid #a90055", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#a90055'>Difficulty 401-500</h3>"], "blank", ["achievements", [5]]] 
        },
        "501-600": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#003d7f", "border": "2px solid #003d7f", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#003d7f'>Difficulty 501-600</h3>"], "blank", ["achievements", [6]]] 
        },
        "601-700": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#3e0049", "border": "2px solid #3e0049", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#3e0049'>Difficulty 601-700</h3>"], "blank", ["achievements", [7]]] 
        },
        "701-800": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#3f2a14", "border": "2px solid #3f2a14", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#3f2a14'>Difficulty 701-800</h3>"], "blank", ["achievements", [8]]] 
        },
        "801-900": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#232323", "border": "2px solid #232323", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#232323'>Difficulty 801-900</h3>"], "blank", ["achievements", [9]]] 
        },
        "901-990": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#b830d6", "border": "2px solid #b830d6", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#b830d6'>Difficulty 901-990</h3>"], "blank", ["achievements", [10]]] 
        },
        "991-999": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#00f3ff", "border": "2px solid #00f3ff", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#00f3ff'>Difficulty 991-999</h3>"], "blank", ["achievements", [11]]] 
        },
        "1,000": { 
            buttonStyle: { "background-color": "#181a1b", "color": "#7000cc", "border": "2px solid #7000cc", "font-weight": "bold" },
            content: [["display-text", "<h3 style='color:#7000cc'>Difficulty 1,000</h3>"], "blank", ["achievements", [12]]] 
        }
    },
    update(diff) {
        if (hasAchievement("sott", 121)) {
            player.sott.antiChud = true
        }

        if (player.sott.antiChud) {
            document.body.style.background = "#ffffff"
            
            let overlay = document.getElementById("chud-lock-overlay")
            if (!overlay) {
                overlay = document.createElement("div")
                overlay.id = "chud-lock-overlay"
                overlay.style.position = "fixed"
                overlay.style.top = "0"
                overlay.style.left = "0"
                overlay.style.width = "100vw"
                overlay.style.height = "100vh"
                overlay.style.background = "#ffffff"
                overlay.style.display = "flex"
                overlay.style.justifyContent = "center"
                overlay.style.alignItems = "center"
                overlay.style.zIndex = "10000000"
                
                let textEl = document.createElement("div")
                textEl.id = "chud-lock-text"
                textEl.style.fontSize = "2rem"
                textEl.style.fontFamily = "sans-serif"
                textEl.style.color = "#000000"
                textEl.style.fontWeight = "bold"
                textEl.style.textAlign = "center"
                
                overlay.appendChild(textEl)
                document.body.appendChild(overlay)
            }

            let lines = [
                "You tried to get Cookie-ing Around before it was created...",
                "Why do such thing? Why not have patience?",
                "I hope you regret your choice..",
                "This will be the last time you will see your save file.",
                "[Hard Resetting...]",
                "Progress reset. Have fun!",
            ]

            if (player.sott.dialogStage < lines.length) {
                document.getElementById("chud-lock-text").innerText = lines[player.sott.dialogStage]
                player.sott.dialogTimer += diff
                if (player.sott.dialogTimer >= 10) {
                    player.sott.dialogTimer = 0
                    player.sott.dialogStage++
                }
            }
            else {
                let currentOverlay = document.getElementById("chud-lock-overlay")
                if (currentOverlay) {
                    currentOverlay.remove()
                }
                player = null
                if (resetOptions) {
                    options = null
                    localStorage.clear()
                }
                save(true)
                window.location.reload()
            }
        }
    },
    achievementPopups: true,
    achievements: {
        11: { name: "Secrets of the Tree [1]", done() { return true }, goalTooltip() { return "Hint: no." }, doneTooltip() { return "Play the game." } },
        12: { name: "Logically Stupid [47]", done() { return false }, goalTooltip() { return "Hint: Try importing what you see." }, doneTooltip() { return "Import 'your save here'." } },
        13: { name: "Update is... soon? [71]", done() { return false }, goalTooltip() { return "Hint: What's the next update? (Hint+: 1.2)" }, doneTooltip() { return "Hard reset, but type 1.2 (the next update) instead of the current update." } },
        21: { name: "Out of Place [104]", done() { return player.sott.points.gte(1) }, goalTooltip() { return "Hint: Find a button that's not meant to be there." }, doneTooltip() { return "Find the 'Free Secret' button in the settings." } },
        22: { name: "🥗 [162]", done() { return false }, goalTooltip() { return "Hint: c2FsYWQ=, has to do with the settings." }, doneTooltip() { return "Import 'salad'." } },
        31: { name: "Really Out of Place [208]", done() { return player.sott.points.gte(2) }, goalTooltip() { return "Hint: Same as Out of Place, but a bit harder to find." }, doneTooltip() { return "Press the glitched button in the ??? tab in Extra. Linked with Out of Place [104], which means getting this also gives that secret." } },
        41: { name: "Endgaming [321]", done() { return player.univ.points.gte(2) }, goalTooltip() { return "Hint: Should be obvious." }, doneTooltip() { return "Reach the endgame. Probably the only secret that's not secret." } },
        111: { name: "Praised [993]", done() { return false }, goalTooltip() { return "Hint: Hard reset with the developer." }, doneTooltip() { return "Do the hard reset sequence and complete the gwa praising." } },
        112: { name: "Matrix [996]", done() { return false }, goalTooltip() { return "Hint: Hard reset with the <i>other</i> developer." }, doneTooltip() { return "Complete Bitshrub's Secret Trials." } },
        121: { name: "Cookie-ing Around [1,000]", done() { return false }, goalTooltip() { return "Hint: Start in CMG." }, doneTooltip() { return "..." } },

        1001: { name: "Logically Stupid [47]", done() { return hasAchievement('sott',12) }, goalTooltip() { return "this acts as a decoy" }, doneTooltip() { return "to give the popup" } },
        1002: { name: "Update is... soon? [71]", done() { return hasAchievement('sott',13) }, goalTooltip() { return "this acts as a decoy" }, doneTooltip() { return "to give the popup" } },
        1003: { name: "🥗 [162]", done() { return hasAchievement('sott',22) }, goalTooltip() { return "this acts as a decoy" }, doneTooltip() { return "to give the popup" } },
        1004: { name: "Praised? [993?]", done() { return player.sss.points.gte(1) }, goalTooltip() { return "this acts as a decoy" }, doneTooltip() { return "to give the popup" } },
        1005: { name: "pRaIsEd?? [339??]", done() { return player.sss.points.gte(1024) }, goalTooltip() { return "this acts as a decoy" }, doneTooltip() { return "to give the popup" } },
        1006: { name: "...", done() { return player.sss.points.gte(2000000) }, goalTooltip() { return "this acts as a decoy" }, doneTooltip() { return "to give the popup" } },
        1007: { name: "Praised [993]", done() { return hasAchievement('sott', 111) }, goalTooltip() { return "this acts as a decoy" }, doneTooltip() { return "to give the popup" } },
    }
})