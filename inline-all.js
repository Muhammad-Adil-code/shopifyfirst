const fs = require('fs');
const path = require('path');
const juice = require('juice');

console.log('Reading index.html...');
const htmlPath = path.join(__dirname, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

console.log('Inlining CSS (this may take a moment)...');
const inlined = juice(html, {
    preserveMediaQueries: true,
    preserveFontFaces: true,
    removeStyleTags: true,
    webResources: {
        relativeTo: __dirname
    }
});

// Fix image paths globally (../images/ -> images/)
// Since the HTML is in the same dir as images, we just need images/
const fixedHtml = inlined.replace(/\.\.\/images\//g, 'images/');

const outputPath = path.join(__dirname, 'index-all-inline.html');
fs.writeFileSync(outputPath, fixedHtml, 'utf8');

console.log('✅ Created index-all-inline.html with all CSS inlined.');
