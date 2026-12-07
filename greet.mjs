import fs from "node:fs";

const now = new Date().toUTCString();
let content = `Daily Update (${now})\n\n`;

try {
  const response = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await response.json();
  content += `Setup: ${data.setup}\nPunchline: ${data.punchline}\n`;
} catch (error) {
  content += `Could not fetch a joke today: ${error.message}\n`;
}

fs.writeFileSync("greeting.txt", content, "utf8");
console.log(content);
