const files = [
  "Zahhak enthroned (6125043266).jpg",
  "Baysonghori Shahnameh 6 The tyrant Zahhak is nailed to the walls of a cave in Mount Damavand.jpg",
  "Sultan Muhammad Tiran Zahhak.jpg"
];

for (const file of files) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata|url|size&titles=${encodeURIComponent(`File:${file}`)}`;
  const response = await fetch(url, { headers: { "user-agent": "ParsStudentProject/1.0 (educational)" } });
  if (!response.ok) {
    console.log(file, "HTTP", response.status);
    await new Promise((done) => setTimeout(done, 1500));
    continue;
  }
  const data = await response.json();
  const page = Object.values(data.query.pages)[0];
  const info = page.imageinfo?.[0];
  if (!info) {
    console.log(file, "MISSING");
    await new Promise((done) => setTimeout(done, 1500));
    continue;
  }
  const meta = info.extmetadata || {};
  console.log(JSON.stringify({
    file,
    width: info.width,
    height: info.height,
    license: meta.LicenseShortName?.value || "",
    artist: (meta.Artist?.value || "").replace(/<[^>]*>/g, "").trim(),
    url: info.url
  }));
  await new Promise((done) => setTimeout(done, 1500));
}
