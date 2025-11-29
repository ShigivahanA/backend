const { execSync } = require("child_process");
const fs = require("fs");

module.exports = async function compressPDF(input, output, targetKB) {
  // Ghostscript compression levels
  const levels = ["/screen", "/ebook", "/printer", "/prepress"];

  for (const level of levels) {
    console.log(`Trying level: ${level}`);

    execSync(
      `gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 \
       -dPDFSETTINGS=${level} -dNOPAUSE -dQUIET -dBATCH \
       -sOutputFile=${output} ${input}`
    );

    const sizeKB = fs.statSync(output).size / 1024;

    console.log(`Output size: ${Math.round(sizeKB)} KB`);

    if (sizeKB <= targetKB) break;
  }

  return true;
};
