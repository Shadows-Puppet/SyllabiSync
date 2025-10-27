import pkg from 'pdf-parse';
const pdfParse = pkg;


export default async function parseInput(buffer) {
  const data = await pdfParse(buffer);
  console.log(data.text);
  return data.text;
}
