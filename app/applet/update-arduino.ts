import fs from 'fs';
import path from 'path';

const baseDir = path.join(process.cwd(), 'public', 'content', 'arduino');

// Remove existing arduino directory to clear out the years
if (fs.existsSync(baseDir)) {
  fs.rmSync(baseDir, { recursive: true, force: true });
}

fs.mkdirSync(baseDir, { recursive: true });

const arduinoProjects = [
  { id: 'blink-led', title: 'Blink LED' },
  { id: 'auto-light', title: 'AutoLight (using LDR)' },
  { id: 'auto-fan', title: 'Auto Fan (using LM35)' },
  { id: 'door-alarm', title: 'Door-Alarm (magnetic switch)' }
];

const manifest = {
  language: 'arduino',
  displayName: 'Arduino',
  description: 'Hardware programming and circuits',
  years: []
};

arduinoProjects.forEach(proj => {
  const projDir = path.join(baseDir, proj.id);
  fs.mkdirSync(projDir, { recursive: true });

  const entry = {
    id: proj.id,
    title: proj.title,
    folder: proj.id,
    questionFile: 'question.md',
    bg: 'bg.jpg',
    codeFile: 'code.ino',
    componentsFile: 'components.json',
    schematicImage: 'schematic.png',
    algorithmImage: 'algorithm.png'
  };

  fs.writeFileSync(path.join(projDir, 'question.md'), `# ${proj.title}\n\nThis is the practical question for ${proj.title}.`);
  fs.writeFileSync(path.join(projDir, 'code.ino'), `// Arduino code for ${proj.title}\nvoid setup() {\n  // Setup code\n}\n\nvoid loop() {\n  // Main code\n}`);
  
  const components = ["Arduino UNO; 1", "Breadboard; 1", "Jumper wires; 5"];
  if (proj.id === 'blink-led') components.push("LED; 1", "220Ω resistor; 1");
  if (proj.id === 'auto-light') components.push("LDR; 1", "10kΩ resistor; 1", "LED; 1");
  if (proj.id === 'auto-fan') components.push("LM35 Temperature Sensor; 1", "DC Motor; 1", "Transistor; 1");
  if (proj.id === 'door-alarm') components.push("Magnetic Switch; 1", "Buzzer; 1");

  fs.writeFileSync(path.join(projDir, 'components.json'), JSON.stringify({
    title: proj.title,
    components: components
  }, null, 2));

  manifest.years.push(entry);
});

fs.writeFileSync(path.join(baseDir, 'manifest.json'), JSON.stringify(manifest, null, 2));

console.log('Arduino content updated successfully.');
