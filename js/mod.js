let modInfo = {
	name: "The Generator Tree",
	author: "thecoolcookie366",
	pointsName: "money",
	modFiles: [
		"layers.js",

		// Side Side Layers
		"Side Side Layers/bst1.js",
		"Side Side Layers/cmg.js",
		"Side Side Layers/exp.js",
		"Side Side Layers/inf.js",
		"Side Side Layers/ev200.js",
		"Side Side Layers/mas.js",
		"Side Side Layers/plv.js",
		"Side Side Layers/sott.js",
		"Side Side Layers/sss.js",
		"Side Side Layers/wrapped.js",

		// Prestige Layers
		"Prestige Layers/p.js",
		"Prestige Layers/a.js",
		"Prestige Layers/univ.js",

		// Generators
		"Generators/abs.js",
		"Generators/alr.js",
		"Generators/awf.js",
		"Generators/dec.js",
		"Generators/exc.js",
		"Generators/flw.js",
		"Generators/good.js",
		"Generators/med.js",
		"Generators/per.js",
		"Generators/sup.js",
		"Generators/terri.js",
		"Generators/ult.js",
		"Generators/hyp.js",
		"Generators/spr.js",
		"Generators/ins.js",
		"Generators/crz.js",
		"Generators/omg.js",
		"Generators/ast.js",
		"Generators/phn.js",
		"Generators/lud.js",
		"Generators/ill.js",
		"Generators/bsd.js",
		"Generators/ovc.js",
		"Generators/sig.js",
		"Generators/gtd.js",
		"Generators/pek.js",

		// Side Layers
		"Side Layers/chg.js",
		"Side Layers/dia.js",
		"Side Layers/drv.js",
		"Side Layers/elc.js",
		"Side Layers/lv.js",
		"Side Layers/mass.js",
		"Side Layers/pri.js",
		"Side Layers/qua.js",
		"Side Layers/rad.js",
		"Side Layers/snd.js",
		"Side Layers/ter.js",
		"Side Layers/xp.js",

		"tree.js"
	],
	discordName: "Cookie's Creations Server",
	discordLink: "https://discord.gg",
	initialStartPoints: new Decimal (10), 
	offlineLimit: 296280,  
}

let VERSION = {
	num: "1.13",
	name: "The \"Fixed It!\" Update",
}

let changelog = `<h1>Changelog:</h1><br>
	<br>
	<h3>Changelog Guide: vA.BC </h3><br>
	A = big update <br>
	B = medium update <br>
	C = small update <br>
	<br>
	<h2>v1.13</h2><br>
		- You can check the full update changelogs on galaxy!<br>
		<br>
	<h1>v1.1</h1><br>
		- Added Universes and challenges.<br>
		- Added Radiation.<br>
		- A bunch of other stuff... i forgor<br>
		<br>
	<h2>v1.03</h2><br>
		- The last 2 puzzle layers, which strangely don't have puzzles.<br>
		- Inflation goes crazy this update!<br>
		- Sorry, the update is short. I'll make something better in v1.1!<br>
		<br>
	<h3>v1.025</h3><br>
		- Added CMG. Have fun!<br>
		<br>
	<h2>v1.02</h2><br>
		- Added Primary and Secondary, 2/4 of the puzzles.<br>
		- Added 2 new generators, once again.<br>
		- Ascension. Enjoy!<br>
		- A lot more themes.<br>
		- A bunch of other things. So many I can't even count them all.<br>
		<br>
	<h2>v1.01</h2><br>
		- Added XP and Levels.<br>
		- Added 2 new generators.<br>
		- A bunch of other stuff.<br>
		<br>
	<h1>v1.00</h1><br>
		- I made this game... hi<br>
		<br>`

let winText = `<i>You prestiged your way to the end! Now... how about you wait for the next update?</i>`

var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)
}

function canGenPoints(){
	return true
}

