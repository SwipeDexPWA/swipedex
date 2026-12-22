const grid = document.getElementById("qr-codes");
const buttons = window.QR_BUTTONS || [];

/* -------------------------
   QR POPUP DATA PRESETS
--------------------------*/

// QR POPUP TITLE
const qrTitle = document.getElementById("qr-title");
if (qrTitle) {
  qrTitle.setAttribute("ff", "m");
  qrTitle.setAttribute("fs", "0.9");
  qrTitle.setAttribute("fw", "700");
  qrTitle.setAttribute("m", "0");
}


// QR POPUP IMAGE
const qrImage = document.getElementById("qr-image");
if (qrImage) {
  qrImage.setAttribute("w", "20");
}


// QR POPUP LINK
const qrLink = document.getElementById("qr-link");
if (qrLink) {
  qrLink.setAttribute("ff", "p");
  qrLink.setAttribute("fs", "0.6");
  qrLink.setAttribute("c", "000");
  qrLink.setAttribute("m", "0");
}

console.log("QR BUTTONS LOADED:", buttons);
console.log("TOTAL BUTTONS:", buttons.length);


// GENERATE QR BUTTONS
if (grid) {

  buttons.forEach(item => {

    // MAIN CONTAINER
    const div = document.createElement("div");
    div.className = "qr-item";

    // QR TRIGGER (ANCHOR)
    const trigger = document.createElement("a");
    trigger.href = "#qr-popup";
    trigger.setAttribute("uk-toggle", "");
    trigger.className = "qr-trigger";

    trigger.dataset.key = item.key || "";
    trigger.dataset.title = item.label || "";
    trigger.dataset.qr = item.qr || "";
    trigger.dataset.link = item.value || "";
    trigger.dataset.display = item.display || "";
    trigger.dataset.location = item.location || "";

    // ICON
    const icon = document.createElement("img");
    icon.className = "icon";
    icon.src = item.icon || "";
    icon.setAttribute("w", "3");

    // LABEL
    const label = document.createElement("div");
    label.className = "qr-label uk-margin-xsmall-top";
    label.setAttribute("ff", "p");
    label.setAttribute("fs", "0.5");
    label.setAttribute("c", "fff");
    label.textContent = item.label || "";

    // ASSEMBLE
    trigger.appendChild(icon);
    trigger.appendChild(label);

    div.appendChild(trigger);
    grid.appendChild(div);

  });

}


// QR POPUP
document.addEventListener("click", function (e) {

  const trigger = e.target.closest(".qr-trigger");

  if (!trigger) return;

  const key = trigger.dataset.key.toLowerCase();
  const title = trigger.dataset.title;
  const qr = trigger.dataset.qr;
  const link = trigger.dataset.link;
  const location = trigger.dataset.location;

  const qrTitle = document.getElementById("qr-title");
  const qrImage = document.getElementById("qr-image");
  const qrLink = document.getElementById("qr-link");
  const qrShare = document.getElementById("qr-share");

  if (!qrTitle || !qrImage || !qrLink) return;

  qrTitle.textContent = title;
  qrImage.src = qr;

  // RESET
  qrLink.replaceChildren();
  qrLink.style.display = "none";

  if (qrShare) {
    qrShare.style.display = "none";
  }


  // OFFLINE QR: NO CLICKABLE LINK
  if (key.includes("offline")) {
    return;
  }


  // PREPARE LINK
  let href = link;
  let displayText = link;


  // ONLINE VCARD
  if (key === "onlinevcard") {

    displayText = trigger.dataset.display || link;

  }


  // EMAIL
  if (key.startsWith("email")) {

    href = link.startsWith("mailto:")
      ? link
      : `mailto:${link}`;

  }


  // PHONE / MOBILE / LANDLINE / FAX
  else if (
    key.startsWith("mobile") ||
    key.startsWith("phone") ||
    key.startsWith("landline") ||
    key === "fax"
  ) {

    href = link.startsWith("tel:")
      ? link
      : `tel:${link}`;

  }


  // SMS
  else if (key === "sms") {

    href = link.startsWith("sms:")
      ? link
      : `sms:${link}`;

  }


  // LOCATION / ADDRESS
  const locationKeys = [
    "location",
    "location1",
    "location2",
    "location3",
    "address",
    "address1",
    "address2",
    "address3",
    "googlemaps",
    "waze",
    "openstreetmap"
  ];

  if (locationKeys.includes(key)) {

    displayText = location || link;

  }


  // CREATE CLICKABLE LINK
  if (href) {

    const a = document.createElement("a");
    a.href = href;
    a.textContent = displayText;

    a.style.setProperty("color", "#000000", "important");
    a.style.setProperty("text-decoration", "none", "important");

    // Open web links in a new tab
    if (/^https?:\/\//i.test(href)) {

      a.target = "_blank";
      a.rel = "noopener noreferrer";

    }

    qrLink.appendChild(a);
    qrLink.style.display = "block";

  }


  // SHARE QR: SHOW ADDTOANY
  if (key === "share" && qrShare) {

    qrShare.style.display = "block";

    window.a2a_config = window.a2a_config || {};

    window.a2a_config.linkurl = link;
    window.a2a_config.linkname = document.title;

    if (window.a2a) {
      window.a2a.init_all();
    }

  }

});