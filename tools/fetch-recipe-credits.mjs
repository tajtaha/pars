const files = [
  "Khoresht-e_fesenjan.jpg",
  "Ghormeh_Sabzi.JPG",
  "Persianmom's_mother's_(persiangrandma)_perfect_tahdig_rice.png",
  "Ash_Reshteh.JPG",
  "Mirza-Qasemi_dish.jpg",
  "Sholezard_for_Nowruz.jpg",
  "Gaz_Candy_From_Iran.jpg",
  "Dizi.jpg"
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

for (const file of files) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata|url&titles=${encodeURIComponent(`File:${file}`)}`;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    const response = await fetch(url, { headers: { "user-agent": "ParsStudentProject/1.0 (educational)" } });
    if (response.status === 429) {
      await wait(2500 * attempt);
      continue;
    }
    if (!response.ok) {
      console.log(file, "HTTP", response.status);
      break;
    }
    const data = await response.json();
    const page = Object.values(data.query.pages)[0];
    const info = page.imageinfo?.[0];
    if (!info) {
      console.log(file, "MISSING");
      break;
    }
    const meta = info.extmetadata || {};
    const artist = (meta.Artist?.value || "").replace(/<[^>]*>/g, "").trim();
    console.log(JSON.stringify({
      file,
      license: meta.LicenseShortName?.value || "",
      licenseUrl: meta.LicenseUrl?.value || "",
      artist,
      url: info.url
    }));
    break;
  }
  await wait(1500);
}
