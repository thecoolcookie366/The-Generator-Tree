const DISCORD_INVITE_CODE = "aUbDYX5Z3a"
let liveDiscordMembers = 200
let discordFetched = false

async function fetchDiscordMembers() {
    if (discordFetched || !DISCORD_INVITE_CODE) return
    discordFetched = true
    try {
        let apiPath = "/api/v9/invites/" + DISCORD_INVITE_CODE + "?with_counts=true"
        let res = await fetch("https://discord.com" + apiPath)
        if (!res.ok) return
        let data = await res.json()
        if (data && typeof data.approximate_member_count === "number") {
            liveDiscordMembers = Math.max(200, data.approximate_member_count)
        }
    } catch (e) {}
}

addLayer("ev200", {
    name: "some stupid event",
    symbol: "200",
    position: 8,
    row: "side",
    color: "#5865F2",
    tooltip() { return "the event for 200 members in tje discord but it actually works" },
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        confetti: new Decimal(0),
    }},
    nodeStyle() {
        return {
            "background": "linear-gradient(135deg, #5865F2 0%, #eb459e 50%, #ffd700 100%)",
            "border": "3px solid #ffffff",
            "color": "#ffffff",
            "box-shadow": "0px 0px 18px rgba(88, 101, 242, 0.8)",
        }
    },
    layerShown() {
        return Date.now() <= Date.UTC(2026, 11, 31, 23, 59, 59)
    },
    confettiGain() {
        let gain = new Decimal(1)
        if (hasUpgrade('ev200', 11)) gain = gain.times(3)
        if (hasUpgrade('ev200', 12)) gain = gain.times(3)
        return gain
    },
    update(diff) {
        if (!discordFetched) fetchDiscordMembers()
        if (layers.ev200.layerShown()) {
            player.ev200.confetti = player.ev200.confetti.add(tmp.ev200.confettiGain.times(diff))
        }
    },
    upgrades: {
        11: {
            title: "210 Members (how)",
            description: "x3 confetti.",
            cost: new Decimal(21000),
            currencyDisplayName: "confetti",
            currencyInternalName: "confetti",
            currencyLayer: "ev200",
            unlocked() { return liveDiscordMembers >= 210 },
        },
        12: {
            title: "220 Members (woah)",
            description: "x3 confetti. again.",
            cost: new Decimal(66000),
            currencyDisplayName: "confetti",
            currencyInternalName: "confetti",
            currencyLayer: "ev200",
            unlocked() { return liveDiscordMembers >= 220 },
        },
    },
    tabFormat: [
        "blank",
        ["display-text", function() {
            return "Discord Members: <b style='color:#5865F2;'>" + liveDiscordMembers + "</b>"
        }],
        ["display-text", function() {
            return "You have <h2 style='color:#eb459e;text-shadow:0 0 8px #eb459e;'>" + format(player.ev200.confetti) + "</h2> celebration confetti (+" + format(tmp.ev200.confettiGain) + "/s)"
        }],
        "blank",
        "upgrades",
    ],
})