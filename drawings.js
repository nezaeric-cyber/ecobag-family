// Draws the bag, the baskets and the craft. A drawing is used while a product has no photo.
(function () {
  function shade(hex, k) {
    var n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(function (v) {
      return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); });
    return "rgb(" + c.join(",") + ")";
  }
  var CARTON = ["#ffffff", "#7db4ec", "#ffffff", "#d8412f", "#c3ccd4", "#f4bd3a", "#ffffff", "#4f9a53", "#c3ccd4"];
  function weave(g, cols, rows, s, dark) {
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var across = (r + c) % 2 === 0, k = across ? (r * 4 + 1) % 9 : (c * 5 + 2) % 9;
      var x = c * s, y = r * s, base = dark ? shade(CARTON[k], -.32) : CARTON[k];
      g.fillStyle = base; g.fillRect(x, y, s, s);
      if (k === 1 || k === 3 || k === 7) {            // printed line that runs along the strip
        g.fillStyle = dark ? "rgba(255,255,255,.45)" : "rgba(255,255,255,.8)";
        if (across) g.fillRect(x, y + s * .62, s, s * .12); else g.fillRect(x + s * .62, y, s * .12, s);
      } else if (CARTON[k] === "#ffffff") {           // small print on white board
        g.fillStyle = "rgba(28,88,181,.55)";
        if (across) { g.fillRect(x + s * .2, y + s * .4, s * .55, s * .07); g.fillRect(x + s * .2, y + s * .56, s * .35, s * .07); }
        else { g.fillRect(x + s * .4, y + s * .2, s * .07, s * .55); g.fillRect(x + s * .56, y + s * .2, s * .07, s * .35); }
      }
      var f = across ? g.createLinearGradient(x, 0, x + s, 0) : g.createLinearGradient(0, y, 0, y + s);
      f.addColorStop(0, "rgba(8,20,45,.42)"); f.addColorStop(.2, "rgba(8,20,45,0)");
      f.addColorStop(.5, "rgba(255,255,255,.14)"); f.addColorStop(.8, "rgba(8,20,45,0)"); f.addColorStop(1, "rgba(8,20,45,.42)");
      g.fillStyle = f; g.fillRect(x, y, s, s);
      g.strokeStyle = "rgba(8,20,45,.35)"; g.lineWidth = 1.5;
      g.beginPath();
      if (across) { g.moveTo(x, y + 1); g.lineTo(x + s, y + 1); g.moveTo(x, y + s - 1); g.lineTo(x + s, y + s - 1); }
      else { g.moveTo(x + 1, y); g.lineTo(x + 1, y + s); g.moveTo(x + s - 1, y); g.lineTo(x + s - 1, y + s); }
      g.stroke();
    }
  }
  function handle(g, x1, x2, y, top, color, w) {
    g.lineCap = "butt"; g.lineWidth = w + 6; g.strokeStyle = "rgba(8,20,45,.5)";
    for (var i = 0; i < 2; i++) {
      g.beginPath(); g.moveTo(x1, y); g.bezierCurveTo(x1 + 10, top, x2 - 10, top, x2, y); g.stroke();
      g.lineWidth = w; g.strokeStyle = color;
    }
    g.setLineDash([16, 16]); g.lineWidth = w * .34; g.strokeStyle = "rgba(255,255,255,.75)";
    g.beginPath(); g.moveTo(x1, y); g.bezierCurveTo(x1 + 10, top, x2 - 10, top, x2, y); g.stroke(); g.setLineDash([]);
  }
  var DRAW = {
    bag: function (g) {
      g.save(); g.transform(.5, -.28, 0, 1, 660, 352); weave(g, 5, 8, 60, true); g.restore();   // side
      g.save(); g.transform(1, 0, 0, 1, 120, 352); weave(g, 9, 8, 60, false); g.restore();      // front
      g.fillStyle = "#c3ccd4"; g.fillRect(112, 332, 556, 38);              // foil rim
      g.fillStyle = "rgba(255,255,255,.6)"; g.fillRect(112, 338, 556, 8);
      g.fillStyle = "#8f9ca9"; g.beginPath(); g.moveTo(668, 332); g.lineTo(812, 251); g.lineTo(812, 289); g.lineTo(668, 370); g.fill();
      g.fillStyle = "#0a1a36"; g.beginPath(); g.moveTo(112, 332); g.lineTo(256, 251); g.lineTo(812, 251); g.lineTo(668, 332); g.fill();
      handle(g, 330, 640, 262, 10, "#8796a5", 26);
      g.fillStyle = "#c3ccd4"; g.fillRect(112, 332, 556, 38);
      g.fillStyle = "rgba(255,255,255,.6)"; g.fillRect(112, 338, 556, 8);
      handle(g, 235, 545, 360, 60, "#c3ccd4", 30);
      g.fillStyle = "#d8412f"; g.fillRect(212, 340, 46, 92); g.fillRect(522, 340, 46, 92);
      g.strokeStyle = "#ffffff"; g.lineWidth = 3; g.setLineDash([8, 6]);
      g.strokeRect(219, 347, 32, 78); g.strokeRect(529, 347, 32, 78); g.setLineDash([]);
    },
    basket: function (g) {
      var rows = 56;
      function ring(y, R, i, lid) {
        for (var a = -90; a < 90; a += 3) {
          var th = a * Math.PI / 180, u = (a + 90) / 180 * 6, tri = Math.abs((u % 1) - .5) * 2;
          var v = lid ? i / 24 : i / 32, on = Math.abs(v * 1.7 % 1 - tri * .8) < .2;
          var base = on ? "#4a2419" : "#dcb87a", k = -.42 * Math.pow(Math.abs(a + 14) / 104, 2);
          g.strokeStyle = shade(base, k); g.lineWidth = lid ? 20 : 12; g.lineCap = "round";
          var th2 = (a + 3) * Math.PI / 180;
          g.beginPath(); g.moveTo(450 + R * Math.sin(th), y + R * .16 * Math.cos(th));
          g.lineTo(450 + R * Math.sin(th2), y + R * .16 * Math.cos(th2)); g.stroke();
        }
        g.strokeStyle = "rgba(40,18,8,.28)"; g.lineWidth = 1.5; g.beginPath();
        g.ellipse(450, y + 6, R, R * .16, 0, 0, Math.PI); g.stroke();
      }
      for (var i = 31; i >= 0; i--) { var q = i / 31; ring(470 + q * 300, 205 + 75 * Math.sin(Math.PI * (.12 + q * .72)), i, false); }
      for (var j = 0; j < 25; j++) { var w = j / 24; ring(80 + w * 385, 6 + 252 * Math.pow(w, 1.12), j, true); }
      g.fillStyle = "#4a2419"; g.beginPath(); g.arc(450, 76, 14, 0, 7); g.fill();
    },
    tray: function (g) {
      for (var r = 400; r > 8; r -= 12) {
        var n = r > 380 ? 1 : 0;
        for (var a = 0; a < 360; a += 2) {
          var u = a / 360 * 8, tri = Math.abs((u % 1) - .5) * 2, v = r / 400;
          var b = n ? "#11264a" : (v > .34 + tri * .5 ? (v > .5 + tri * .5 ? "#e6c88f" : "#d8412f") : (v < .2 ? "#11264a" : "#f4e3bd"));
          g.strokeStyle = shade(b, (a % 4 ? 0 : -.1) - (Math.sin((a + 40) * Math.PI / 180) > 0 ? .1 : 0)); g.lineWidth = 12.5;
          g.beginPath(); g.arc(450, 450, r, a * Math.PI / 180, (a + 2.3) * Math.PI / 180); g.stroke();
        }
        g.strokeStyle = "rgba(40,18,8,.3)"; g.lineWidth = 1.5; g.beginPath(); g.arc(450, 450, r - 6, 0, 7); g.stroke();
      }
    },
    craft: function (g) {                                                    // woven mat with fringe
      for (var i = 0; i < 24; i++) {
        g.strokeStyle = i % 3 ? "#c79a55" : "#d8412f"; g.lineWidth = 6; g.lineCap = "round";
        g.beginPath(); g.moveTo(102 + i * 30.3, 200); g.lineTo(98 + i * 30.6, 120 + (i % 2) * 14);
        g.moveTo(102 + i * 30.3, 700); g.lineTo(98 + i * 30.6, 780 - (i % 2) * 14); g.stroke();
      }
      for (var r = 0; r < 42; r++) for (var c = 0; c < 60; c++) {
        var x = 90 + c * 12, y = 198 + r * 12, d = (Math.abs((c % 20) - 9.5) + Math.abs((r % 21) - 10)) | 0;
        g.fillStyle = shade(d < 3 ? "#f4bd3a" : d < 6 ? "#11264a" : d < 8 ? "#d8412f" : "#e6c88f", (r + c) % 2 ? 0 : -.12);
        g.fillRect(x, y, 12.5, 12.5);
      }
    }
  };
  function paint(cv) { cv.getContext("2d").clearRect(0, 0, cv.width, cv.height); DRAW[cv.dataset.draw](cv.getContext("2d")); }
  window.paint = paint;
})();
