function exponentialFormat(num, precision, mantissa = true) {
    let mode = (typeof options !== "undefined" && options.notation) ? options.notation : "tmt"
    let e = num.log10().floor()
    let m = num.div(Decimal.pow(10, e))
    if (m.toStringWithDecimalPlaces(precision) == 10) {
        m = decimalOne
        e = e.add(1)
    }
    e = (e.gte(1e9) ? format(e, 3) : (e.gte(10000) ? commaFormat(e, 0) : e.toStringWithDecimalPlaces(0)))
    if (mode === "tmt") {
        if (mantissa) return m.toStringWithDecimalPlaces(precision) + "e" + e
        return "e" + e
    }
    let tag = (mode === "overcomplicated" || mode === "simplified") ? " [e]" : ""
    if (mantissa)
        return m.toStringWithDecimalPlaces(precision) + "x10^" + e + tag
    else return "10^" + e + tag
}

function tetrationFormat(num, precision = 3) {
    let mode = (typeof options !== "undefined" && options.notation) ? options.notation : "tmt"
    let tag = (mode === "overcomplicated" || mode === "simplified") ? " [F]" : ""
    let slog = num.slog(10)
    if (slog.gte(1e6)) return pentationFormat(slog, precision)
    if (slog.gte(10000)) return "10^^" + format(slog, 2) + tag
    let height = slog.floor()
    let top = Decimal.pow(10, slog.sub(height))
    if (top.toStringWithDecimalPlaces(precision) == 10) {
        top = decimalOne
        height = height.add(1)
    }
    return top.toStringWithDecimalPlaces(precision) + "x10^^" + commaFormat(height, 0) + tag
}

function pentationFormat(slog, precision = 3) {
    let mode = (typeof options !== "undefined" && options.notation) ? options.notation : "tmt"
    let tag = (mode === "overcomplicated" || mode === "simplified") ? " [G]" : ""
    let sslog = slog.slog(10)
    if (mode === "simplified" || mode === "simplified_clean") {
        return "10^^^" + sslog.toStringWithDecimalPlaces(precision) + tag
    }
    if (sslog.gte(2.3)) return googologyFormat(sslog, 2)
    return "10^^^" + sslog.toStringWithDecimalPlaces(precision) + tag
}

function googologyFormat(sslog, precision = 2) {
    let mode = (typeof options !== "undefined" && options.notation) ? options.notation : "tmt"
    const tiers = [
        { tag: "H", fmt: n => "10^^^^" + n },
        { tag: "J", fmt: n => "10{" + n + "}" },
        { tag: "K", fmt: n => "10{{1}}" + n },
        { tag: "L", fmt: n => "10{{2}}" + n },
        { tag: "M", fmt: n => "10{{" + n + "}}10" },
        { tag: "N", fmt: n => "10{{{1}}}" + n },
        { tag: "O", fmt: n => "10{1, 2}" + n },
        { tag: "P", fmt: n => "10{1, 1, 2}" + n },
        { tag: "Q", fmt: n => "10{1, 1, ..., 1, 2}" + n },
        { tag: "R", fmt: n => "10{1[2]2}" + n },
        { tag: "S", fmt: n => "10{1[" + n + "]2}10" },
        { tag: "T", fmt: n => "10{1[1[2]2]2}" + n },
        { tag: "U", fmt: n => "10{1[1[" + n + "]2]2}10" },
        { tag: "V", fmt: n => "10{1 \\ 2}" + n },
        { tag: "W", fmt: n => "10{1 \\ \\ 2}" + n },
        { tag: "X", fmt: n => "10{1 \\ ^" + n + " 2}10" },
        { tag: "Y", fmt: n => "10{1 [1 \\ 2] 2}" + n },
        { tag: "Z", fmt: n => "BAN(" + n + ")" },
        { tag: "SAN-1", fmt: n => "{1,1,,2} (" + n + ")" },
        { tag: "SAN-2", fmt: n => "{1,1,,3} (" + n + ")" },
        { tag: "SAN-3", fmt: n => "{1,1,,1,2} (" + n + ")" },
        { tag: "SAN-4", fmt: n => "{1,1,,1,,2} (" + n + ")" },
        { tag: "SAN-5", fmt: n => "{1,1,,1,,1,,2} (" + n + ")" },
        { tag: "SAN-6", fmt: n => "{1,1,,,2} (" + n + ")" },
        { tag: "SAN-7", fmt: n => "{1,1,,,1,,,2} (" + n + ")" },
        { tag: "SAN-8", fmt: n => "{1,1,,,,2} (" + n + ")" },
        { tag: "SAN-9", fmt: n => "{1,1`2} (" + n + ")" },
        { tag: "SAN-10", fmt: n => "{1,1`1`2} (" + n + ")" },
    ]
    let pos = sslog.sub(2.3).div(0.202).times(tiers.length)
    let idx = Math.min(tiers.length - 1, Math.max(0, Math.floor(pos.toNumber())))
    let local = pos.sub(idx).times(8).add(2).max(2)
    let tier = tiers[idx]
    let text = tier.fmt(local.toStringWithDecimalPlaces(precision))
    return mode === "overcomplicated" ? text + " [" + tier.tag + "]" : text
}

