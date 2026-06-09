const fs = require('fs');
const path = require('path');

const source = fs.readFileSync(
  path.join(__dirname, '..', 'javascript', 'form', 'widget', 'autocomplete.js'),
  'utf8'
);

const removeListMatch = source.match(/removeList:\s*function\(input\)\{([\s\S]*?)\n\t\}/);

if (!removeListMatch) {
  throw new Error('removeList function was not found');
}

const removeListBody = removeListMatch[1];
const hideIndex = removeListBody.indexOf("setStyle('display', 'none')");
const disposeIndex = removeListBody.indexOf('dispose()');

if (hideIndex === -1) {
  throw new Error('removeList must hide the autocomplete list before disposing it');
}

if (disposeIndex === -1) {
  throw new Error('removeList must dispose the autocomplete list');
}

if (hideIndex > disposeIndex) {
  throw new Error('removeList must hide the autocomplete list before dispose()');
}