function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)

	let gain = new Decimal(0)
	if (hasMilestone('p', 0)) gain = gain.add(1)
	gain = gain.add(player.terri.points.pow(0.5))
    if (hasUpgrade('terri', 11)) gain = gain.mul(2)
	if (hasUpgrade('terri', 12)) gain = gain.mul(3)
	if (hasUpgrade('terri', 13)) gain = gain.mul(4)
	if (hasUpgrade('terri', 14)) gain = gain.mul(5)
	if (hasUpgrade('terri', 21)) gain = gain.mul(6)
	if (hasUpgrade('terri', 22)) gain = gain.mul(7)
	if (hasUpgrade('terri', 23)) gain = gain.mul(8)
	if (hasUpgrade('terri', 24)) gain = gain.mul(9)
	if (hasUpgrade('terri', 31)) gain = gain.mul(10)
	if (hasUpgrade('terri', 32)) gain = gain.mul(11)
	if (hasUpgrade('terri', 33)) gain = gain.mul(12)
	if (hasUpgrade('terri', 34)) gain = gain.mul(13)
	if (hasUpgrade('terri', 41)) gain = gain.mul(14)
	if (hasUpgrade('terri', 42)) gain = gain.mul(15)
	if (hasUpgrade('terri', 43)) gain = gain.mul(16)
	if (hasUpgrade('terri', 44)) gain = gain.mul(170)
	if (hasUpgrade('terri', 51)) gain = gain.mul(2500)
	if (hasUpgrade('terri', 52)) gain = gain.mul(25000)
	if (hasUpgrade('terri', 53)) gain = gain.mul(2.5e6)
	if (hasUpgrade('awf', 11)) gain = gain.mul(25)
	if (hasUpgrade('awf', 12)) gain = gain.mul(50)
	if (hasUpgrade('awf', 13)) gain = gain.mul(75)
	if (hasUpgrade('awf', 14)) gain = gain.mul(100)
	if (hasUpgrade('awf', 21)) gain = gain.mul(1e7)
	if (hasUpgrade('awf', 31)) gain = gain.mul(100)
	if (hasUpgrade('awf', 34)) gain = gain.mul(1e10)
	if (hasUpgrade('awf', 41)) gain = gain.mul(10)
	if (hasUpgrade('awf', 42)) gain = gain.mul("1e10")
	if (hasUpgrade('awf', 43)) gain = gain.mul("1e100")
	if (hasUpgrade('awf', 44)) gain = gain.mul("1e10000")
	if (hasUpgrade('med', 11)) gain = gain.mul(100)
	if (hasUpgrade('med', 12)) gain = gain.mul(1000)
	if (hasUpgrade('med', 13)) gain = gain.mul(1e8)
	if (hasUpgrade('alr', 11)) gain = gain.mul(12345)
	if (hasUpgrade('dia', 11)) gain = gain.mul(42)
	if (hasUpgrade('dia', 12)) gain = gain.mul(4.2)
	if (hasUpgrade('xp', 11)) gain = gain.mul(12.1212)
	if (hasUpgrade('xp', 12)) gain = gain.mul(225)
	if (hasUpgrade('xp', 13)) gain = gain.mul(550)
	if (hasUpgrade('xp', 14)) gain = gain.mul(1e45)
	if (hasMilestone('p', 7)) gain = gain.mul(10)
	if (hasMilestone('p', 10)) gain = gain.mul(3.333)
	if (hasMilestone('p', 13)) gain = gain.mul(1.00001)
	gain = gain.mul(player.awf.points.add(1))
	if (hasMilestone('p', 6)) gain = gain.mul(player.med.points.add(1).mul(player.points.pow(0.01)))
	if (hasMilestone('p', 10)) gain = gain.mul(player.alr.points.add(1).mul(player.points.pow(0.05)))
	if (hasMilestone('p', 19)) gain = gain.mul(player.alr.points.add(1).mul(player.points.pow(0.1)))
	if (hasMilestone('p', 29)) gain = gain.mul(player.good.points.add(1).mul(player.points.pow(0.2)))
	gain = gain.mul(player.dia.points.add(1).pow(2.5))
	if (hasMilestone('xp', 2)) gain = gain.mul(player.xp.points.add(1).pow(0.2))
	else if (hasMilestone('xp', 0)) gain = gain.mul(player.xp.points.add(1).pow(0.02))
	if (hasMilestone('lv', 1)) gain = gain.mul(10)
	if (hasAchievement('plv', 11)) gain = gain.mul(25)
	if (tmp.pri && tmp.pri.effect) gain = gain.mul(tmp.pri.effect)
	if (hasMilestone('snd', 0)) gain = gain.mul("2.22e22222")
	if (hasUpgrade('per', 42)) gain = gain.pow("1.001")
	if (hasUpgrade('per', 21)) gain = gain.pow("1.0025")
	if (hasUpgrade('per', 33)) gain = gain.pow("1.005")
	if (hasUpgrade('per', 43)) gain = gain.pow("1.01")
	if (hasAchievement('plv', 12)) gain = gain.pow("1.011")
	if (hasMilestone('terri', 1)) gain = gain.pow("1.025")
	if (hasUpgrade('per', 11)) gain = gain.pow("1.025")
	if (hasMilestone('awf', 1)) gain = gain.pow("1.05")
	if (hasUpgrade('med', 24)) gain = gain.pow("1.1")
	if (hasUpgrade('per', 12)) gain = gain.pow("1.2")
	if (hasMilestone('terri', 0)) gain = gain.pow("1.25")
	if (hasUpgrade('med', 23)) gain = gain.pow("1.5")
	if (hasUpgrade('per', 34)) gain = gain.pow("2")
	if (hasMilestone('a', 0) && player.p.points.lte("1e1000")) gain = gain.pow("2")
	if (hasUpgrade('per', 13)) gain = gain.pow("3")
	if (hasUpgrade('per', 22)) gain = gain.pow("4")
	if (hasMilestone('p', 35)) gain = gain.pow("1e6")
	if (hasMilestone('a', 0) && player.p.points.gte("1e1000")) gain = gain.pow("1e303")
	if (hasUpgrade('exc', 12)) gain = gain.pow("1e25000")
	if (hasUpgrade('ter', 21)) gain = gain.pow("1e1e6")
	if (hasUpgrade('per', 44)) gain = gain.pow(upgradeEffect('per', 44))
	if (hasUpgrade('qua', 11)) gain = gain.tetrate("1.000000000000001")
	if (hasMilestone('a', 3) && !hasUpgrade('flw',31)) gain = gain.pow("0")
	if (hasUpgrade('flw', 11)) gain = gain.add("1")
	if (hasUpgrade('flw', 12)) gain = gain.mul("25")
	if (hasUpgrade('flw', 13)) gain = gain.mul("1e6")
	if (hasUpgrade('flw', 14)) gain = gain.pow(upgradeEffect('flw', 14))
	if (hasUpgrade('flw', 21)) gain = gain.pow("27953")
	if (hasUpgrade('flw', 31)) gain = gain.pow("1e9.2e18")
	if (hasMilestone('a', 5) && !hasMilestone('a', 6)) gain = gain.pow("0")
	if (hasUpgrade('sup', 11)) gain = gain.mul("1e500000000")
	if (hasUpgrade('sup', 12)) gain = gain.tetrate("5")
	if (hasUpgrade('sup', 14) && player.points.layer) gain = gain.tetrate(player.points.layer)
	let applySoftcaps = !hasUpgrade('per', 14) || (hasUpgrade('per', 14) && player.points.gte("1e1e2e5") && !player.ter.points.gte(3.4e38))
	if (applySoftcaps) {
		let cap = new Decimal("1e1e9")
		if (gain.gte(cap)) {
			gain = cap.times(gain.div(cap).sqrt())
		}
		let cap2 = new Decimal("1e1e33")
		if (gain.gte(cap2)) {
			gain = cap2.times(gain.div(cap2).root(10))
		}
		let cap3 = new Decimal("1e1.796e308")
		if (gain.gte(cap3)) {
			gain = cap3.times(gain.div(cap3).log10().add(1))
		}
		if (hasUpgrade('per', 14) && player.points.gte("1e1e2e5")) {
			return new Decimal(0)
		}
	}
	if (!hasUpgrade('sup', 13)) {
		let hardcapValue = new Decimal("(e^6)2") 
		if (player.points.gte(hardcapValue)) {
			return new Decimal(0)
		}
		gain = gain.min(hardcapValue.sub(player.points).max(0))
	}
	let trueHardcapValue = new Decimal("(e^1e15)2")
	if (player.points.gte(trueHardcapValue)) {
		return new Decimal(0)
	}
	gain = gain.min(trueHardcapValue.sub(player.points).max(0))
	if (hasMilestone('univ', 1) && !hasChallenge('univ', 11) && (player.univ.challenges["21"] < 5)) gain = new Decimal("0")
	if (hasChallenge('univ', 11)) gain = Number(player.univ.challenges["21"] || 0) < 5 ? new Decimal("1") : gain.add(1)
	if (player['univ'].challenges[11] >= 2) gain = gain.mul(10)
	if (inChallenge('univ', 11)) {
		let comps = player['univ'].challenges[11] || 0
		if (comps == 0) gain = new Decimal("0.01")
		else if (comps == 1) gain = new Decimal("0.001")
		else if (comps > 1) gain = new Decimal("0")
	}
	if (inChallenge('univ', 12)) {
		let basePoints = player.points.gt(0) ? player.points : new Decimal(2)
		gain = basePoints
    	if (gain.gt("1e1e9")) gain = new Decimal("1e1e9")
	}
	if (hasUpgrade('abs', 11)) gain = gain.mul(2)
	if (hasUpgrade('abs', 13)) {
		let completions = player.univ.challenges[22] || 0
		gain = gain.mul(Decimal.pow(3, completions))
	}
	if (hasUpgrade('abs', 14)) {
		let completions = player.univ.challenges[22] || 0
		gain = gain.mul(Decimal.pow(5, completions))
	}
	if (hasUpgrade('abs', 21)) {
		let completions = player.univ.challenges[22] || 0
		gain = gain.mul(Decimal.pow(10, completions))
	}
	let infComps = player['univ'].challenges[31] || 0
	if (infComps > 0) {
		gain = gain.mul(Decimal.pow(10, infComps))
	}
	if (inChallenge('univ', 21)) {
		let completions = player['univ'].challenges[21] || 0
		if (completions == 0) gain = gain.pow(0.5)
		else if (completions == 1) gain = gain.pow(0.25)
		else if (completions == 2) gain = gain.pow(0.125)
		else if (completions == 3) gain = gain.pow(0.0625)
		else if (completions == 4) gain = gain.pow(0)
	}
	if (hasChallenge('univ', 21)) {
		let corruptComps = player['univ'].challenges[21] || 0
		if (corruptComps == 1) gain = gain.pow(1.025)
		else if (corruptComps == 2) gain = gain.pow(1.05)
		else if (corruptComps == 3) gain = gain.pow(1.1)
		else if (corruptComps >= 4) gain = gain.pow(1.2)
	}
	if (inChallenge('univ', 22)) {
		let completions = player['univ'].challenges[22] || 0
		let maxCap = new Decimal(1000).mul(Decimal.pow(1000, completions))
		if (hasUpgrade('abs', 22)) {
			let boostCompletions = player.univ.challenges[21] || 1
			maxCap = maxCap.mul(Decimal.pow(2500, boostCompletions))
		}
		if (hasUpgrade('abs', 23)) {
			let boosterCompletions = player.univ.challenges[21] || 1
			maxCap = maxCap.mul(Decimal.pow(25000, boosterCompletions))
		}
		if (hasUpgrade('abs', 24)) {
			let boostererCompletions = player.univ.challenges[21] || 1
			maxCap = maxCap.mul(Decimal.pow(250000, boostererCompletions))
		}
		if (hasUpgrade('abs', 31)) {
			maxCap = maxCap.mul(1e10)
		}
		if (hasUpgrade('abs', 32)) {
			maxCap = maxCap.mul(1e10)
		}
		if (hasUpgrade('abs', 33)) {
			maxCap = maxCap.mul(1e10)
		}
		if (hasUpgrade('abs', 34)) {
			maxCap = maxCap.mul(1e20)
		}
		if (hasUpgrade('abs', 41)) {
			maxCap = maxCap.mul(1e30)
		}
		if (hasUpgrade('abs', 42)) {
			maxCap = maxCap.mul(1e100)
		}
		if (hasUpgrade('abs', 43)) {
			maxCap = maxCap.mul("1e1000")
		}
		if (hasUpgrade('abs', 44)) {
			maxCap = maxCap.mul("1e10000")
		}
		if (hasUpgrade('abs', 51)) {
			maxCap = maxCap.mul("1e10000000")
		}
		if ((player.univ.challenges && player.univ.challenges[11]) >= 3) {
            maxCap = maxCap.pow(12)
        }
		if (hasUpgrade('abs', 52)) {
			maxCap = maxCap.pow("50")
		}
		if (hasUpgrade('abs', 43)) {
			gain = maxCap
		}
		else {
			let basePoints = player.points.gt(0) ? player.points : new Decimal(1.01)
			gain = basePoints
			if (gain.gt(maxCap)) gain = maxCap
		}
	}
	if (inChallenge('univ', 32)) {
		gain = gain.sqrt()
		let currentComps = player['univ'].challenges[32] || 0
		if (currentComps == 1) gain = gain.sqrt().sqrt()
		else if (currentComps > 1) gain = gain.sqrt().sqrt().sqrt()
	}
	if (player.rad) {
		if (player.rad.overloadtimer > 0) {
			gain = gain.pow(0.001)
		}
		else {
			gain = gain.pow(tmp.rad.effect)
		}
	}
	if ((hasMilestone('univ', 2)) && (!hasMilestone("mass", 32))) gain = new Decimal("0")
	if (!hasMilestone("univ", 3)) {
		if (hasUpgrade('ult', 11)) gain = gain.add(0.01)
		if (hasMilestone('mass', 0)) gain = gain.add(0.09)
		if (hasMilestone('mass', 1)) gain = gain.add(0.9)
		if (hasMilestone('mass', 2)) gain = gain.mul(player.mass.points.add(1).log10().add(1).max(1))
		if (hasMilestone('mass', 3)) gain = gain.mul(Decimal.pow(2, getBuyableAmount('mass', 11)))
		if (hasMilestone('mass', 4)) gain = gain.mul(Decimal.pow(3, getBuyableAmount('mass', 12)))
		if (hasMilestone('mass', 5)) gain = gain.mul(Decimal.pow(5, getBuyableAmount('mass', 13)))
		if (hasMilestone('mass', 6)) gain = gain.mul(Decimal.pow(7, getBuyableAmount('mass', 21)))
		if (hasMilestone('mass', 7)) gain = gain.mul(Decimal.pow(11, getBuyableAmount('mass', 22)))
		if (hasMilestone('mass', 8)) gain = gain.mul(Decimal.pow(13, getBuyableAmount('mass', 23)))
		if (hasMilestone('mass', 10)) gain = gain.mul(Decimal.pow(1.1, player.mass.rank))
		if (hasMilestone('mass', 11)) gain = gain.mul(Decimal.pow(100, player.mass.tier))
		if (hasMilestone('mass', 12)) gain = gain.mul(Decimal.pow(229, getBuyableAmount('mass', 31)))
		if (hasMilestone('mass', 14)) gain = gain.mul(Decimal.pow(1583, getBuyableAmount('mass', 32)))
		if (hasMilestone('mass', 15)) gain = gain.mul(Decimal.pow(10177, getBuyableAmount('mass', 33)))
		if (hasMilestone('mass', 17)) gain = gain.mul(Decimal.pow(62189, getBuyableAmount('mass', 41)))
		if (hasMilestone('mass', 18)) gain = gain.mul("1e20")
		if (hasMilestone('mass', 20)) gain = gain.mul(Decimal.pow(252233, getBuyableAmount('mass', 42)))
		if (hasMilestone('mass', 21)) gain = gain.mul("1e50")
		if (hasMilestone('mass', 22)) gain = gain.mul(Decimal.pow(1632899, getBuyableAmount('mass', 43)))
		if (hasMilestone('mass', 23)) gain = gain.mul("1e111")
		if (hasMilestone('mass', 25)) gain = gain.add(0.99)
		if (hasMilestone('mass', 25)) gain = gain.pow(2)
	}
	if (hasUpgrade("terri", 63)) gain = gain.times(player.terri.points.max(1))
	if ((hasMilestone('terri', 0)) && (hasUpgrade("terri", 71)) && (hasMilestone("univ", 2))) gain = gain.pow("1.25")
	if ((hasMilestone('awf', 1)) && (hasUpgrade("terri", 71)) && (hasMilestone("univ", 2))) gain = gain.pow("1.05")
	if (hasUpgrade("terri", 73)) gain = gain.times(player.points.max(2).log(2))
	if (hasUpgrade("terri", 73)) gain = gain.times("1e308")
	if ((hasMilestone("terri", 4))) gain = gain.pow(10)
	if ((hasMilestone("mass", 31)) && (!hasMilestone("univ", 3))) gain = gain.pow(2)
	if (hasMilestone('univ', 3)) {
		if (!isExperimental()) return new Decimal(0)
		gain = new Decimal("0.001")
		if (hasUpgrade('hyp', 14)) gain = gain.times(upgradeEffect('hyp', 14).mult)
		if (hasUpgrade('chg', 24)) gain = gain.times(upgradeEffect('chg', 24))
	}
	return gain
}

