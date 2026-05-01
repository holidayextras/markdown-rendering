const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: content };

  const meta = {};
  for (const line of match[1].split('\n')) {
    const [key, ...rest] = line.split(':');
    if (key && rest.length) meta[key.trim()] = rest.join(':').trim();
  }
  return { meta, body: match[2] };
}

function render(markdownPath, dataOverride = null) {
  const raw = fs.readFileSync(markdownPath, 'utf-8');
  const { meta } = parseFrontmatter(raw);

  let data = dataOverride;
  if (!data && meta.data) {
    const dataPath = path.resolve(path.dirname(markdownPath), meta.data);
    data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  }

  const templatePath = path.join(__dirname, 'views', `${meta.template}.ejs`);
  const template = fs.readFileSync(templatePath, 'utf-8');

  return ejs.render(template, {
    title: meta.title || 'Page',
    ...(data || {}),
    filename: templatePath,
  });
}

module.exports = { render, parseFrontmatter };
