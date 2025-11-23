const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'index-all-inline.html');
const html = fs.readFileSync(inputFile, 'utf8');

// 1. Extract Media Queries
const styleMatch = html.match(/<style[^>]*>[\s\S]*?<\/style>/gi);
let mediaQueryStyles = '';
if (styleMatch) {
    mediaQueryStyles = styleMatch.join('\n') + '\n\n';
}

// 2. Extract Introducing ROAR Section
// Search for unique text in this section
const marker = "ROAR Lion’s Mane"; // Note smart quote
// Or "ROAR" with the specific styling
const marker2 = "ROAR";

// Let's find the section that contains the product reveal.
// It has the text "world’s first and only brain health solution"
const marker3 = "world’s first and only brain health solution";

const markerIndex = html.indexOf(marker3);

if (markerIndex === -1) {
    console.error('❌ Could not find marker:', marker3);
    process.exit(1);
}

// Find the opening <section> before the marker
const sectionStart = html.lastIndexOf('<section', markerIndex);

// Find the closing </section> after the marker
const sectionEnd = html.indexOf('</section>', markerIndex) + '</section>'.length;

if (sectionStart === -1 || sectionEnd === -1) {
    console.error('❌ Could not isolate Introducing ROAR section tags');
    process.exit(1);
}

const sectionHtml = html.substring(sectionStart, sectionEnd);

// 3. Combine and Save
const finalContent = mediaQueryStyles + sectionHtml;
const outputFile = path.join(__dirname, 'shopify-introducing-roar.html');

fs.writeFileSync(outputFile, finalContent, 'utf8');
console.log('✅ Extracted Introducing ROAR section to shopify-introducing-roar.html');
console.log('📍 File location:', outputFile);
