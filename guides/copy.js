for (const block of document.querySelectorAll(".guide-copy")) {
  const code = block.querySelector("code");
  const button = block.querySelector("button");
  const status = block.querySelector("[aria-live]");
  const copyLabel = button.textContent;

  button.hidden = false;
  button.addEventListener("click", async () => {
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = button.dataset.copied;
      status.textContent = button.dataset.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = copyLabel;
      status.textContent = button.dataset.copyFailed;
    }
  });
}
