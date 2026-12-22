// Chat bootstrap for the ADA demo page.
// 1) ask Salesforce Messaging for a guest token (the only Salesforce call this page makes),
// 2) pass the token and a fresh conversation id to the ElevenLabs widget as dynamic variables,
// 3) load the widget only after the token arrived (retry once; give up after 15 seconds).
// The agent uses these variables to open and relay the live team chat when a visitor asks for a person.
var SF = { host: "https://truffle--afvoice.sandbox.my.salesforce-scrt.com", orgId: "00DDv000003lp3W", deployment: "ADA_Web_Chat_Client" };

function newUuid() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  var h = "0123456789abcdef", s = "";
  for (var i = 0; i < 36; i++) s += (i === 8 || i === 13 || i === 18 || i === 23) ? "-" : i === 14 ? "4" : h[Math.floor(Math.random() * 16)];
  return s;
}

function loadWidget(vars) {
  try { document.getElementById("ada-widget").setAttribute("dynamic-variables", JSON.stringify(vars)); } catch (e) {}
  var s = document.createElement("script");
  s.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
  s.async = true;
  document.body.appendChild(s);
}

function getToken() {
  return fetch(SF.host + "/iamessage/api/v2/authorization/unauthenticated/access-token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ orgId: SF.orgId, esDeveloperName: SF.deployment, capabilitiesVersion: "1", platform: "Web" })
  }).then(function (r) { if (!r.ok) throw new Error("token " + r.status); return r.json(); })
    .then(function (j) { if (!j || !j.accessToken) throw new Error("no token"); return "Bearer " + j.accessToken; });
}

(function () {
  var done = false;
  var convId = newUuid();
  // Testing switch: add ?hours=open or ?hours=closed to the page address to override the team-hours check of the AI agent.
  var hoursParam = (new URLSearchParams(location.search).get("hours") || "").toLowerCase();
  var override = hoursParam === "open" || hoursParam === "closed" ? hoursParam : "auto";
  function go(auth) {
    if (done) return; done = true;
    loadWidget({ source_url: location.href, sf_auth: auth || "unset", sf_conv_id: convId, team_hours_override: override });
  }
  var timer = setTimeout(function () { go(null); }, 15000); // never block the chat for long
  getToken().catch(function () { return getToken(); }).then(function (a) { clearTimeout(timer); go(a); }).catch(function () { clearTimeout(timer); go(null); });
})();
