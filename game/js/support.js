(function () {
  "use strict";
  const config = window.LittleHandsConfig.payment;
  const $ = (id) => document.getElementById(id);
  $("upi-id").textContent = config.upiId;
  if (!config.enabled) {
    $("demo-label").textContent = "Contributions are currently unavailable.";
    $("copy-upi").disabled = true;
    return;
  }
  if (!config.demo) {
    $("demo-label").textContent = "Thank you for your support";
    document.querySelector(".support-page ol li").textContent = "Check the UPI ID or scan the QR code in your UPI app.";
    // Fetch first: a missing optional QR never creates a broken <img>.
    if (location.protocol !== "file:") fetch(config.qrImage).then((r) => {
      if (!r.ok) return;
      const image = $("support-qr"); image.onload = () => { image.hidden = false; $("qr-placeholder").hidden = true; };
      image.onerror = () => { image.hidden = true; }; image.src = config.qrImage;
    }).catch(() => {});
  }
  $("copy-upi").onclick = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(config.upiId);
      else {
        const input = document.createElement("textarea"); input.value = config.upiId; document.body.append(input); input.select();
        const copied = document.execCommand("copy"); input.remove(); if (!copied) throw new Error("Copy unavailable");
      }
      $("copy-status").textContent = "UPI ID copied";
    } catch (e) { $("copy-status").textContent = "Copy unavailable here. Select the UPI ID above to copy it."; }
  };
})();
