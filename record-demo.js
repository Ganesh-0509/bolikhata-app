const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// Demo script with timestamps and narration
const DEMO_SCRIPT = [
  {
    timestamp: '0:00',
    duration: 5000,
    action: 'intro',
    title: '🎤 BoliKhata',
    subtitle: 'Voice-First Mandi Accounting',
    narration: 'BoliKhata - Voice-First Accounting for India\'s Agricultural Markets'
  },
  {
    timestamp: '0:05',
    duration: 8000,
    action: 'problem',
    title: 'THE PROBLEM',
    subtitle: 'Paper slips BANNED (April 2024)\nTyping takes 90 seconds\nAuctions last 15 seconds',
    narration: 'In April 2024, India\'s High Court banned paper accounting in mandis due to fraud. But digital tools take 90 seconds per transaction, while auctions last just 15 seconds.'
  },
  {
    timestamp: '0:13',
    duration: 7000,
    action: 'load-app',
    title: 'THE SOLUTION',
    subtitle: 'Voice-First • 15 Seconds • Zero Training',
    narration: 'BoliKhata uses voice input to digitize transactions in just 15 seconds - as fast as the auction itself.'
  },
  {
    timestamp: '0:20',
    duration: 10000,
    action: 'show-presets',
    title: 'DEMO MODE',
    subtitle: '3 Perfect Examples Ready',
    narration: 'The app works with voice in Hindi, English, and Punjabi. For this demo, we\'ll use preset examples to show the parsing quality.'
  },
  {
    timestamp: '0:30',
    duration: 15000,
    action: 'click-preset-1',
    title: 'TRANSACTION 1',
    subtitle: 'Lot 34, Rameshwar Singh, 40 bags chana',
    narration: 'Watch how natural speech gets parsed into structured accounting. The agent says: Lot 34, Rameshwar Singh, desi chana, 40 katta, 2 kilo katoti, rate 5280, buyer Mahadev Traders.'
  },
  {
    timestamp: '0:45',
    duration: 12000,
    action: 'show-calculations',
    title: 'BIS-COMPLIANT CALCULATIONS',
    subtitle: 'Gross 2000kg → Net 1896.8kg → ₹100,151',
    narration: 'The system automatically calculates: gross weight, BIS-standard tare weight, moisture deduction, net weight, and final payment - all in real-time.'
  },
  {
    timestamp: '0:57',
    duration: 8000,
    action: 'show-receipt',
    title: 'INSTANT RECEIPT',
    subtitle: 'WhatsApp-Ready • Copy-Paste',
    narration: 'A WhatsApp-formatted receipt is generated instantly, ready to send to the farmer. No manual typing needed.'
  },
  {
    timestamp: '1:05',
    duration: 12000,
    action: 'click-preset-3',
    title: 'FRAUD DETECTION',
    subtitle: 'Excessive katoti flagged automatically',
    narration: 'Here\'s the killer feature: automatic fraud detection. When katoti exceeds 3 kilograms per bag, the system flags it immediately with a prominent warning.'
  },
  {
    timestamp: '1:17',
    duration: 8000,
    action: 'show-fraud-warning',
    title: '⚠️ FRAUD ALERT',
    subtitle: 'Katoti 3kg > Legal Limit\nRate Below MSP',
    narration: 'This transaction has excessive moisture deduction and is below minimum support price - both red flags for potential fraud.'
  },
  {
    timestamp: '1:25',
    duration: 10000,
    action: 'show-history',
    title: 'TRANSACTION HISTORY',
    subtitle: 'All transactions saved locally',
    narration: 'All transactions are saved locally with running totals. The app works completely offline - essential for rural mandis with poor connectivity.'
  },
  {
    timestamp: '1:35',
    duration: 8000,
    action: 'show-stats',
    title: 'AGGREGATE STATISTICS',
    subtitle: 'Total lots, bags, weight, value',
    narration: 'Aggregate statistics are calculated in real-time: total lots, bags, weight, and turnover for the day.'
  },
  {
    timestamp: '1:43',
    duration: 12000,
    action: 'technical',
    title: 'THE INNOVATION',
    subtitle: 'LLM Parser for Mandi Dialect\nHindi-English-Punjabi Mix',
    narration: 'The core innovation is our LLM-powered parser that understands mandi dialect. It converts Hindi words like "chalis katta" to 40 bags, and "baawan sau assi" to rupees 5280.'
  },
  {
    timestamp: '1:55',
    duration: 15000,
    action: 'impact',
    title: 'THE IMPACT',
    subtitle: '1.2M agents • ₹12,500 crore protected\n1.3 billion hours saved annually',
    narration: 'At scale, BoliKhata can protect 12,500 crore rupees annually across 1.2 million commission agents, saving 1.3 billion person-hours in manual reconciliation.'
  },
  {
    timestamp: '2:10',
    duration: 10000,
    action: 'business',
    title: 'BUSINESS MODEL',
    subtitle: '₹299/month • Saves ₹2,000/month\n10x ROI for agents',
    narration: 'The business model is simple: charge 299 rupees per month, which saves agents 2000 rupees in time and prevents audit penalties. It pays for itself many times over.'
  },
  {
    timestamp: '2:20',
    duration: 10000,
    action: 'deployment',
    title: 'READY TO DEPLOY',
    subtitle: 'Docker • Offline-First • No API Keys',
    narration: 'The system is production-ready: runs in Docker, works offline by default, and requires no API keys to function. It\'s built for the real constraints of rural India.'
  },
  {
    timestamp: '2:30',
    duration: 15000,
    action: 'comparison',
    title: '15 SECONDS vs 90 SECONDS',
    subtitle: '6× Faster • Zero Training • Natural Speech',
    narration: 'Bottom line: BoliKhata is 6 times faster than typing, requires zero training, and works with natural speech. This is how India\'s agricultural markets should work.'
  },
  {
    timestamp: '2:45',
    duration: 15000,
    action: 'closing',
    title: '🏆 BoliKhata',
    subtitle: 'Voice-First for India\nBuilt for Scaler × Wispr Flow 2026',
    narration: 'BoliKhata. Voice-first accounting for India. Built for the Scaler and Wispr Flow hackathon 2026. Thank you.'
  }
];

