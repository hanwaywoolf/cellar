/* claude-bridge.js — installs window.claude.complete, which POSTs to the
 * /claude Pages Function holding the API key. If a host already provides
 * window.claude (e.g. a Claude artifact preview), that one is kept. */
(function () {
  if (window.claude && typeof window.claude.complete === "function") return;
  var meta = document.querySelector('meta[name="claude-proxy"]');
  var ENDPOINT = window.CLAUDE_PROXY_URL || (meta && meta.getAttribute("content")) || "/claude";
  function toMessages(arg) {
    if (typeof arg === "string") return [{ role: "user", content: arg }];
    if (arg && Array.isArray(arg.messages)) return arg.messages;
    return [{ role: "user", content: String(arg) }];
  }
  window.claude = {
    complete: async function (arg) {
      var res;
      try {
        res = await fetch(ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: toMessages(arg) }) });
      } catch (e) {
        throw new Error("Couldn't reach the gin-ID service. Check your connection.");
      }
      if (!res.ok) {
        var msg = "The gin-ID service returned an error (" + res.status + ").";
        try { var j = await res.json(); if (j && j.error) msg = j.error; } catch (e) {}
        throw new Error(msg);
      }
      var data = await res.json();
      return (data && data.text) || "";
    }
  };
})();
