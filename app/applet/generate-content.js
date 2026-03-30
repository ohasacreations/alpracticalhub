import fs from 'fs';
import path from 'path';

const languages = [
  { id: 'sql', name: 'SQL', desc: 'Database querying and management' },
  { id: 'html', name: 'HTML', desc: 'Web page structure and content' },
  { id: 'python', name: 'Python', desc: 'Programming and logic' },
  { id: 'arduino', name: 'Arduino', desc: 'Hardware programming and circuits' },
  { id: 'css', name: 'CSS', desc: 'Styling and layout' },
  { id: 'php', name: 'PHP', desc: 'Server-side scripting' }
];

const startYear = 2011;
const endYear = 2025;

const baseDir = path.join(process.cwd(), 'public', 'content');

if (!fs.existsSync(baseDir)) {
  fs.mkdirSync(baseDir, { recursive: true });
}

languages.forEach(lang => {
  const langDir = path.join(baseDir, lang.id);
  if (!fs.existsSync(langDir)) {
    fs.mkdirSync(langDir, { recursive: true });
  }

  const manifest = {
    language: lang.id,
    displayName: lang.name,
    description: lang.desc,
    years: []
  };

  for (let year = startYear; year <= endYear; year++) {
    const yearStr = year.toString();
    const yearDir = path.join(langDir, yearStr);
    
    if (!fs.existsSync(yearDir)) {
      fs.mkdirSync(yearDir, { recursive: true });
    }

    // Add to manifest
    const entry = {
      id: yearStr,
      title: `${year} AL Practical`,
      folder: yearStr,
      questionFile: 'question.md',
      bg: 'bg.jpg'
    };

    // Create basic files based on language
    fs.writeFileSync(path.join(yearDir, 'question.md'), `# ${year} AL Practical - ${lang.name}\n\nThis is the question for ${year}.`);
    
    if (lang.id === 'sql') {
      entry.hasDb = true;
      entry.dbFile = 'db.sqlite';
      entry.erImage = 'er.png';
      entry.sampleQueries = 'sample_queries.sql';
      fs.writeFileSync(path.join(yearDir, 'sample_queries.sql'), `-- Sample queries for ${year}\nSELECT * FROM users;`);
    } else if (lang.id === 'html') {
      entry.htmlFile = 'index.html';
      fs.writeFileSync(path.join(yearDir, 'index.html'), `<!DOCTYPE html>\n<html>\n<head>\n<title>${year} HTML</title>\n</head>\n<body>\n<h1>Hello ${year}</h1>\n</body>\n</html>`);
    } else if (lang.id === 'python') {
      entry.codeFile = 'solution.py';
      fs.writeFileSync(path.join(yearDir, 'solution.py'), `# Python solution for ${year}\nprint("Hello ${year}")`);
    } else if (lang.id === 'arduino') {
      entry.codeFile = 'code.ino';
      entry.componentsFile = 'components.json';
      entry.schematicImage = 'schematic.png';
      entry.algorithmImage = 'algorithm.png';
      fs.writeFileSync(path.join(yearDir, 'code.ino'), `// Arduino code for ${year}\nvoid setup() {}\nvoid loop() {}`);
      fs.writeFileSync(path.join(yearDir, 'components.json'), JSON.stringify({
        title: `${year} Project`,
        components: ["Arduino UNO; 1", "LED; 1", "Resistor; 1"]
      }, null, 2));
    } else if (lang.id === 'css') {
      entry.cssFile = 'style.css';
      entry.htmlFile = 'index.html';
      fs.writeFileSync(path.join(yearDir, 'style.css'), `/* CSS for ${year} */\nbody { background: #333; color: white; }`);
      fs.writeFileSync(path.join(yearDir, 'index.html'), `<!DOCTYPE html>\n<html>\n<head>\n<link rel="stylesheet" href="style.css">\n</head>\n<body>\n<h1>Styled ${year}</h1>\n</body>\n</html>`);
    } else if (lang.id === 'php') {
      entry.codeFile = 'examples.php';
      fs.writeFileSync(path.join(yearDir, 'examples.php'), `<?php\n// PHP code for ${year}\necho "Hello ${year}";\n?>`);
    }

    manifest.years.push(entry);
  }

  fs.writeFileSync(path.join(langDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
});

console.log('Content structure generated successfully.');
