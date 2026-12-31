// Personal diagnostics: open any page with ?tani=1 to show it, ?tani=0 to hide it.
(function () {
	try {
		var q = /[?&]tani=([01])/.exec(location.search);
		if (q) localStorage.setItem("tani", q[1]);
		if (localStorage.getItem("tani") !== "1") return;
	} catch (e) {
		if (!/[?&]tani=1/.test(location.search)) return;
	}
	var lines = [];
	var box = document.createElement("pre");
	box.style.cssText = "position:fixed;left:0;right:0;bottom:0;max-height:40%;overflow:hidden;margin:0;padding:6px;background:rgba(0,0,0,.85);color:#0f0;font:12px monospace;white-space:pre-wrap;z-index:2147483647;pointer-events:none";
	var seconds = 0;
	function draw() {
		box.textContent = "TANI | sayaç " + seconds + " | " + navigator.userAgent.replace(/^Mozilla\/5.0 /, "").slice(0, 80) + "\n" + lines.join("\n");
		if (document.body && !box.parentNode) document.body.appendChild(box);
	}
	function log(text) {
		lines.push(String(text).slice(0, 220));
		if (lines.length > 9) lines.shift();
		draw();
	}
	function name(el) {
		if (!el || !el.tagName) return String(el);
		var label = (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 25);
		return el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + "." + String(el.getAttribute("class") || "").split(" ")[0] + " '" + label + "'";
	}
	window.addEventListener("error", function (e) {
		log("HATA: " + e.message + " @" + String(e.filename).split("/").pop() + ":" + e.lineno + ":" + e.colno);
	}, true);
	window.addEventListener("unhandledrejection", function (e) {
		log("HATA(promise): " + (e.reason && (e.reason.message || e.reason)));
	});
	var real = console.error;
	console.error = function () {
		log("HATA(console): " + Array.prototype.map.call(arguments, function (a) { return (a && a.stack ? a.message + " " + a.stack.split("\n")[0] : String(a)); }).join(" "));
		return real.apply(console, arguments);
	};
	["touchstart", "click"].forEach(function (type) {
		window.addEventListener(type, function (e) {
			var p = e.touches ? e.touches[0] : e;
			log(type + " -> " + name(e.target) + " | üstte: " + name(document.elementFromPoint(p.clientX, p.clientY)));
		}, { capture: true, passive: true });
	});
	setInterval(function () { seconds += 1; draw(); }, 1000);
})();
