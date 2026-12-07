import fs from "node:fs";

const now = new Date().toUTCString();
let jokeBlock = `**Daily Joke (${now})**\n> Could not fetch a joke today.`;

try {
  const response = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await response.json();
  jokeBlock = `**Daily Joke (${now})**\n> **Setup:** ${data.setup}\n>\n> **Punchline:** ${data.punchline}`;
} catch (error) {
  jokeBlock = `**Daily Joke (${now})**\n> Could not fetch a joke today: ${error.message}`;
}

fs.writeFileSync("greeting.txt", `${jokeBlock}\n`, "utf8");

const readmePath = "README.md";
const readme = fs.readFileSync(readmePath, "utf8");
const startMarker = "<!-- JOKE:START -->";
const endMarker = "<!-- JOKE:END -->";

if (readme.includes(startMarker) && readme.includes(endMarker)) {
  const before = readme.slice(0, readme.indexOf(startMarker) + startMarker.length);
  const after = readme.slice(readme.indexOf(endMarker));
  const updatedReadme = `${before}\n${jokeBlock}\n${after}`;
  fs.writeFileSync(readmePath, updatedReadme, "utf8");
}

console.log(jokeBlock);
