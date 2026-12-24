addLayer("wrapped", {
    name: "2026 wrapped",
    symbol: "🎄",
    position: 9,
    row: "side",
    color: "#1db954",
    tooltip: "2026 wrapped",
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        slide: 0,
        started: false,
        snapUniv: 0,
        snapUnivText: "",
        snapTime: "",
        snapTimeText: "",
        snapNote: "",
        snapNoteText: "",
        snapType: "",
    }},
    nodeStyle() {
        return {
            "background": "linear-gradient(135deg, #1db954 0%, #ff007f 50%, #ffbe0b 100%)",
            "border": "3px solid #ffffff",
            "color": "#ffffff",
            "box-shadow": "0px 0px 18px rgba(29, 185, 84, 0.75)",
            "text-shadow": "0px 1px 3px rgba(0, 0, 0, 0.85)",
        }
    },
    layerShown() {
        return !isExperimental() && Date.now() <= Date.UTC(2027, 0, 15, 23, 59, 59)
    },
    captureSnapshot() {
        let univCount = 0
        if (player.univ && player.univ.points) {
            univCount = Math.min(3, Math.max(0, new Decimal(player.univ.points).toNumber()))
        } else if (player.univ && Array.isArray(player.univ.milestones)) {
            if (hasMilestone('univ', 3)) univCount = 3
            else if (hasMilestone('univ', 2)) univCount = 2
            else if (hasMilestone('univ', 1)) univCount = 1
        }

        let univText = "that's below average."
        if (univCount === 1) univText = "that's average for most people!"
        else if (univCount === 2) univText = "did you survive the chaos by bitshrub?"
        else if (univCount >= 3) univText = "that's as much as the developer!"

        let secs = player.timePlayed || 0
        let days = secs / 86400
        let timeStr = formatTime(secs).toLowerCase()
        let timeText = "you barely started."
        if (days >= 30) timeText = "that's as much as the developer! damn, what is cookie doing in his free time"
        else if (days >= 7) timeText = "universe 3 takes this long"
        else if (days >= 1) timeText = "average. so damn average."

        let note = (typeof options !== "undefined" && options.notation) ? options.notation : "tmt"
        let noteLabel = "tmt's original"
        let noteText = "average. oh my god can i stop saying this"

        if (note === "blind") {
            noteLabel = "blind"
            if (univCount >= 3) {
                noteText = "either you somehow got there while blind or you turned blind on after entering u3"
            } else {
                noteText = "are you deaf too?"
            }
        } else if (note === "overcomplicated" || note === "overcomplicated_clean") {
            noteLabel = note === "overcomplicated" ? "overcomplicated maths" : "overcomplicated maths (no tags)"
            noteText = "math. you like math."
        } else if (note === "simplified" || note === "simplified_clean") {
            noteLabel = note === "simplified" ? "simplified maths" : "simplified maths (no tags)"
            noteText = "honestly, cookie likes this notation and you should use it too"
        }

        let playerType = "average person"
        if (note === "blind") playerType = "being that cannot see"
        else if (days >= 30 && univCount >= 3) playerType = "'thecoolcookie366'"
        else if (univCount >= 3) playerType = "patience waiter"
        else if (note.startsWith("overcomplicated")) playerType = "math enjoyer"
        else if (note.startsWith("simplified")) playerType = "peak notation finder"
        else if (days >= 7) playerType = "simple grinder"
        else if (univCount === 0 && days < 1) playerType = "brand new"

        player.wrapped.snapUniv = univCount
        player.wrapped.snapUnivText = univText
        player.wrapped.snapTime = timeStr
        player.wrapped.snapTimeText = timeText
        player.wrapped.snapNote = noteLabel
        player.wrapped.snapNoteText = noteText
        player.wrapped.snapType = playerType
    },

    clickables: {
        11: {
            title: "← previous",
            canClick() { return player.wrapped.started && (player.wrapped.slide || 0) > 0 },
            onClick() { player.wrapped.slide = Math.max(0, (player.wrapped.slide || 0) - 1) },
            style() { return { "width": "130px", "min-height": "48px", "text-transform": "lowercase" } },
        },
        12: {
            title: "next →",
            canClick() { return player.wrapped.started && (player.wrapped.slide || 0) < 4 },
            onClick() { player.wrapped.slide = Math.min(4, (player.wrapped.slide || 0) + 1) },
            style() { return { "width": "130px", "min-height": "48px", "text-transform": "lowercase" } },
        },
        13: {
            title: "let's get to it.",
            canClick() { return !player.wrapped.started },
            onClick() {
                layers.wrapped.captureSnapshot()
                player.wrapped.started = true
                player.wrapped.slide = 0
            },
            style() {
                return {
                    "width": "260px",
                    "min-height": "65px",
                    "background": "linear-gradient(135deg, #1db954, #ff007f)",
                    "border": "2px solid #ffffff",
                    "color": "#ffffff",
                    "text-transform": "lowercase",
                }
            },
        },
    },

    tabFormat: [
        ["display-text", function() {
            let cardCss = "width:420px;max-width:90vw;min-height:235px;padding:24px;border-radius:18px;margin:0 auto;box-shadow:0 0 25px rgba(0,0,0,0.75);display:flex;flex-direction:column;justify-content:center;align-items:center;text-transform:lowercase;"

            if (!player.wrapped.started || !player.wrapped.snapTime) {
                return `<div style="${cardCss}background:linear-gradient(135deg,#121212,#1db954);">
                    <span style="font-size:12px;letter-spacing:2px;color:#a7f3d0;">generator tree wrapped</span>
                    <h1 style="margin:10px 0;color:#ffffff;">what the hell? cookie can do this now?</h1>
                    <p style="font-size:14px;color:#e0ffe8;max-width:350px;">whenever you're ready, click the button below. you won't be able to go back!</p>
                </div>`
            }

            let slide = player.wrapped.slide || 0
            let w = player.wrapped

            if (slide === 0) {
                return `<div style="${cardCss}background:linear-gradient(135deg,#1db954,#0f172a);">
                    <span style="font-size:13px;letter-spacing:1px;color:#a7f3d0;">starting off...</span>
                    <h1 style="margin:12px 0;color:#ffbe0b;font-size:32px;">${w.snapUniv} universe${w.snapUniv === 1 ? "" : "s"}</h1>
                    <p style="font-size:15px;color:#ffffff;max-width:350px;">${w.snapUnivText}</p>
                </div>`
            }
            if (slide === 1) {
                return `<div style="${cardCss}background:linear-gradient(135deg,#3a0ca3,#7209b7);">
                    <span style="font-size:13px;letter-spacing:1px;color:#e0aaff;">along that, you also played for a while...</span>
                    <h1 style="margin:12px 0;color:#4cc9f0;font-size:30px;">${w.snapTime}</h1>
                    <p style="font-size:15px;color:#ffffff;max-width:350px;">${w.snapTimeText}</p>
                </div>`
            }
            if (slide === 2) {
                return `<div style="${cardCss}background:linear-gradient(135deg,#b5179e,#f72585);">
                    <span style="font-size:13px;letter-spacing:1px;color:#ffc2d1;">and what did you like reading?</span>
                    <h1 style="margin:12px 0;color:#ffbe0b;font-size:26px;">${w.snapNote}</h1>
                    <p style="font-size:15px;color:#ffffff;max-width:350px;">${w.snapNoteText}</p>
                </div>`
            }
            if (slide === 3) {
                return `<div style="${cardCss}background:linear-gradient(135deg,#d97706,#991b1b);">
                    <span style="font-size:13px;letter-spacing:1px;color:#fde68a;">ready for the final list?</span>
                    <h1 style="margin:12px 0;color:#fef08a;font-size:28px;">whenever you're ready...</h1>
                    <p style="font-size:13px;color:#fed7aa;opacity:0.9;">why are you reading this</p>
                </div>`
            }
            return `<div style="${cardCss}background:linear-gradient(135deg,#0f172a,#1e293b);border:2px solid #1db954;">
                <span style="font-size:12px;letter-spacing:2px;color:#1db954;">you are a...</span>
                <h1 style="margin:6px 0 12px 0;color:#ffd700;font-size:26px;">${w.snapType}</h1>
                <div style="text-align:left;font-size:14px;line-height:1.8;width:100%;max-width:350px;color:#ffffff;">
                    - <b>universes:</b> ${w.snapUniv}<br>
                    - <b>playtime:</b> ${w.snapTime}<br>
                    - <b>notation:</b> ${w.snapNote}
                </div>
            </div>`
        }],
        "blank",
        ["row", function() {
            if (!player.wrapped.started) return [["clickable", 13]]
            return [["clickable", 11], ["clickable", 12]]
        }],
    ],
})