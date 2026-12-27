/* 40 Days of Prayer and Fasting, Jan 2 to Feb 10, 2027.
   Drives /fast (today card), the homepage banner and the prayer guide line.
   After Feb 10 the banner and signup buttons remove themselves. */
(function () {
  var WEEKS = [{"id": "presence", "name": "His Presence", "wed": "Jan 6", "days": [["Consecrate the fast", "Joel 1:14"], ["Return with your whole heart", "Joel 2:12 to 13"], ["One thing I ask", "Psalm 27:4"], ["Seek His face", "Psalm 27:8"], ["Not without You", "Exodus 33:15"], ["Fullness of joy", "Psalm 16:11"], ["Draw near", "James 4:8"], ["Be still and know", "Psalm 46:10"]]}, {"id": "outpouring", "name": "The Outpouring", "wed": "Jan 13", "days": [["On all flesh", "Joel 2:28 to 29"], ["Filled again", "Acts 2:1 to 4"], ["Ask the Father", "Luke 11:13"], ["The place was shaken", "Acts 4:31"], ["The river rises", "Ezekiel 47:1 to 9"], ["The fruit of the Spirit", "Galatians 5:22 to 23"], ["Gifts for the common good", "1 Corinthians 12:4 to 11"]]}, {"id": "lost", "name": "The Lost", "wed": "Jan 20", "days": [["Call on His name", "Joel 2:32"], ["Leave the ninety nine", "Luke 15:4 to 7"], ["Light the lamp and search", "Luke 15:8 to 10"], ["Pray to the Lord of the harvest", "Matthew 9:36 to 38"], ["The father ran", "Luke 15:20 to 24"], ["Eyes opened", "2 Corinthians 4:4 to 6"], ["How will they hear?", "Romans 10:13 to 15"]]}, {"id": "boldness", "name": "Boldness", "wed": "Jan 27", "days": [["They had been with Jesus", "Acts 4:13"], ["Bold as a lion", "Proverbs 28:1"], ["Pray that I may speak boldly", "Ephesians 6:19 to 20"], ["Draw near with confidence", "Hebrews 4:16"], ["Not a spirit of fear", "2 Timothy 1:7"], ["Filled and speaking", "Acts 4:31"], ["Not ashamed", "Romans 1:16"]]}, {"id": "families", "name": "Our Families", "wed": "Feb 3", "days": [["As for me and my house", "Joshua 24:15"], ["Teach them diligently", "Deuteronomy 6:6 to 7"], ["Unless the LORD builds", "Psalm 127:1"], ["Tell the coming generation", "Psalm 78:4"], ["Hearts turned toward each other", "Malachi 4:6"], ["You and your household", "Acts 16:31"], ["Great shall be their peace", "Isaiah 54:13"]]}, {"id": "cleburne", "name": "Our City, Cleburne", "wed": "Feb 10", "days": [["Seek the welfare of the city", "Jeremiah 29:7"], ["Pray for those in authority", "1 Timothy 2:1 to 4"], ["A city set on a hill", "Matthew 5:14 to 16"], ["Far more than we ask or think", "Ephesians 3:20 to 21"]]}];
  var parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  var test = /[?&]fastday=(-?\d+)/.exec(location.search);
  var day = test ? parseInt(test[1], 10) : Math.round((Date.parse(parts + "T00:00:00Z") - Date.UTC(2027, 0, 2)) / 864e5) + 1;
  var wk = null, item = null, n = 0;
  WEEKS.forEach(function (w) { w.days.forEach(function (d) { n++; if (n === day) { wk = w; item = d; } }); });
  var over = day > 40, before = day < 1, left = 1 - day;
  function set(id, t) { var e = document.getElementById(id); if (e) e.textContent = t; }
  var soon = left === 1 ? "Starts tomorrow" : "Starts in " + left + " days";

  var ban = document.getElementById("fast-banner");
  if (ban) {
    if (over) { ban.parentNode.removeChild(ban); }
    else if (before) { set("fb-label", soon); }
    else { set("fb-label", "Day " + day + " of 40"); set("fb-line", "This week we're praying for: " + wk.name + ". Today: " + item[0] + ", " + item[1] + "."); }
  }
  var pgl = document.getElementById("fast-now");
  if (pgl) {
    if (over) { var m = document.getElementById("fast-movement"); if (m) m.parentNode.removeChild(m); }
    else if (!before) { pgl.textContent = "Day " + day + " of 40. This week we're praying for: " + wk.name + "."; }
  }
  if (document.getElementById("today")) {
    if (over) {
      set("td-label", "The forty days are complete");
      set("td-title", "Thank You, Lord.");
      set("td-text", "We finished together. Keep drawing near. The targets and Scriptures below are still here for you.");
      [].forEach.call(document.querySelectorAll(".fast-signup"), function (a) { a.parentNode.removeChild(a); });
    } else if (before) {
      set("td-label", soon);
    } else {
      set("td-label", "Today \u00b7 Day " + day + " of 40");
      set("td-title", item[0]);
      set("td-text", "Read " + item[1] + " out loud. Then pray this week's target: " + wk.name + ".");
      var a = document.getElementById("td-link"); a.textContent = "Go to this week"; a.href = "#" + wk.id;
      document.getElementById(wk.id).open = true;
      document.getElementById("day-" + day).className = "is-today";
    }
    var openHash = function () { var e = location.hash && document.getElementById(location.hash.slice(1)); if (e && e.tagName === "DETAILS") { e.open = true; e.scrollIntoView(); } };
    window.addEventListener("hashchange", openHash); openHash();
  }
})();
