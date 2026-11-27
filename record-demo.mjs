import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function recordDemo() {
  console.log('🎬 Starting BoliKhata demo recording...\n');

  const screenshotsDir = path.join(__dirname, 'demo-screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir);
  }

  console.log('📁 Screenshots will be saved to:', screenshotsDir);
  console.log('🌐 Connecting to http://localhost:3000...\n');

  const browser = await chromium.launch({
    headless: true,
    args: ['--disable-web-security']
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1
  });

  const page = await context.newPage();

  try {
    // Navigate to app
    console.log('⏳ Loading BoliKhata app...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 10000 });
    await page.waitForTimeout(2000);
    console.log('✅ App loaded successfully\n');

    // Scene 1: Homepage/Intro
    console.log('📸 Scene 1: Homepage - Intro');
    await page.screenshot({
      path: path.join(screenshotsDir, '01-intro.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 01-intro.png\n');
    await page.waitForTimeout(3000);

    // Scene 2: Scroll to show preset buttons
    console.log('📸 Scene 2: Preset Buttons');
    await page.evaluate(() => {
      const buttons = document.querySelector('button');
      if (buttons) buttons.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(screenshotsDir, '02-presets.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 02-presets.png\n');
    await page.waitForTimeout(2000);

    // Scene 3: Click Preset 1
    console.log('📸 Scene 3: Click Preset 1 - Transaction parsing');
    const preset1 = page.locator('text="Preset 1"').first();
    await preset1.scrollIntoViewIfNeeded();
    await preset1.click();
    await page.waitForTimeout(2000);
    console.log('   ✅ Clicked Preset 1');

    await page.screenshot({
      path: path.join(screenshotsDir, '03-preset1-clicked.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 03-preset1-clicked.png\n');
    await page.waitForTimeout(3000);

    // Scene 4: Scroll to show weight calculations
    console.log('📸 Scene 4: Weight Calculations');
    await page.evaluate(() => {
      const calc = Array.from(document.querySelectorAll('h3')).find(h => h.textContent.includes('Weight Calculations'));
      if (calc) calc.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    await page.waitForTimeout(1500);
    await page.screenshot({
      path: path.join(screenshotsDir, '04-calculations.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 04-calculations.png\n');
    await page.waitForTimeout(3000);

    // Scene 5: Scroll to show payment breakdown
    console.log('📸 Scene 5: Payment Breakdown');
    await page.evaluate(() => {
      const payment = Array.from(document.querySelectorAll('h3')).find(h => h.textContent.includes('Payment Breakdown'));
      if (payment) payment.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    await page.waitForTimeout(1500);
    await page.screenshot({
      path: path.join(screenshotsDir, '05-payment.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 05-payment.png\n');
    await page.waitForTimeout(3000);

    // Scene 6: Scroll to show receipt buttons
    console.log('📸 Scene 6: Receipt Generation');
    await page.evaluate(() => {
      const receipt = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Copy Receipt'));
      if (receipt) receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    await page.waitForTimeout(1500);
    await page.screenshot({
      path: path.join(screenshotsDir, '06-receipt.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 06-receipt.png\n');
    await page.waitForTimeout(3000);

    // Scene 7: Scroll back to top for Preset 3
    console.log('📸 Scene 7: Preparing for fraud demo');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    await page.waitForTimeout(2000);
    await page.screenshot({
      path: path.join(screenshotsDir, '07-back-to-top.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 07-back-to-top.png\n');

    // Scene 8: Click Preset 3 (Fraud case)
    console.log('📸 Scene 8: Click Preset 3 - Fraud Detection');
    const preset3 = page.locator('text="Preset 3"').first();
    await preset3.scrollIntoViewIfNeeded();
    await preset3.click();
    await page.waitForTimeout(2000);
    console.log('   ✅ Clicked Preset 3');

    await page.screenshot({
      path: path.join(screenshotsDir, '08-preset3-clicked.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 08-preset3-clicked.png\n');
    await page.waitForTimeout(3000);

    // Scene 9: Show fraud warnings
    console.log('📸 Scene 9: Fraud Warning Banner');
    await page.evaluate(() => {
      const warning = document.querySelector('.bg-yellow-50');
      if (warning) warning.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    await page.waitForTimeout(1500);
    await page.screenshot({
      path: path.join(screenshotsDir, '09-fraud-warning.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 09-fraud-warning.png\n');
    await page.waitForTimeout(4000);

    // Scene 10: Scroll to transaction history
    console.log('📸 Scene 10: Transaction History');
    await page.evaluate(() => {
      const history = Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('Transaction History'));
      if (history) history.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    await page.waitForTimeout(1500);
    await page.screenshot({
      path: path.join(screenshotsDir, '10-history.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 10-history.png\n');
    await page.waitForTimeout(3000);

    // Scene 11: Aggregate stats
    console.log('📸 Scene 11: Aggregate Statistics');
    await page.screenshot({
      path: path.join(screenshotsDir, '11-stats.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 11-stats.png\n');
    await page.waitForTimeout(3000);

    // Scene 12: Final shot - scroll to top
    console.log('📸 Scene 12: Final - Back to Top');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    await page.waitForTimeout(2000);
    await page.screenshot({
      path: path.join(screenshotsDir, '12-final.png'),
      fullPage: false
    });
    console.log('   ✅ Saved: 12-final.png\n');

    console.log('✅ All screenshots captured successfully!\n');

    // Generate subtitle file
    console.log('📝 Generating subtitles...');
    generateSubtitles(screenshotsDir);
    console.log('✅ Subtitles generated: subtitles.srt\n');

    // Generate narration script
    console.log('📝 Generating narration script...');
    generateNarration(screenshotsDir);
    console.log('✅ Narration generated: narration.txt\n');

    console.log('🎉 Demo recording complete!\n');
    console.log('📁 All files saved to:', screenshotsDir);
    console.log('\n🎬 Next steps:');
    console.log('1. Review screenshots in demo-screenshots/');
    console.log('2. Use OBS Studio to record screen following narration.txt');
    console.log('3. Or use FFmpeg: npm run create-video');
    console.log('4. Upload to YouTube\n');

  } catch (error) {
    console.error('❌ Error during recording:', error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

function generateSubtitles(dir) {
  const subtitles = `1
00:00:00,000 --> 00:00:05,000
🎤 BoliKhata
Voice-First Mandi Accounting

2
00:00:05,000 --> 00:00:15,000
THE PROBLEM
Paper slips BANNED (April 2024)
Typing takes 90 seconds · Auctions last 15 seconds

3
00:00:15,000 --> 00:00:25,000
THE SOLUTION
Voice-First · 15 Seconds · Zero Training

4
00:00:25,000 --> 00:00:35,000
DEMO: TRANSACTION 1
Lot 34, Rameshwar Singh, 40 bags chana
Natural speech → Structured accounting

5
00:00:35,000 --> 00:00:47,000
BIS-COMPLIANT CALCULATIONS
Gross 2000kg → Tare 23.2kg → Katoti 80kg
Net 1896.8kg → ₹100,151 total value

6
00:00:47,000 --> 00:00:55,000
INSTANT RECEIPT
WhatsApp-Ready · Copy-Paste
Farmer gets receipt in 15 seconds

7
00:00:55,000 --> 00:01:05,000
FRAUD DETECTION DEMO
Watch automatic fraud detection
Excessive katoti flagged automatically

8
00:01:05,000 --> 00:01:17,000
⚠️ FRAUD ALERT
Katoti 3kg > Legal Limit
Rate Below MSP
Agent must review before sending

9
00:01:17,000 --> 00:01:27,000
TRANSACTION HISTORY
All saved locally · Works offline
No internet required

10
00:01:27,000 --> 00:01:37,000
AGGREGATE STATISTICS
Real-time totals: Lots · Bags · Weight · Value

11
00:01:37,000 --> 00:01:52,000
THE INNOVATION
LLM Parser for Mandi Dialect
"chalis katta" → 40 bags
"baawan sau assi" → ₹5,280

12
00:01:52,000 --> 00:02:07,000
THE IMPACT
₹12,500 Crore Protected Annually
1.2 Million Agents · 1.3 Billion Hours Saved

13
00:02:07,000 --> 00:02:19,000
BUSINESS MODEL
₹299/month · Saves ₹2,000/month
10× ROI for agents

14
00:02:19,000 --> 00:02:31,000
15 SECONDS vs 90 SECONDS
6× Faster · Zero Training
Voice-First for India

15
00:02:31,000 --> 00:02:45,000
🏆 BoliKhata
Voice-First Mandi Accounting
Scaler × Wispr Flow 2026
Thank you!
`;

  fs.writeFileSync(path.join(dir, 'subtitles.srt'), subtitles);
}

function generateNarration(dir) {
  const narration = `# BoliKhata Demo Video Narration Script
# Total Duration: ~2 minutes 45 seconds

---

## [0:00 - 0:05] INTRO
"BoliKhata - Voice-first accounting for India's agricultural mandis"

## [0:05 - 0:15] PROBLEM
"In April 2024, paper slips were banned due to fraud. But typing takes 90 seconds while auctions last just 15 seconds."

## [0:15 - 0:25] SOLUTION
"BoliKhata uses voice to digitize transactions in real-time. Watch how it works."

## [0:25 - 0:35] DEMO SETUP
"For this demo, we're using preset examples to show the parser quality without microphone variables."

## [0:35 - 0:47] TRANSACTION 1
"Click Preset 1. The system parses natural Hindi-English speech: Lot 34, Rameshwar Singh, 40 bags of chana. Watch it convert spoken words into structured accounting data."

## [0:47 - 0:55] CALCULATIONS
"It automatically calculates gross weight, BIS-standard tare weight, moisture deduction, net weight, and final payment - all in real-time following Bureau of Indian Standards specifications."

## [0:55 - 1:05] RECEIPT
"An instant WhatsApp receipt is generated, ready to send to the farmer. No manual typing needed. The farmer gets transparency immediately."

## [1:05 - 1:17] FRAUD DETECTION
"Now watch automatic fraud detection. Click Preset 3. This transaction has 3 kilograms of katoti per bag - which exceeds the legal limit."

## [1:17 - 1:27] WARNING
"The system immediately flags it with a prominent warning: excessive katoti and rate below minimum support price. The agent must review before sending the receipt. This prevents fraud automatically."

## [1:27 - 1:37] HISTORY
"All transactions are saved locally using localStorage. The app works completely offline - essential for rural mandis with poor connectivity."

## [1:37 - 1:52] STATS
"Aggregate statistics are calculated in real-time: total lots, bags, weight, and turnover for the day. The agent gets a complete dashboard without any manual tallying."

## [1:52 - 2:07] INNOVATION
"The core innovation is an LLM-powered parser that understands mandi dialect. It converts Hindi words like 'chalis katta' to 40 bags, and 'baawan sau assi' to rupees 5,280. This is domain-specific intelligence, not just generic speech recognition."

## [2:07 - 2:19] IMPACT
"At scale, BoliKhata can protect 12,500 crore rupees annually across 1.2 million commission agents, saving 1.3 billion person-hours in manual reconciliation."

## [2:19 - 2:31] BUSINESS
"The business model is simple: charge 299 rupees per month, which saves agents 2,000 rupees per month in time. That's a 10-times return on investment. It pays for itself many times over."

## [2:31 - 2:45] CLOSING
"15 seconds versus 90 seconds. 6 times faster than typing. Zero training required. BoliKhata - Voice-first for India. Built for Scaler and Wispr Flow hackathon 2026. Thank you."

---

## Recording Tips:
- Speak clearly at moderate pace
- Emphasize key numbers (₹12,500 crore, 15 seconds vs 90 seconds)
- Use enthusiastic but professional tone
- Pause briefly between sections
- Total recording time: 2:30 - 2:45

## File locations:
- Screenshots: demo-screenshots/*.png (12 images)
- This script: demo-screenshots/narration.txt
- Subtitles: demo-screenshots/subtitles.srt
`;

  fs.writeFileSync(path.join(dir, 'narration.txt'), narration);
}

// Run the demo
recordDemo().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
