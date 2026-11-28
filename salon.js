// Enter the salon's WhatsApp number with country code, using digits only.
const whatsappNumber = "";
const services = [
  { name: "Wash & curl definition", duration: "75 minutes", price: 150 },
  { name: "Two-strand twists", duration: "2 hours", price: 220 },
  { name: "Knotless braids", duration: "4–6 hours", price: 380 },
  { name: "Deep conditioning", duration: "45 minutes", price: 100 }
];
const dialog = document.querySelector("#booking");
const form = document.querySelector("#request");
const result = document.querySelector("#result");
const serviceSelect = form.elements.service;
const dateField = form.elements.day;
const message = document.querySelector("#message");
const live = /^[1-9]\d{7,14}$/.test(whatsappNumber);

function openForm(service) {
  if (service) serviceSelect.value = service;
  // Accra observes UTC throughout the year.
  dateField.min = new Date().toISOString().slice(0, 10);
  result.hidden = true;
  form.hidden = false;
  dialog.showModal();
}
for (const service of services) {
  serviceSelect.add(new Option(service.name, service.name));
  const button = document.createElement("button");
  button.className = "service";
  button.innerHTML = '<span><b></b><small></small></span><strong></strong>';
  button.querySelector("b").textContent = service.name;
  button.querySelector("small").textContent = service.duration;
  button.querySelector("strong").textContent = "From GH₵" + service.price;
  button.addEventListener("click", () => openForm(service.name));
  document.querySelector("#menu").append(button);
}
document.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", () => openForm()));
document.querySelector(".close").onclick = () => dialog.close();
document.querySelector("#notice").textContent = live ? "Choose a service and preferred day. Send your request on WhatsApp for confirmation." : "Try the demo booking form. Your request stays on this device.";
document.querySelector("#submit").textContent = live ? "Continue to WhatsApp" : "Preview request";
dateField.oninput = () => {
  const weekday = dateField.valueAsDate?.getUTCDay();
  dateField.setCustomValidity(weekday === 0 || weekday === 1 ? "Choose a day from Tuesday to Saturday." : "");
};
form.onsubmit = event => {
  event.preventDefault();
  const client = form.elements.client.value.trim();
  if (!client) { form.elements.client.value = ""; form.reportValidity(); return; }
  const day = dateField.valueAsDate.toLocaleDateString("en-GB", {dateStyle:"full",timeZone:"UTC"});
  message.textContent = `Hello Sena Curl Studio! My name is ${client}. I'd like to request ${serviceSelect.value} on ${day}. Please let me know the available times and final price.`;
  form.hidden = true;
  result.hidden = false;
  copyButton.textContent = "Copy request";
  copyButton.focus();
  if (live) window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message.textContent), "_blank", "noopener");
};
const copyButton = document.querySelector("#copy");
copyButton.onclick = async () => {
  try { await navigator.clipboard.writeText(message.textContent); copyButton.textContent = "Copied"; }
  catch { const range = document.createRange(); range.selectNodeContents(message); const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range); copyButton.textContent = "Select and copy text"; }
};
document.querySelector("#edit").onclick = () => { result.hidden = true; form.hidden = false; serviceSelect.focus(); };
