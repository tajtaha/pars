const queries = ["Zahhak Shahnameh miniature", "Kaveh Ahangar Shahnameh", "Zahhak serpent shoulders"];
for (const query of queries) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=10&srsearch=${encodeURIComponent(query)}`;
  const response = await fetch(url, { headers: { "user-agent": "ParsStudentProject/1.0 (educational)" } });
  if (!response.ok) {
    console.log(query, "HTTP", response.status);
    continue;
  }
  const data = await response.json();
  console.log(`\n# ${query}`);
  for (const item of data.query?.search || []) console.log(item.title);
  await new Promise((done) => setTimeout(done, 1500));
}