async function recordDemo() {
  console.log('🎬 Starting demo recording...\n');

  // Create screenshots directory
  const screenshotsDir = path.join(__dirname, 'demo-screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir);
  }

  // Launch browser
  const browser = await chromium.launch({
    headless: false, // Show browser for recording
    args: ['--start-maximized']
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: {
      dir: screenshotsDir,
      size: { width: 1920, height: 1080 }
    }
  });

  const page = await context.newPage();

  console.log('📱 Opening BoliKhata app...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Record each scene
  for (let i = 0; i < DEMO_SCRIPT.length; i++) {
    const scene = DEMO_SCRIPT[i];
    console.log(`\n🎬 Scene ${i + 1}/${DEMO_SCRIPT.length}: ${scene.title}`);
    console.log(`   ${scene.timestamp} - ${scene.subtitle}`);
    console.log(`   Narration: ${scene.narration}`);

    const filename = `${String(i + 1).padStart(2, '0')}-${scene.action}.png`;

    switch (scene.action) {
      case 'intro':
        await page.waitForTimeout(1000);
        break;

      case 'problem':
        // Scroll to show the header
        await page.evaluate(() => window.scrollTo(0, 0));
        break;

      case 'load-app':
        // Show the full app interface
        await page.evaluate(() => window.scrollTo(0, 0));
        break;

      case 'show-presets':
        // Scroll to show preset buttons
        await page.evaluate(() => {
          const voiceInput = document.querySelector('button');
          if (voiceInput) voiceInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        await page.waitForTimeout(1000);
        break;

      case 'click-preset-1':
        // Click first preset button
        const preset1 = page.locator('button:has-text("Preset 1")');
        await preset1.scrollIntoViewIfNeeded();
        await preset1.click();
        await page.waitForTimeout(2000);
        break;

      case 'show-calculations':
        // Scroll to show calculations
        await page.evaluate(() => {
          const calc = document.querySelector('h3:has-text("Weight Calculations")');
          if (calc) calc.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        await page.waitForTimeout(1000);
        break;

      case 'show-receipt':
        // Scroll to show receipt buttons
        await page.evaluate(() => {
          const receipt = document.querySelector('button:has-text("Copy Receipt")');
          if (receipt) receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        await page.waitForTimeout(1000);
        break;

      case 'click-preset-3':
        // Scroll back to top
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(1000);

        // Click third preset button (fraud case)
        const preset3 = page.locator('button:has-text("Preset 3")');
        await preset3.scrollIntoViewIfNeeded();
        await preset3.click();
        await page.waitForTimeout(2000);
        break;

      case 'show-fraud-warning':
        // Scroll to show fraud warning banner
        await page.evaluate(() => {
          const warning = document.querySelector('.bg-yellow-50');
          if (warning) warning.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        await page.waitForTimeout(1000);
        break;

      case 'show-history':
        // Scroll to show transaction history
        await page.evaluate(() => {
          const history = document.querySelector('h2:has-text("Transaction History")');
          if (history) history.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        await page.waitForTimeout(1000);
        break;

      case 'show-stats':
        // Keep showing history stats
        await page.waitForTimeout(500);
        break;

      case 'technical':
      case 'impact':
      case 'business':
      case 'deployment':
      case 'comparison':
        // These will be overlay screens - just capture current state
        await page.waitForTimeout(500);
        break;

      case 'closing':
        await page.evaluate(() => window.scrollTo(0, 0));
        break;
    }

    // Take screenshot
    await page.screenshot({
      path: path.join(screenshotsDir, filename),
      fullPage: false
    });

    console.log(`   ✅ Screenshot saved: ${filename}`);

    // Wait for scene duration
    await page.waitForTimeout(scene.duration);
  }

  console.log('\n✅ Demo recording complete!');
  console.log(`\n📁 Screenshots saved to: ${screenshotsDir}`);

  // Save video
  await context.close();
  await browser.close();

  // Generate subtitle file (SRT format)
  generateSubtitles();

  // Generate narration script
  generateNarrationScript();

  console.log('\n🎉 All files generated!');
  console.log('\nNext steps:');
  console.log('1. Use FFmpeg to combine screenshots into video');
  console.log('2. Add subtitles from subtitles.srt');
  console.log('3. Record voiceover using narration.txt');
  console.log('4. Combine everything with: npm run create-video');
}

function generateSubtitles() {
  let srtContent = '';
  let counter = 1;

  DEMO_SCRIPT.forEach((scene, index) => {
    const startTime = scene.timestamp;
    const startSeconds = timeToSeconds(startTime);
    const endSeconds = startSeconds + (scene.duration / 1000);

    srtContent += `${counter}\n`;
    srtContent += `${formatSRTTime(startSeconds)} --> ${formatSRTTime(endSeconds)}\n`;
    srtContent += `${scene.title}\n`;
    srtContent += `${scene.subtitle}\n\n`;

    counter++;
  });

  fs.writeFileSync(
    path.join(__dirname, 'demo-screenshots', 'subtitles.srt'),
    srtContent
  );

  console.log('\n✅ Subtitles generated: subtitles.srt');
}

function generateNarrationScript() {
  let scriptContent = '# BoliKhata Demo Video Narration Script\n\n';
  scriptContent += 'Read this script while recording voiceover. Timing is marked for each segment.\n\n';
  scriptContent += '---\n\n';

  DEMO_SCRIPT.forEach((scene, index) => {
    scriptContent += `## ${scene.timestamp} - ${scene.title}\n\n`;
    scriptContent += `**On Screen:** ${scene.subtitle.replace(/\n/g, ' • ')}\n\n`;
    scriptContent += `**Narration:**\n${scene.narration}\n\n`;
    scriptContent += `**Duration:** ${scene.duration / 1000} seconds\n\n`;
    scriptContent += '---\n\n';
  });

  scriptContent += '\n## Total Duration: ~3 minutes\n';
  scriptContent += '\n**Recording Tips:**\n';
  scriptContent += '- Speak clearly and at moderate pace\n';
  scriptContent += '- Pause briefly between segments\n';
  scriptContent += '- Emphasize key numbers (₹12,500 crore, 15 seconds vs 90 seconds)\n';
  scriptContent += '- Use enthusiastic but professional tone\n';

  fs.writeFileSync(
    path.join(__dirname, 'demo-screenshots', 'narration.txt'),
    scriptContent
  );

  console.log('✅ Narration script generated: narration.txt');
}

function timeToSeconds(timeString) {
  const parts = timeString.split(':');
  const minutes = parseInt(parts[0]);
  const seconds = parseInt(parts[1]);
  return minutes * 60 + seconds;
}

function formatSRTTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

// Run the demo
recordDemo().catch(console.error);
