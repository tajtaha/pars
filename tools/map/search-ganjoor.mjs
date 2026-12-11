const response = await fetch("https://ganjoor.net/nezami/5ganj/khosro-shirin/sh1", { headers: { "user-agent": "Mozilla/5.0" } });
const html = await response.text();
const bodyStart = html.indexOf('<div class="b" id="bn1">');
const bodyEnd = html.indexOf("</article>");
const body = html.slice(bodyStart, bodyEnd);
const verses = [...body.matchAll(/<div class="m[12]"><p>([^<]+)<\/p><\/div>/g)].map((m) => m[1]);
console.log(verses.slice(0, 8).join("\n"));
console.log("title", html.match(/<title>([^<]+)/)?.[1]);
