# 🎬 QUICK 10-MINUTE VIDEO CREATION GUIDE

**Stop overthinking. Just record your screen. Here's how:**

---

## ⚡ FASTEST METHOD (10 Minutes Total)

### **Step 1: Download OBS Studio (2 minutes)**

https://obsproject.com/download

Install → Open → Click "Yes" to auto-configuration

---

### **Step 2: Setup OBS (1 minute)**

1. Click **"+"** under Sources
2. Select **"Window Capture"**
3. Name it "Browser"
4. Select your Chrome/Edge window
5. Click OK

**Audio Setup:**
- If you want voiceover: Enable "Desktop Audio" or "Mic/Aux"
- If silent: Disable all audio (you can add later)

---

### **Step 3: Start Recording (5 minutes)**

```bash
# Make sure app is running
cd C:\wispr\bolikhata-app
docker compose up
# Or: npm run dev

# Open in browser: http://localhost:3000
```

**Click "Start Recording" in OBS**

**Then do this (follow along):**

```
⏱️ 0:00 - INTRO (5 seconds)
   • Show app homepage
   • Say: "BoliKhata - Voice-first accounting for India's mandis"

⏱️ 0:05 - PROBLEM (10 seconds)
   • Stay on homepage
   • Say: "In April 2024, paper slips were banned due to fraud"
   • Say: "But typing takes 90 seconds while auctions last 15 seconds"

⏱️ 0:15 - DEMO INTRO (5 seconds)
   • Say: "BoliKhata uses voice to digitize transactions in real-time"

⏱️ 0:20 - PRESET 1 (15 seconds)
   • Scroll to show preset buttons
   • Say: "Let me show you with a preset example"
   • Click "Preset 1" button
   • Say: "The system parses natural Hindi-English speech"
   • Wait for transaction to appear

⏱️ 0:35 - CALCULATIONS (10 seconds)
   • Scroll down to weight calculations
   • Say: "It automatically calculates gross weight, tare weight, moisture deduction, and final payment"
   • Show the numbers

⏱️ 0:45 - RECEIPT (8 seconds)
   • Scroll to receipt button
   • Say: "An instant WhatsApp receipt is ready to send to the farmer"

⏱️ 0:53 - FRAUD DEMO (20 seconds)
   • Scroll back to top
   • Say: "Now watch automatic fraud detection"
   • Click "Preset 3" button
   • Wait for warning to appear
   • Say: "The system flagged excessive katoti and below-MSP rate automatically"
   • Point at the red warning banner

⏱️ 1:13 - HISTORY (12 seconds)
   • Scroll to transaction history
   • Say: "All transactions are saved locally"
   • Say: "The app works completely offline"
   • Show the aggregate stats

⏱️ 1:25 - INNOVATION (10 seconds)
   • Say: "The core innovation is an LLM parser"
   • Say: "It understands mandi dialect - converting Hindi words like 'chalis katta' to 40 bags"

⏱️ 1:35 - IMPACT (15 seconds)
   • Say: "At scale, this protects 12,500 crore rupees annually"
   • Say: "Across 1.2 million commission agents"
   • Say: "Saving 1.3 billion person-hours in manual reconciliation"

⏱️ 1:50 - BUSINESS (12 seconds)
   • Say: "The business model: 299 rupees per month"
   • Say: "Which saves agents 2000 rupees per month in time"
   • Say: "It pays for itself many times over"

⏱️ 2:02 - SPEED (10 seconds)
   • Say: "15 seconds versus 90 seconds"
   • Say: "6 times faster than typing"
   • Say: "With zero training required"

⏱️ 2:12 - CLOSING (10 seconds)
   • Scroll to top
   • Say: "BoliKhata - Voice-first for India"
   • Say: "Built for Scaler and Wispr Flow hackathon 2026"
   • Say: "Thank you"
```

**Click "Stop Recording"**

**Total: ~2 minutes 22 seconds** (under 3 minute limit ✅)

---

### **Step 4: Find Your Video (1 minute)**

OBS saves to: `C:\Users\<YourName>\Videos\`

File will be named like: `2026-11-27 19-30-45.mkv`

---

### **Step 5: Convert to MP4 (1 minute)**

**Option A: Use OBS Remux**
1. File → Remux Recordings
2. Select your .mkv file
3. Click "Remux"
4. Done! MP4 created

**Option B: Use VLC**
1. Open VLC
2. Media → Convert/Save
3. Add your .mkv file
4. Convert to MP4

**Option C: Use Online Converter**
- https://cloudconvert.com/mkv-to-mp4
- Upload → Convert → Download

---

## 🎨 POLISH (Optional - Add 10 More Minutes)

### **Add Title Slide (Beginning)**

Use PowerPoint or Google Slides:

```
Title: 🎤 BoliKhata
Subtitle: Voice-First Mandi Accounting
Background: Green gradient
Duration: 3 seconds
```

Export as image → Add to video editing software

### **Add End Card**

```
Title: GitHub: github.com/your-username/bolikhata
       YouTube: Subscribe for updates
       Built with: React + Vite + Claude API
