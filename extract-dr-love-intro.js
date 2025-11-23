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

// 2. Extract Dr. Love Intro Section
// Search for unique text in this section
const marker = "Hi, I’m Dr. Robert Love"; // Note the smart quote ’ might be encoded or different, let's try a substring if this fails
// Actually, let's use a safer marker that is likely plain text
const markerSafe = "Robert Love";

// Let's try to find the specific section. 
// It has class "bg-[url('../../ecom/img/bg-hero.jpg')]" or similar in the original, 
// but in the inlined version, it might be different.
// Let's look for the text "Most Followed" which is in the H1/H2 of this section.
const marker2 = "Most Followed";

const markerIndex = html.indexOf(marker2);

if (markerIndex === -1) {
    console.error('❌ Could not find marker:', marker2);
    process.exit(1);
}

// Find the opening <section> before the marker
const sectionStart = html.lastIndexOf('<section', markerIndex);

// Find the closing </section> after the marker
const sectionEnd = html.indexOf('</section>', markerIndex) + '</section>'.length;

if (sectionStart === -1 || sectionEnd === -1) {
    console.error('❌ Could not isolate Dr. Love Intro section tags');
    process.exit(1);
}

const sectionHtml = html.substring(sectionStart, sectionEnd);

// 3. Combine and Save
const finalContent = mediaQueryStyles + sectionHtml;
const outputFile = path.join(__dirname, 'shopify-dr-love-intro.html');

fs.writeFileSync(outputFile, finalContent, 'utf8');
console.log('✅ Extracted Dr. Love Intro section to shopify-dr-love-intro.html');
console.log('📍 File location:', outputFile);
