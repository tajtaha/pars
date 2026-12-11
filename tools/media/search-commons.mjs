// One-off helper: search Wikimedia Commons for candidate food photographs and
// print title, thumbnail, author, and licence so a human can pick fitting ones.
const terms = process.argv.slice(2);
const api = "https://commons.wikimedia.org/w/api.php";

function strip(html = "") {
  return String(html).replace(/<[^>]*>/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();
}

for (const term of terms) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    origin: "*",
    generator: "search",
    gsrsearch: `${term} filetype:bitmap`,
    gsrnamespace: "6",
    gsrlimit: "10",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "640"
  });
  const response = await fetch(`${api}?${params}`, {
    headers: { "User-Agent": "IranNegasht-content-review/1.0 (contact: tajprogram710@gmail.com)" }
  });
  const data = await response.json();
  const pages = Object.values(data.query?.pages || {});
  console.log(`\n### ${term}`);
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    const meta = info.extmetadata || {};
    console.log(JSON.stringify({
      title: page.title,
      thumb: info.thumburl,
      width: info.width,
      height: info.height,
      author: strip(meta.Artist?.value),
      license: strip(meta.LicenseShortName?.value),
      page: info.descriptionurl
    }));
  }
}
