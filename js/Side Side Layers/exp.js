addLayer("exp", {
    name: "experimental",
    symbol: "hmm",
    position: 10,
    row: "side",
    color: "#39ff14",
    tooltip() { return isExperimental() ? "you are now on v1.14" : "try out v1.14!" },
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        confirmStep: 0,
    }},
    nodeStyle() {
        return {
            "background": isExperimental() ? "radial-gradient(circle, #0d3306 40%, #1f7a0f 100%)" : "#141a14",
            "border": "3px solid #39ff14",
            "color": "#39ff14",
            "box-shadow": isExperimental() ? "0px 0px 18px #39ff14" : "none",
        }
    },
    layerShown() { return true },
    clickables: {
        11: {
            title() {
                if (isExperimental()) return "exit"
                let step = player.exp.confirmStep || 0
                if (step === 0) return "enable"
                if (step === 1) return "are you sure (1/3)"
                if (step === 2) return "might be buggy... (2/3)"
                return "good luck then! (3/3)"
            },
            display() {
                if (isExperimental()) return "go back to the main game"
                let step = player.exp.confirmStep || 0
                if (step === 0) return "preview v1.14"
                if (step === 1) return "this is reversable"
                if (step === 2) return "unfinished and unbalanced (maybe?)"
                return "go to experimental"
            },
            canClick() { return true },
            onClick() {
                if (isExperimental()) {
                    save(true)
                    localStorage.removeItem("tgt_experimental")
                    location.reload()
                    return
                }
                let step = (player.exp.confirmStep || 0) + 1
                if (step <= 3) {
                    player.exp.confirmStep = step
                } else {
                    player.exp.confirmStep = 0
                    save(true)
                    let baseId = player.id || (modInfo.name + "-" + modInfo.author).replace(/ /g, "-")
                    let mainRaw = localStorage.getItem(baseId)
                    let mainOpt = localStorage.getItem(baseId + "_options")
                    if (mainRaw) localStorage.setItem(baseId + "_exp", mainRaw)
                    if (mainOpt) localStorage.setItem(baseId + "_exp_options", mainOpt)
                    localStorage.setItem("tgt_experimental", "true")
                    location.reload()
                }
            },
            style() {
                let step = player.exp.confirmStep || 0
                return {
                    "width": "300px",
                    "min-height": "120px",
                    "background": isExperimental() ? "#331111" : (step > 0 ? "#2b2608" : "#0e290a"),
                    "border": "2px solid " + (isExperimental() ? "#ff4444" : (step > 0 ? "#ffd700" : "#39ff14")),
                    "color": "#ffffff",
                }
            },
        },
    },
    tabFormat: [
        ["display-text", "<h2 style='color:#39ff14;text-shadow:0 0 10px #39ff14;'>experimental mode</h2>"],
        ["display-text", function() {
            return isExperimental()
                ? "<span style='color:#39ff14;'><b>enabled!</b></span>"
                : "<span style='color:#cccccc;'>test v1.14 before it comes out as a stable update</span>"
        }],
        "blank",
        ["clickable", 11],
    ],
})