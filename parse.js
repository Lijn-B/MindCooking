// 1. HTML parser voor recepten-bron.html naar recepten.json

const fs = require('fs');
const cheerio = require('cheerio');

// node parse.js     -> recepten-bron.html    naar recepten.json
// node parse.js en  -> recepten-bron-en.html naar recepten-en.json
const taal = process.argv[2] || 'nl-BE';
const achtervoegsel = taal === 'nl-BE' ? '' : '-' + taal;

const html = fs.readFileSync(`public/recepten-bron${achtervoegsel}.html`, 'utf-8');
const $ = cheerio.load(html);

const recepten = [];

$('wf-image-tile').each((_, el) => {
  const $el = $(el);
  const linkEl = $el.find('a');
  const title = $el.find('.wf-image-tile__title').text().trim();
  const image = linkEl.find('img').attr('src');
  const link = 'https://cookidoo.be' + linkEl.attr('href');

  if (title && image && link) {
    recepten.push({ title, image, link });
  }
});

fs.writeFileSync(`public/recepten${achtervoegsel}.json`, JSON.stringify(recepten, null, 2));
console.log(`✅ ${recepten.length} recepten opgeslagen in recepten${achtervoegsel}.json`);
