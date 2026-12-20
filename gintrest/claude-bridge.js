/* claude-bridge.js — gives the app one way to ask Claude, wherever it runs.
 *
 * window.GintrestAI.complete(arg) accepts a prompt string or { messages } in
 * Messages API shape (text and base64 image blocks) and resolves to text.
 * It picks, at call time:
 *   1. window.claude.complete   a host that injects it (and the test harness)
 *   2. window.claude.use        a claude.ai artifact preview ("sample" capability)
 *   3. POST /claude             the Cloudflare Pages Function holding the API key
 */
(function () {
  var meta = document.querySelector('meta[name="claude-proxy"]');
  var ENDPOINT = window.CLAUDE_PROXY_URL || (meta && meta.getAttribute("content")) || "/claude";

  function toMessages(arg) {
    if (typeof arg === "string") return [{ role: "user", content: arg }];
    if (arg && Array.isArray(arg.messages)) return arg.messages;
    return [{ role: "user", content: String(arg) }];
  }

  function b64ToBlob(data, type) {
    var bin = atob(data), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: type });
  }

  async function viaArtifact(arg) {
    var sample = await window.claude.use("sample");
    if (!sample) throw new Error("Claude isn't available in this preview.");
    var msgs = toMessages(arg), last = msgs[msgs.length - 1], text = [], images = [];
    var parts = typeof last.content === "string" ? [{ type: "text", text: last.content }] : last.content;
    parts.forEach(function (p) {
      if (p.type === "text") text.push(p.text);
      if (p.type === "image" && p.source && p.source.data) images.push(b64ToBlob(p.source.data, p.source.media_type || "image/jpeg"));
    });
    try {
      var r = await sample(text.join("\n\n"), images.length ? { images: images, modelTier: "default" } : { modelTier: "default" });
      return r.text || "";
    } catch (e) {
      if (e && e.code === "not_granted") throw new Error("Allow Gintrest to ask Claude to use scanning in this preview.");
      if (e && e.code === "rate_limited") throw new Error("Too many requests. Wait a moment and try again.");
      throw new Error((e && e.message) || "Claude couldn't answer.");
    }
  }

  async function viaProxy(arg) {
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

  window.GintrestAI = {
    complete: function (arg) {
      var c = window.claude;
      if (c && typeof c.complete === "function") return c.complete(arg);
      if (c && typeof c.use === "function") return viaArtifact(arg);
      return viaProxy(arg);
    }
  };
})();
