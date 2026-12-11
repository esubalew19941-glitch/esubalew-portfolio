const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");
const nav = document.getElementById("nav");

document.getElementById("menuToggle").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

async function loadMap() {
  try {
    const response = await fetch("/api/config");
    const config = await response.json();
    const destination = config.mapDestination || "Ethiopia";
    const encoded = encodeURIComponent(destination);
    document.getElementById("mapAddress").textContent = destination;
    document.getElementById("mapFrame").src =
      `https://maps.google.com/maps?q=${encoded}&output=embed`;
    document.getElementById("directionsLink").href =
      `https://www.google.com/maps/dir/?api=1&destination=${encoded}`;
  } catch {
    document.getElementById("mapAddress").textContent = "Location is not configured yet.";
  }
}
loadMap();

form.addEventListener("submit", async event => {
  event.preventDefault();
  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  statusText.textContent = "Sending…";
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not send your message.");
    statusText.textContent = result.message;
    form.reset();
  } catch (error) {
    statusText.textContent = error.message || "Something went wrong. Please try again.";
  } finally {
    button.disabled = false;
  }
});