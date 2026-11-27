import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🎬 Creating BoliKhata demo video with FFmpeg...\n');

const screenshotsDir = path.join(__dirname, 'demo-screenshots');
const outputVideo = path.join(__dirname, 'bolikhata-demo.mp4');

// Scene durations (in seconds)
const scenes = [
  { file: '01-intro.png', duration: 5 },           // 0:00-0:05
  { file: '02-presets.png', duration: 10 },        // 0:05-0:15
  { file: '03-preset1-clicked.png', duration: 10 }, // 0:15-0:25
  { file: '04-calculations.png', duration: 10 },    // 0:25-0:35
  { file: '05-payment.png', duration: 12 },         // 0:35-0:47
  { file: '06-receipt.png', duration: 8 },          // 0:47-0:55
  { file: '07-back-to-top.png', duration: 10 },     // 0:55-1:05
  { file: '08-preset3-clicked.png', duration: 12 }, // 1:05-1:17
  { file: '09-fraud-warning.png', duration: 10 },   // 1:17-1:27
  { file: '10-history.png', duration: 10 },         // 1:27-1:37
  { file: '11-stats.png', duration: 15 },           // 1:37-1:52
  { file: '12-final.png', duration: 15 },           // 1:52-2:07
];

console.log('📝 Creating FFmpeg concat file...');

// Create concat file for FFmpeg
const concatFile = path.join(screenshotsDir, 'concat.txt');
const concatContent = scenes.map(scene =>
  `file '${scene.file}'\nduration ${scene.duration}`
).join('\n') + `\nfile '${scenes[scenes.length - 1].file}'`; // Repeat last frame

fs.writeFileSync(concatFile, concatContent);
console.log('✅ Concat file created\n');

console.log('🎥 Running FFmpeg (this may take 30-60 seconds)...\n');

try {
  // FFmpeg command to create video from images (subtitles added on YouTube)
  const ffmpegCmd = `ffmpeg -y -f concat -safe 0 -i "${concatFile}" -vf "fps=30,format=yuv420p" -c:v libx264 -preset medium -crf 23 "${outputVideo}"`;

  console.log('Command:', ffmpegCmd, '\n');

  execSync(ffmpegCmd, {
    stdio: 'inherit',
    cwd: screenshotsDir
  });

  console.log('\n✅ Video created successfully!\n');
  console.log('📁 Output:', outputVideo);

  // Get file size
  const stats = fs.statSync(outputVideo);
  const fileSizeMB = (stats.size / (1024 * 1024)).toFixed(2);
  console.log('📊 File size:', fileSizeMB, 'MB');

  // Get video duration
  const durationCmd = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${outputVideo}"`;
  const duration = execSync(durationCmd).toString().trim();
  const durationMin = Math.floor(duration / 60);
  const durationSec = Math.floor(duration % 60);
  console.log('⏱️  Duration:', `${durationMin}:${durationSec.toString().padStart(2, '0')}`);

  console.log('\n🎉 Done! Upload this video to YouTube:\n');
  console.log('   ', outputVideo);
  console.log('\n📝 Narration script for voiceover:');
  console.log('   ', path.join(screenshotsDir, 'narration.txt'));

} catch (error) {
  console.error('\n❌ Error creating video:', error.message);
  console.log('\n📝 Manual alternative: Use OBS Studio with narration.txt');
  process.exit(1);
}