function addedPlayerData() { 
	return {
		antiChud: false,
		dialogStage: 0,
		dialogTimer: 0
	}
}

function upgradeFactorial(numberOfUpgrades) {
	let gain = new Decimal(1)
	for (i=1; i<=numberOfUpgrades; i++) {gain = gain.times(i)}
	return gain
}
var displayThings = [
    function() {
        let noticeText = []

        if (!hasUpgrade('per', 14) || (hasUpgrade('per', 14) && player.points.gte("1e1e2e5") && !player.ter.points.gte(3.4e38))) {
            if (player.points.gte("1e1e9")) {
                noticeText.push("<span style='color: #ff7f7f; font-weight: bold; font-size: 14px;'>Softcap: Money gain square rooted past e1e9 money!</span>")
            }
            if (player.points.gte("1e1e33")) {
                noticeText.push("<span style='color: #ff4c4c; font-weight: bold; font-size: 14px;'>Softcap²: Money gain tenth rooted past e1e33 money!</span>")
            }
            if (player.points.gte("1e1.796e308")) {
                noticeText.push("<span style='color: #ff1111; font-weight: bold; font-size: 14px;'>Softcap³: Money gain is heavily rooted past e1.796e308 money!</span>")
            }
			if (hasUpgrade('per', 14) && player.points.gte("1e1e2e5")) {
                noticeText.push("<span style='color: #b70202; font-weight: bold; font-size: 14px;'>Hardcap?: Nuh uh, you won't get more than e1e200,000 money until you do something!</span>")
            }
        }

		if (!hasUpgrade('sup', 13)) {
			if (player.points.gte("(e^6)2")) {
				noticeText.push("<span style='color: #ca0aff; font-weight: bold; font-size: 14px;'>Hardcap: The physics of this universe cap you at 2.471F6 money!</span>")
			}
		}

		if (player.points.gte("(e^1e15)2")) {
			noticeText.push("<span style='color: #0a1aff; font-weight: bold; font-size: 14px;'>True Hardcap: The universe is breaking past F1e15 money...</span>")
		}

        return noticeText.join("<br>")
    }
]

