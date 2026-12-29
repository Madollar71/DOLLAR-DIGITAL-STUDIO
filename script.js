// Put your WhatsApp number here: country code first, no + or spaces (e.g. 2547XXXXXXXX)
const WHATSAPP = "254799255112";

const $ = id => document.getElementById(id);

$("scrub").addEventListener("input", e => {
  const v = +e.target.value, web = v >= 50;
  $("head").style.left = v + "%";
  $("preview").classList.toggle("web", web);
  $("pTitle").textContent = web ? "Web development" : "Video editing";
  $("pText").textContent = web
    ? "A website that looks right on every phone."
    : "Raw clips cut into a video people want to finish.";
});

$("form").addEventListener("submit", e => {
  e.preventDefault();
  if (!WHATSAPP) {
    $("note").textContent = "Messaging isn’t set up yet. Please check back soon.";
    return;
  }
  const msg = `Hi, I'm ${$("name").value}. I need: ${$("service").value}.\n${$("details").value}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

$("year").textContent = new Date().getFullYear();
