// Usage: <pre class="copy"><code>one command</code></pre>
// Adds a Copy button. Use one block per command, so each can be pasted and run separately.
document.querySelectorAll("pre.copy").forEach((pre) => {
  const text = pre.textContent.trim();
  const box = document.createElement("div");
  box.className = "copy-box";
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Copy";
  button.setAttribute("aria-live", "polite");
  let timer;
  button.addEventListener("click", async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers: copy through a temporary text box.
      const area = document.createElement("textarea");
      area.value = text;
      box.append(area);
      area.select();
      ok = document.execCommand("copy");
      area.remove();
      button.focus();
    }
    button.textContent = ok ? "Copied" : "Select and copy";
    clearTimeout(timer);
    timer = setTimeout(() => (button.textContent = "Copy"), 2000);
  });
  pre.before(box);
  box.append(pre, button);
});
