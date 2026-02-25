chrome.action.onClicked.addListener(async (tab) => {
  const response = await fetch(
    "https://mcp.figma.com/mcp/html-to-design/capture.js"
  );
  const code = await response.text();

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    world: "MAIN",
    args: [code],
    func: (code) => {
      if (window.__figmaCaptureInjected) return;
      window.__figmaCaptureInjected = true;
      const script = document.createElement("script");
      script.textContent = code;
      document.head.appendChild(script);
    },
  });
});
