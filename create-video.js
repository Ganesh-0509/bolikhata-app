const { exec } = require('child_process');
const { promisify } = require('util');
const fs = require('fs');
const path = require('path');

const execAsync = promisify(exec);

async function createVideo() {
  console.log('🎬 Creating final demo video with FFmpeg...\n');

  const screenshotsDir = path.join(__dirname, 'demo-screenshots');
  const outputDir = path.join(__dirname, 'final-video');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  try {
    // Check if FFmpeg is installed
    console.log('✅ Checking FFmpeg installation...');
    await execAsync('ffmpeg -version');
    console.log('   FFmpeg found!\n');

    // Step 1: Create video from screenshots (slideshow)
    console.log('📸 Step 1: Creating slideshow from screenshots...');

    const ffmpegCommand = `ffmpeg -y \\
      -framerate 1/5 \\
      -pattern_type glob \\
      -i "${screenshotsDir}/*.png" \\
      -c:v libx264 \\
      -pix_fmt yuv420p \\
      -r 30 \\
      "${outputDir}/video-no-subs.mp4"`;

    await execAsync(ffmpegCommand);
    console.log('   ✅ Base video created\n');

    // Step 2: Add subtitles
    console.log('📝 Step 2: Adding subtitles...');

    const subtitleCommand = `ffmpeg -y \\
      -i "${outputDir}/video-no-subs.mp4" \\
      -vf "subtitles='${screenshotsDir}/subtitles.srt':force_style='FontName=Arial,FontSize=24,PrimaryColour=&HFFFFFF&,OutlineColour=&H000000&,BorderStyle=3'" \\
      "${outputDir}/BoliKhata-Demo-Final.mp4"`;

    await execAsync(subtitleCommand);
    console.log('   ✅ Subtitles added\n');

    // Clean up intermediate file
    fs.unlinkSync(path.join(outputDir, 'video-no-subs.mp4'));

    console.log('🎉 VIDEO CREATED SUCCESSFULLY!\n');
    console.log(`📁 Output: ${path.join(outputDir, 'BoliKhata-Demo-Final.mp4')}\n`);
    console.log('Next steps:');
    console.log('1. Watch the video to verify quality');
    console.log('2. (Optional) Record voiceover using narration.txt');
    console.log('3. (Optional) Add voiceover with: npm run add-audio');
    console.log('4. Upload to YouTube (unlisted or public)');
    console.log('\n✅ DONE!');

  } catch (error) {
    if (error.message.includes('ffmpeg')) {
      console.error('\n❌ ERROR: FFmpeg not found!');
      console.log('\nTo install FFmpeg:');
      console.log('Windows: choco install ffmpeg');
      console.log('Or download from: https://ffmpeg.org/download.html');
    } else {
      console.error('\n❌ Error creating video:', error.message);
    }
    process.exit(1);
  }
}

createVideo().catch(console.error);