function isEndgame() {
	return player.univ.points.gte(4)
}

var backgroundStyle = function() {
    if (typeof options !== "undefined" && (options.trueDisableBackground === true || options.trueDisableBackground === "true")) {
        return {
            "background": "#07080f"
        }
    }

    let uniPoints = 0
    if (typeof player !== "undefined" && player.univ && player.univ.points) {
        uniPoints = Math.min(Number(player.univ.points), 10)
    }

    if (uniPoints > 0 && typeof options !== "undefined" && options.uniBackgrounds) {
        if (options.chosenUniBackground !== undefined) {
            uniPoints = Number(options.chosenUniBackground)
        } else {
            uniPoints = 1
        }
    }

    if (uniPoints === 0) {
        return {
            "background": "#07080f"
        }
    }

    if (!document.getElementById("universe-shapes-keyframes")) {
        let style = document.createElement("style")
        style.id = "universe-shapes-keyframes"
        style.innerHTML = `
            @keyframes starryRainbowAnimation {
                0% { background-position: 0% 4%, 0% 0%, 0% 0%, 0% 0%, 0% 0% }
                50% { background-position: 100% 97%, 20px -50px, -30px 40px, 40px -10px, 0% 0% }
                100% { background-position: 0% 4%, 0% 0%, 0% 0%, 0% 0%, 0% 0% }
            }
            @keyframes gridShiftAnimation {
                0% { background-position: 0px 0px, 0px 0px, 0% 0% }
                100% { background-position: 40px 40px, 40px 40px, 0% 0% }
            }
            @keyframes timewallSlowdown {
                0% { background-position: 0% 0%, 0% 0% }
                50% { background-position: 50px 100px, -50px -100px }
                100% { background-position: 0% 0%, 0% 0% }
            }
            @keyframes fastAnimation {
                0% { background-position: 0px 0px, 0px 0px, 0% 0% }
                100% { background-position: 300px 600px, -30px 300px, 0% 0% }
            }
            @keyframes glitchAnimation {
                0% { filter: hue-rotate(0deg) contrast(1); background-size: 20px 20px, 1200% 1200% }
                50% { filter: hue-rotate(180deg) contrast(1.6); background-size: 45px 5px, 1200% 1200% }
                100% { filter: hue-rotate(360deg) contrast(1); background-size: 20px 20px, 1200% 1200% }
            }
        `
        document.head.appendChild(style)
    }

    if (uniPoints === 1) {
        return {
            "background": `
                linear-gradient(90deg, #ffffff 2px, transparent 2px) no-repeat,
                linear-gradient(90deg, #fef08a 3px, transparent 3px) no-repeat,
                linear-gradient(124deg, #07080f, #16a34a)
            `,
            "background-size": "3px 3px, 4px 4px, 1200% 1200%",
            "animation": "starryRainbowAnimation 30s ease infinite"
        }
    }

    if (uniPoints === 2) {
        return {
            "background": `
                linear-gradient(90deg, #374151 4px, transparent 4px),
                linear-gradient(0deg, #374151 4px, transparent 4px),
                linear-gradient(136deg, #0c0d14, #1f2937)
            `,
            "background-size": "40px 40px, 40px 40px, 1200% 1200%",
            "animation": "gridShiftAnimation 25s linear infinite"
        }
    }

    if (uniPoints === 3) {
        return {
            "background": `
                linear-gradient(45deg, #eab308 6px, transparent 6px) no-repeat,
                linear-gradient(-45deg, #ffffff 4px, transparent 4px) no-repeat,
                linear-gradient(148deg, #051622, #ca8a04)
            `,
            "background-size": "30px 30px, 25px 25px, 1200% 1200%",
            "animation": "starryRainbowAnimation 12s linear infinite"
        }
    }

    if (uniPoints === 4) {
        return {
            "background": `
                repeating-linear-gradient(90deg, transparent, transparent 48px, #3b82f6 48px, #3b82f6 50px),
                linear-gradient(160deg, #0f172a, #1d4ed8)
            `,
            "background-size": "100% 100%, 1200% 1200%",
            "animation": "timewallSlowdown 80s ease-in-out infinite"
        }
    }

    if (uniPoints === 5) {
        return {
            "background": `
                repeating-linear-gradient(45deg, rgba(239, 68, 68, 0.15) 0px, rgba(239, 68, 68, 0.15) 10px, transparent 10px, transparent 20px),
                linear-gradient(90deg, #ffffff 4px, transparent 4px) no-repeat,
                linear-gradient(172deg, #1e1b4b, #991b1b)
            `,
            "background-size": "100% 100%, 8px 8px, 1200% 1200%",
            "animation": "fastAnimation 1.5s linear infinite"
        }
    }

    if (uniPoints === 6) {
        return {
            "background": `
                linear-gradient(90deg, #7f1d1d 8px, transparent 8px),
                linear-gradient(184deg, #1c1917, #560bad)
            `,
            "background-size": "20px 20px, 1200% 1200%",
            "animation": "glitchAnimation 0.8s steps(4) infinite"
        }
    }

    if (uniPoints === 7) {
        return {
            "background": `
                linear-gradient(90deg, #a855f7 2px, transparent 2px),
                linear-gradient(0deg, #c084fc 2px, transparent 2px),
                linear-gradient(196deg, #090d16, #581c87)
            `,
            "background-size": "50px 50px, 50px 50px, 1200% 1200%",
            "animation": "gridShiftAnimation 15s linear infinite"
        }
    }

    if (uniPoints === 8) {
        return {
            "background": `
                linear-gradient(90deg, #1e293b 1px, transparent 1px) no-repeat,
                linear-gradient(208deg, #020617, #000000)
            `,
            "background-size": "200px 200px, 1200% 1200%",
            "animation": "starryRainbowAnimation 90s ease infinite"
        }
    }

    if (uniPoints === 9) {
        return {
            "background": `
                linear-gradient(45deg, #b45309 8px, transparent 8px) no-repeat,
                linear-gradient(135deg, #f59e0b 5px, transparent 5px) no-repeat,
                linear-gradient(220deg, #1c1917, #451a03)
            `,
            "background-size": "40px 40px, 60px 60px, 1200% 1200%",
            "animation": "starryRainbowAnimation 25s ease infinite"
        }
    }

    if (uniPoints === 10) {
        return {
            "background": `
                repeating-linear-gradient(0deg, #450a0a 0px, #450a0a 2px, transparent 2px, transparent 10px),
                linear-gradient(232deg, #000000, #310404)
            `,
            "background-size": "100% 100%, 1200% 1200%",
            "animation": "glitchAnimation 0.1s linear infinite"
        }
    }

    return { "background": "#07080f" }
}

