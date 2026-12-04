// Horizon Health Benefits — homepage JS
// Stamps the footer year. "Request a Call" now goes to /request-a-call,
// the CRM's lead form served on this domain (see vercel.json).

document.getElementById("year").textContent = new Date().getFullYear();