function suffixFormat(num, precision = 2) {
    const suffixes = ["", "K", "M", "B"]
    let tier = Math.floor(num.log10().toNumber() / 3)
    if (tier <= 0 || tier >= suffixes.length) return commaFormat(num, precision)
    let scaled = num.div(Decimal.pow(10, tier * 3))
    if (scaled.toStringWithDecimalPlaces(precision) == 1000 && tier + 1 < suffixes.length) {
        scaled = decimalOne
        tier += 1
    }
    return scaled.toStringWithDecimalPlaces(precision) + suffixes[tier]
}

function commaFormat(num, precision) {
    if (num === null || num === undefined) return "NaN"
    if (num.mag < 0.001) return (0).toFixed(precision)
    let init = num.toStringWithDecimalPlaces(precision)
    let portions = init.split(".")
    portions[0] = portions[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")
    if (portions.length == 1) return portions[0]
    return portions[0] + "." + portions[1]
}

function regularFormat(num, precision) {
    if (num === null || num === undefined) return "NaN"
    if (num.mag < 0.0001) return (0).toFixed(precision)
    if (num.mag < 0.1 && precision !== 0) precision = Math.max(precision, 4)
    return num.toStringWithDecimalPlaces(precision)
}

function fixValue(x, y = 0) {
    return x || new Decimal(y)
}

function sumValues(x) {
    x = Object.values(x)
    if (!x[0]) return decimalZero
    return x.reduce((a, b) => Decimal.add(a, b))
}

function format(decimal, precision = 2, small) {
    small = small || modInfo.allowSmall
    decimal = new Decimal(decimal)
    if (isNaN(decimal.sign) || isNaN(decimal.layer) || isNaN(decimal.mag)) {
        player.hasNaN = true
        return "NaN"
    }
    let mode = (typeof options !== "undefined" && options.notation) ? options.notation : "tmt"
    if (mode === "blind") return ""
    if (decimal.eq(0)) return (0).toFixed(precision)
    if (decimal.sign < 0) return "-" + format(decimal.neg(), precision, small)
    if (decimal.mag == Number.POSITIVE_INFINITY) return mode === "tmt" ? "Infinity" : "∞"

    if (mode === "tmt") {
        if (decimal.gte("eeee1000")) {
            let slog = decimal.slog()
            if (slog.gte(1e6)) return "F" + format(slog.floor())
            return Decimal.pow(10, slog.sub(slog.floor())).toStringWithDecimalPlaces(3) + "F" + commaFormat(slog.floor(), 0)
        }
        else if (decimal.gte("1e1000000")) return exponentialFormat(decimal, 0, false)
        else if (decimal.gte("1e10000")) return exponentialFormat(decimal, 0)
        else if (decimal.gte(1e9)) return exponentialFormat(decimal, precision)
        else if (decimal.gte(1e3)) return commaFormat(decimal, 0)
        else if (decimal.gte(0.0001) || !small) return regularFormat(decimal, precision)
    } else {
        if (decimal.gte("eeee1000")) return tetrationFormat(decimal, 3)
        else if (decimal.gte("1e10000")) return exponentialFormat(decimal, 0, false)
        else if (decimal.gte(1e9)) return exponentialFormat(decimal, precision)
        else if (decimal.gte(1e6)) return suffixFormat(decimal, precision)
        else if (decimal.gte(1e3)) return commaFormat(decimal, 0)
        else if (decimal.gte(0.0001) || !small) return regularFormat(decimal, precision)
    }

    decimal = invertOOM(decimal)
    if (decimal.lt("1e1000")) {
        let val = exponentialFormat(decimal, precision)
        return val.replace(/10\^([^\s]+)/, "10^-$1").replace(/e([^\s]+)/, "e-$1")
    }
    return "(" + format(decimal, precision) + ")⁻¹"
}

function formatWhole(decimal) {
    decimal = new Decimal(decimal)
    if (decimal.gte(1e9)) return format(decimal, 2)
    if (decimal.lte(0.99) && !decimal.eq(0)) return format(decimal, 2)
    return format(decimal, 0)
}

function formatTime(s) {
    if (s < 60) return format(s) + "s"
    else if (s < 3600) return formatWhole(Math.floor(s / 60)) + "m " + format(s % 60) + "s"
    else if (s < 86400) return formatWhole(Math.floor(s / 3600)) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
    else if (s < 31536000) return formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
    else return formatWhole(Math.floor(s / 31536000)) + "y " + formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
}

function toPlaces(x, precision, maxAccepted) {
    x = new Decimal(x)
    let result = x.toStringWithDecimalPlaces(precision)
    if (new Decimal(result).gte(maxAccepted)) {
        result = new Decimal(maxAccepted - Math.pow(0.1, precision)).toStringWithDecimalPlaces(precision)
    }
    return result
}

// Will also display very small numbers
function formatSmall(x, precision = 2) {
    return format(x, precision, true)
}

function invertOOM(x) {
    let e = x.log10().ceil()
    let m = x.div(Decimal.pow(10, e))
    e = e.neg()
    x = new Decimal(10).pow(e).times(m)

    return x
}