function maxTickLength() {
	return(86400) 
}

function fixOldSave(oldVersion){
}

const MUSIC_TRACKS = [
	{ id: "bgm2", name: "Actual Good Music (bitshrub0)", src: "resources/bgm2.mp3" },
	{ id: "bgm1", name: "my bad music lol (thecoolcookie366)", src: "resources/bgm.mp3" }
]

let currentTrackSrc = "resources/bgm2.mp3"
let bgm = new Audio(currentTrackSrc)
bgm.loop = true

function getSelectedTrack() {
	let trackId = options.musicTrack || "bgm2"
	return MUSIC_TRACKS.find(t => t.id === trackId) || MUSIC_TRACKS[0]
}

function updateMusic() {
	let track = getSelectedTrack()
	if (currentTrackSrc !== track.src) {
		currentTrackSrc = track.src
		bgm.src = track.src
		bgm.load()
	}

	let vol = (options.musicVolume !== undefined ? options.musicVolume : 50) / 100
	bgm.volume = vol

	if (options.music) {
		if (bgm.paused) bgm.play().catch(() => {})
	} else {
		bgm.pause()
	}
}

function openMusicSelector() {
	document.getElementById("music-select-modal").style.display = "flex"
}

function closeMusicModals() {
	document.getElementById("music-select-modal").style.display = "none"
	document.getElementById("bgm1-confirm-modal").style.display = "none"
}

