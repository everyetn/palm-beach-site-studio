function nowStamp() {
  return new Date().toLocaleString("en-US", {
    timeZone: "America/New_York",
    dateStyle: "full",
    timeStyle: "long",
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const stamp = document.getElementById("stamp");
if (stamp) stamp.value = nowStamp();

const form = document.getElementById("agree");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const err = document.getElementById("err");
  if (!data.get("own") || !data.get("nomaint") || !data.get("final")) {
    err.hidden = false;
    err.textContent = "Please acknowledge all three agreement terms.";
    return;
  }
  const buyer = String(data.get("buyer") || "").trim();
  const signature = String(data.get("signature") || "").trim();
  if (signature.toLowerCase() !== buyer.toLowerCase()) {
    err.hidden = false;
    err.textContent = "Typed signature must match the buyer name.";
    return;
  }
  err.hidden = true;
  const signedAt = nowStamp();
  stamp.value = signedAt;
  const biz = window.CLAIM_BIZ;
  document.getElementById("receiptBody").innerHTML = `
    <p><strong>Business:</strong> ${escapeHtml(data.get("business"))}</p>
    <p><strong>Buyer:</strong> ${escapeHtml(buyer)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.get("email"))}</p>
    <p><strong>Signature:</strong> ${escapeHtml(signature)}</p>
    <p><strong>Signed:</strong> ${escapeHtml(signedAt)}</p>
    <p><strong>Preview inspected:</strong> /${escapeHtml(biz.slug)}</p>
    <p>Buyer acknowledged: (1) full payment must be received and cleared before any website files, source code, or ownership rights are delivered, and signing alone does not grant ownership or access to the files; (2) once payment clears and the package is delivered, the Buyer takes full ownership and control of the website and its hosting and updates, and the Seller has no ongoing management obligation; (3) once the website package is delivered after payment, all sales are final and non-refundable.</p>
    <p><strong>Status:</strong> Agreement recorded. Payment required before files are released.</p>
  `;
  const business = String(data.get("business") || biz.business_name).trim();
  const subject = `Purchase Request - ${business}`;
  const body = [
    "Hi Every,",
    "",
    `I signed the ownership transfer agreement for the ${business} website and would like to purchase it.`,
    "",
    `Signer name: ${buyer}`,
    `Email: ${String(data.get("email") || "").trim()}`,
    `Business: ${business}`,
    `Signed: ${signedAt}`,
    "",
    "Please send me the secure payment link/invoice. I understand the standalone website files are released once payment clears.",
  ].join("\n");
  const payBtn = document.getElementById("payBtn");
  if (payBtn) payBtn.href = `mailto:etienne.every@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById("receipt").classList.add("show");
  document.getElementById("receipt").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("printBtn")?.addEventListener("click", () => window.print());