Duration: 5 seconds
```

### **Add Background Music**

1. Download from YouTube Audio Library
2. Search: "upbeat tech instrumental"
3. Import to video editor
4. Set volume to 20% (quiet background)

---

## 📝 ADD SUBTITLES (5 minutes)

### **Option 1: YouTube Auto-Captions (Easiest)**

1. Upload video to YouTube
2. Wait 10 minutes
3. YouTube generates captions automatically
4. Done!

### **Option 2: Manual Subtitles**

Use the generated `subtitles.srt` file:

1. Upload video to YouTube
2. Go to Video → Subtitles
3. Click "Add" → "Upload file"
4. Select `demo-screenshots/subtitles.srt`
5. Done!

### **Option 3: Kapwing (Free Online)**

1. Go to: https://www.kapwing.com/subtitle-maker
2. Upload your video
3. Click "Auto-subtitle"
4. Edit any mistakes
5. Download with subtitles embedded

---

## ✅ QUALITY CHECKLIST

Before uploading, verify:

- [ ] Video shows actual working product ✅
- [ ] Under 3 minutes ✅
- [ ] Audio is clear (no background noise)
- [ ] Shows preset buttons working
- [ ] Shows fraud detection warning
- [ ] Mentions "₹12,500 crore" and "15 seconds vs 90 seconds"
- [ ] No major mistakes or stuttering
- [ ] Resolution is at least 1280x720 (preferably 1920x1080)

---

## 🚀 UPLOAD TO YOUTUBE (5 minutes)

### **Step 1: Upload**

1. Go to: https://studio.youtube.com/
2. Click "CREATE" → "Upload videos"
3. Select your video file
4. Wait for upload (100%)

### **Step 2: Details**

```
Title: BoliKhata - Voice-First Mandi Accounting Demo | Scaler × Wispr Flow 2026

Description:
BoliKhata is a voice-first accounting system for India's agricultural mandis (markets).

Built for Scaler × Wispr Flow "India Runs on Voice" Hackathon 2026.

🎤 Features:
- Voice input in Hindi-English-Punjabi mix
- 15 seconds per transaction (vs 90 seconds typing)
- Automatic fraud detection
- BIS-compliant calculations
- Offline-first architecture
- WhatsApp receipts

💰 Impact:
- ₹12,500 crore protected annually
- 1.2 million commission agents
- 1.3 billion hours saved

🔗 Links:
GitHub: [Your GitHub URL]
Live Demo: http://localhost:3000 (run with Docker)

🏆 Built with:
- React + Vite + Tailwind CSS
- Playwright for automation
- Claude 4.5 Sonnet AI
- Docker deployment

#ScalerHackathon #WisprFlow #VoiceFirst #IndiaRunsOnVoice #APMC #MandiAccounting

Tags: voice recognition, india, agriculture, accounting, hackathon, scaler, wispr flow, hindi, voice-first, mandi, APMC
```

### **Step 3: Audience**

- [ ] Not made for kids
- [ ] No age restriction

### **Step 4: Visibility**

**Choose:**
- **Unlisted** (recommended) - Only people with link can view
- **Public** - Anyone can find it

Click **"PUBLISH"**

---

## 🎉 YOU'RE DONE!

### **Copy Your YouTube URL:**

It will look like: `https://www.youtube.com/watch?v=XXXXXXXXXXX`

### **Submit to Hackathon:**

1. ✅ GitHub repo URL
2. ✅ YouTube demo URL (paste the link above)
3. ✅ Pitch deck PDF
4. ✅ Live link (optional): http://your-deployment.com

---

## 🆘 TROUBLESHOOTING

**"OBS isn't recording"**
- Check if sources are added
- Make sure "Start Recording" is clicked
- Check output folder: Settings → Output → Recording Path

**"Video is too long (>3 minutes)"**
- Talk faster
- Skip some sections (remove history or business model)
- Speed up video by 1.1x in editing software

**"Audio is too quiet"**
- Speak closer to microphone
- In OBS: Settings → Audio → Increase Desktop/Mic volume
- Or use Audacity to amplify after recording

**"I made mistakes while recording"**
- Just re-record! It only takes 2 minutes
- Or trim out mistakes in video editor
- Or add text overlay saying "Demo of core features"

**"I don't have a microphone"**
- Record without audio
- Add text-to-speech voiceover later (naturalreaders.com)
- Or just submit with on-screen text only (subtitles)

---

## ⏱️ TOTAL TIME BREAKDOWN

| Task | Time | Running Total |
|------|------|---------------|
| Download OBS | 2 min | 2 min |
| Setup OBS | 1 min | 3 min |
| Record demo | 5 min | 8 min |
| Convert to MP4 | 1 min | 9 min |
| Upload to YouTube | 5 min | 14 min |
| **TOTAL** | **14 min** | ✅ |

**Optional polish:** +10 min (titles, music, subtitles)

---

## 🎯 SUCCESS CRITERIA

**Your video is good enough if:**
- ✅ It shows the product working
- ✅ It's under 3 minutes
- ✅ Judges can understand what it does
- ✅ It demonstrates the core value (voice → accounting)

**You DON'T need:**
- ❌ Perfect cinematography
- ❌ Professional narration
- ❌ Fancy editing
- ❌ Background music
- ❌ Multiple takes

**Just show it working. That's all judges care about.**

---

## 🚀 START NOW

```bash
# 1. Make sure app is running
cd C:\wispr\bolikhata-app
docker compose up

# 2. Open OBS Studio
# 3. Click "Start Recording"
# 4. Follow the script above
# 5. Click "Stop Recording"
# 6. Upload to YouTube
# 7. Submit hackathon entry

DONE! 🎉
```

---

**Stop reading. Start recording. You're 10 minutes away from submission.** 🎬

