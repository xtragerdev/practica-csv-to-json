const fs = require("fs");
const path = require("path");

const inputFilePath = path.join(__dirname, "fictional_characters_db_v2.csv");
const outputFilePath = path.join(__dirname, "fictional_characters_db_v2.json");

function csvToObjectArray(csvContent) {
  const [headerLine, ...dataLines] = csvContent
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "");

  const headers = headerLine.split(",").map((header) => header.trim());

  return dataLines.map((line) => {
    const values = line.split(",").map((value) => value.trim());

    return headers.reduce((object, header, index) => {
      object[header] = values[index] ?? "";
      return object;
    }, {});
  });
}

function main() {
  const csvContent = fs.readFileSync(inputFilePath, "utf8");
  const characters = csvToObjectArray(csvContent);

  fs.writeFileSync(outputFilePath, JSON.stringify(characters, null, 2), "utf8");

  console.log(`Archivo JSON generado en: ${outputFilePath}`);
  console.log(`Registros convertidos: ${characters.length}`);
}

main();
