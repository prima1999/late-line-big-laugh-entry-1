import { mkdirSync as makeDirectory, writeFileSync as writeTextFile } from "node:fs";
import { join as joinPath } from "node:path";

const apology = "Sorry I'm late —";
const mishap = "my house keys hid so well";
const impulse = "I nearly applied to work remotely";
const location = "from my own hallway, wearing one sock.";
const excuse: string = [apology, mishap, impulse, location].join(" ");

const outputDirectory: string = "/output";
makeDirectory(outputDirectory, { recursive: true });
writeTextFile(joinPath(outputDirectory, "entry.txt"), `${excuse}\n`, "utf8");
