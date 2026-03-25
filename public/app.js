let map = L.map('map').setView([-1.286389, 36.817223], 13); // Nairobi default

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: "Map data © OpenStreetMap"
}).addTo(map);

let userLocation = { lat: 0, lng: 0 };

// Get user location
navigator.geolocation.getCurrentPosition((pos) => {
  userLocation.lat = pos.coords.latitude;
  userLocation.lng = pos.coords.longitude;

  map.setView([userLocation.lat, userLocation.lng], 15);
});

// Load reports
async function loadReports() {
  const res = await fetch("/reports");
  const data = await res.json();

  data.forEach(report => {
    L.marker([report.lat, report.lng])
      .addTo(map)
      .bindPopup(`<b>${report.type}</b><br>${report.description}`);
  });
}

loadReports();

// Submit report
document.getElementById("reportForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const description = document.getElementById("description").value;
  const type = document.getElementById("type").value;

  await fetch("/report", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      description,
      type,
      lat: userLocation.lat,
      lng: userLocation.lng
    })
  });

  alert("Report submitted!");
  location.reload();
});