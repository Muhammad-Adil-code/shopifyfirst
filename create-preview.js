const fs = require('fs');
const path = require('path');

const sectionFile = process.argv[2];
if (!sectionFile) {
    console.error('Usage: node create-preview.js <filename>');
    process.exit(1);
}

const inputPath = path.join(__dirname, sectionFile);
const htmlContent = fs.readFileSync(inputPath, 'utf8');

const previewHtml = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Preview: ${sectionFile}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@200;400;700&family=Lora:wght@400;700&family=Open+Sans:wght@400;700&display=swap" rel="stylesheet">
    <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            'gold-600': '#D4AF37',
            'gold-700': '#C5A028',
            'gold-800': '#B8860B',
            'gold-900': '#9B7A0A',
          }
        }
      }
    }
  </script>
</head>
<body style="margin: 0; padding: 0;">
    ${htmlContent}
</body>
</html>
`;

const outputPath = path.join(__dirname, 'preview-' + sectionFile);
fs.writeFileSync(outputPath, previewHtml, 'utf8');
console.log(`✅ Created preview file: preview-${sectionFile}`);