function selectMusicTrack(trackId) {
	options.musicTrack = trackId
	if (typeof saveOptions === "function") saveOptions()
	updateMusic()
	closeMusicModals()
}

function promptBgm1Confirm() {
	document.getElementById("music-select-modal").style.display = "none"
	document.getElementById("bgm1-confirm-modal").style.display = "flex"
}

function confirmBgm1(choice) {
	if (choice) {
		selectMusicTrack("bgm1")
	} else {
		document.getElementById("bgm1-confirm-modal").style.display = "none"
		document.getElementById("music-select-modal").style.display = "flex"
	}
}

function cycleMusicVolume() {
	const levels = [100, 75, 50, 25, 0]
	let current = options.musicVolume !== undefined ? options.musicVolume : 50
	let nextIndex = (levels.indexOf(current) + 1) % levels.length
	options.musicVolume = levels[nextIndex]
	if (typeof saveOptions === "function") saveOptions()
	updateMusic()
}

document.addEventListener("click", () => {
	if (options.music && bgm.paused) {
		updateMusic()
	}
})

function toggleMusicWithConfirm() {
	if (!options.music) {
		document.getElementById("music-confirm-modal").style.display = "flex"
	} else {
		toggleOpt('music')
		updateMusic()
	}
}

function confirmMusicEnable(choice) {
	document.getElementById("music-confirm-modal").style.display = "none"
	if (choice) {
		toggleOpt('music')
		updateMusic()
	}
}

function getUniverseCountdown(universeNum, isoDateString) {
	const target = new Date(isoDateString).getTime()
	const now = Date.now()
	const diff = target - now

	if (diff <= 0) {
		return `<b style='color: #4da6ff;'>Universe ${universeNum} is out! Refresh to update! And, well, give it a minute or two.</b>`
	}

	const days = Math.floor(diff / (1000 * 60 * 60 * 24))
	const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
	const minutes = Math.floor((diff / (1000 * 60)) % 60)
	const seconds = Math.floor((diff / 1000) % 60)

	return `Not yet. Universe ${universeNum} releases in <b>${days}d ${hours}h ${minutes}m ${seconds}s.</b>`
}

