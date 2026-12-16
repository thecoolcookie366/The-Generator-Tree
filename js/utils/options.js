// ************ Options ************

let options = {}

function getStartOptions() {
	return {
		autosave: true,
		msDisplay: "always",
		theme: "default",
		hqTree: true,
		offlineProd: true,
		hideChallenges: false,
		showStory: true,
		forceOneTab: true,
		oldStyle: false,
		forceTooltips: true,
		hideMilestonePopups: false,
		uniBackgrounds: false,
		trueDisableBackground: true,
		chosenUniBackground: 1,
		music: false,
		musicVolume: 50,
		musicExtra: false,
		musicTrack: "bgm2",
		notation: "tmt",
	}
}

function toggleOpt(name) {
	if (name == "oldStyle" && styleCooldown > 0)
		return;

	options[name] = !options[name];
	if (name == "hqTree")
		changeTreeQuality();
	if (name == "oldStyle")
		updateStyle();
}
var styleCooldown = 0;
function updateStyle() {
	styleCooldown = 1;
	let css = document.getElementById("styleStuff");
	css.href = options.oldStyle ? "oldStyle.css" : "style.css";
	needCanvasUpdate = true;
}
function changeTreeQuality() {
	var on = options.hqTree;
	document.body.style.setProperty('--hqProperty1', on ? "2px solid" : "4px solid");
	document.body.style.setProperty('--hqProperty2a', on ? "-4px -4px 4px rgba(0, 0, 0, 0.25) inset" : "-4px -4px 4px rgba(0, 0, 0, 0) inset");
	document.body.style.setProperty('--hqProperty2b', on ? "0px 0px 20px var(--background)" : "");
	document.body.style.setProperty('--hqProperty3', on ? "2px 2px 4px rgba(0, 0, 0, 0.25)" : "none");
}
function toggleAuto(toggle) {
	Vue.set(player[toggle[0]], [toggle[1]], !player[toggle[0]][toggle[1]]);
	needCanvasUpdate=true
}

const MS_DISPLAYS = ["ALL", "LAST, AUTO, INCOMPLETE", "AUTOMATION, INCOMPLETE", "INCOMPLETE", "NONE"];

const MS_SETTINGS = ["always", "last", "automation", "incomplete", "never"];

function adjustMSDisp() {
	options.msDisplay = MS_SETTINGS[(MS_SETTINGS.indexOf(options.msDisplay) + 1) % 5];
}
function milestoneShown(layer, id) {
	complete = player[layer].milestones.includes(id);
	auto = layers[layer].milestones[id].toggles;

	switch (options.msDisplay) {
		case "always":
			return true;
			break;
		case "last":
			return (auto) || !complete || player[layer].lastMilestone === id;
			break;
		case "automation":
			return (auto) || !complete;
			break;
		case "incomplete":
			return !complete;
			break;
		case "never":
			return false;
			break;
	}
	return false;
}

let formatOption = (opt) => opt ? 'ON' : 'OFF'

function openNotationPopup() {
	if (document.getElementById('notation-popup-overlay')) return;

	let overlay = document.createElement('div');
	overlay.id = 'notation-popup-overlay';
	overlay.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.75);display:flex;align-items:center;justify-content:center;z-index:99999;';

	let box = document.createElement('div');
	box.style.cssText = 'background:var(--background);border:3px solid var(--color);border-radius:15px;padding:24px;min-width:280px;max-width:90%;text-align:center;color:var(--color);font-family:inherit;box-shadow:0 0 25px rgba(0,0,0,0.8);';

	let title = document.createElement('h2');
	title.innerText = 'Select Notation';
	title.style.cssText = 'margin-top:0;margin-bottom:16px;';
	box.appendChild(title);

	const modes = [
		{ id: "tmt", label: "TMT's Original" },
		{ id: "overcomplicated", label: "Overcomplicated Maths" },
		{ id: "overcomplicated_clean", label: "Overcomplicated Maths (No Tags)" },
		{ id: "simplified", label: "Simplified Maths" },
		{ id: "simplified_clean", label: "Simplified Maths (No Tags)" },
		{ id: "blind", label: "Blind" },
	];

	modes.forEach(mode => {
		let btn = document.createElement('button');
		let active = (options.notation || 'tmt') === mode.id;
		btn.innerText = mode.label + (active ? ' (Active)' : '');
		btn.className = 'opt';
		btn.style.cssText = 'display:block;width:100%;margin:8px 0;padding:10px;cursor:pointer;font-size:15px;';
		if (active) {
			btn.style.borderColor = '#44ff44';
			btn.style.color = '#44ff44';
		}
		btn.onclick = function() {
			Vue.set(options, 'notation', mode.id);
			save();
			document.body.removeChild(overlay);
			openNotationPopup();
		};
		box.appendChild(btn);
	});

	let closeBtn = document.createElement('button');
	closeBtn.innerText = 'Close';
	closeBtn.className = 'opt';
	closeBtn.style.cssText = 'display:block;width:100%;margin-top:16px;padding:8px;cursor:pointer;border-color:#ff4444;color:#ff8888;';
	closeBtn.onclick = function() {
		document.body.removeChild(overlay);
	};
	box.appendChild(closeBtn);

	overlay.onclick = function(e) {
		if (e.target === overlay) document.body.removeChild(overlay);
	};

	overlay.appendChild(box);
	document.body.appendChild(overlay);
}
