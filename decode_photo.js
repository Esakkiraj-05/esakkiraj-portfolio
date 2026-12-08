import fs from 'fs';
import path from 'path';

try {
  const content = fs.readFileSync('f:/porfolio/photo_base64.txt', 'utf8');
  const base64Data = content.replace(/^data:image\/[a-zA-Z]+;base64,/, '').trim();
  const buffer = Buffer.from(base64Data, 'base64');
  const outDir = 'f:/porfolio/portfolio-3d/public';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  fs.writeFileSync(path.join(outDir, 'photo.jpg'), buffer);
  console.log('Successfully written photo.jpg, size:', buffer.length);
} catch (err) {
  console.error('Error extracting photo:', err);
}
