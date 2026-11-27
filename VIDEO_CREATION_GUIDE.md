# 🎬 BoliKhata Demo Video Creation Guide

## 📊 Status

**Demo Recording:** ✅ Running (Playwright automation)
**Expected Duration:** ~3 minutes
**Output Format:** Screenshots + Subtitles + Narration script

---

## 🎯 What's Being Created

### **1. Screenshots (20+ scenes)**
- Automated browser interactions
- Key moments captured at 1920x1080
- Professional transitions

### **2. Subtitles File (subtitles.srt)**
- Professional SRT format
- Synced with scene timestamps
- Ready for YouTube upload

### **3. Narration Script (narration.txt)**
- Complete voiceover script
- Timing marked for each segment
- Professional delivery tips

---

## 🎬 Demo Script Breakdown (3 Minutes)

| Time | Scene | What Happens | Narration |
|------|-------|--------------|-----------|
| 0:00 | Intro | BoliKhata logo | "BoliKhata - Voice-First Accounting" |
| 0:05 | Problem | Paper banned, typing slow | "Paper banned, typing takes 90 seconds" |
| 0:13 | Solution | App interface | "Voice input - 15 seconds" |
| 0:20 | Presets | Show 3 buttons | "Demo with preset examples" |
| 0:30 | Transaction 1 | Click Preset 1 | "Watch natural speech parsing" |
| 0:45 | Calculations | Show BIS math | "Automatic calculations in real-time" |
| 0:57 | Receipt | Copy button | "Instant WhatsApp receipt" |
| 1:05 | Fraud Demo | Click Preset 3 | "Automatic fraud detection" |
| 1:17 | Warning | Red banner | "Excessive katoti flagged" |
| 1:25 | History | Transaction list | "All saved locally, works offline" |
| 1:35 | Stats | Aggregate totals | "Real-time statistics" |
| 1:43 | Innovation | Tech explanation | "LLM parser for mandi dialect" |
| 1:55 | Impact | Big numbers | "₹12,500 crore protected annually" |
| 2:10 | Business | Pricing model | "₹299/month, saves ₹2,000/month" |
| 2:20 | Deployment | Docker ready | "Production-ready, offline-first" |
| 2:30 | Comparison | Speed advantage | "6× faster than typing" |
| 2:45 | Closing | Thank you | "Voice-first for India" |

---

## 🎨 Video Creation Options

### **Option A: Automated (Recommended)**

If FFmpeg is installed:

```bash
# After recording completes, run:
npm run create-video
```

This will:
1. Combine all screenshots into video
2. Add subtitles automatically
3. Output: `final-video/BoliKhata-Demo-Final.mp4`

**Requirements:**
- FFmpeg installed (`choco install ffmpeg` on Windows)

---

### **Option B: Manual (Using Free Tools)**

#### **Tool 1: Windows Photos App**

1. Open **Photos** app
2. Click **"New video"** → **"Custom video with music"**
3. Import all screenshots from `demo-screenshots/` folder
4. Set each image duration to 5 seconds
5. Add background music (optional)
6. Export as MP4

#### **Tool 2: DaVinci Resolve (Free, Professional)**

1. Download: https://www.blackmagicdesign.com/products/davinciresolve
2. Create new project (1920x1080, 30fps)
3. Import all screenshots
4. Drag to timeline, set 5 seconds per image
5. Import `subtitles.srt` file
6. Add background music if desired
7. Export as MP4 (H.264, High Quality)

#### **Tool 3: Online (Kapwing)**

1. Go to: https://www.kapwing.com/
2. Upload all screenshots
3. Add as slideshow (5 seconds each)
4. Upload `subtitles.srt` for automatic captions
5. Download final video

---

### **Option C: Record Screen Directly**

**Recommended for quickest result!**

#### **Using OBS Studio (Free)**

1. Download: https://obsproject.com/
2. Add **"Window Capture"** source → Select Chrome
3. Navigate to http://localhost:3000
4. Start Recording
5. Follow the demo script manually:
   - Click Preset 1
   - Wait 5 seconds
   - Scroll to show calculations
   - Wait 5 seconds
   - Click Preset 3
   - Show fraud warning
   - Etc.
6. Stop recording
7. Result: `bolikhata-demo.mp4`

**Advantages:**
- Real-time, natural flow
- Easier than combining screenshots
- Can record voiceover live

---

## 🎤 Adding Voiceover

### **Option 1: Record While Recording Screen (Easiest)**

In OBS Studio:
1. Enable microphone audio
2. Read narration script while recording
3. Done in one take!

### **Option 2: Add Voiceover After**

1. Use **Audacity** (free) to record audio:
   - Download: https://www.audacityteam.org/
   - File → New
   - Click Record
   - Read narration script
   - Export as MP3

2. Add audio to video:
   - **DaVinci Resolve**: Import audio, drag to timeline
   - **Windows Photos**: Limited audio editing
   - **FFmpeg command**:
     ```bash
     ffmpeg -i video.mp4 -i voiceover.mp3 -c:v copy -c:a aac -map 0:v:0 -map 1:a:0 final.mp4
     ```

### **Option 3: Text-to-Speech (Quick and Dirty)**

Use Google Text-to-Speech or similar:
1. Go to: https://www.naturalreaders.com/online/
2. Paste narration script
3. Download MP3
4. Add to video

---

## 📝 Subtitle Best Practices

The generated `subtitles.srt` file follows best practices:

**✅ Good Subtitle Rules:**
- Max 2 lines per subtitle
- Max 42 characters per line
- Display for 2-7 seconds
- Leave 0.5s gap between subtitles
- Use sentence case, not all caps
- Break at logical points

**When uploading to YouTube:**
1. Upload video
2. Click "Subtitles" → "Add"
3. Upload `subtitles.srt` file
4. YouTube will sync automatically

---

## 🎨 Adding Professional Polish

### **Background Music**

**Free Music Sources:**
- YouTube Audio Library: https://studio.youtube.com/
- Free Music Archive: https://freemusicarchive.org/
- Incompetech: https://incompetech.com/

**Recommended Tracks:**
- Upbeat, modern tech vibe
- Low volume (20-30% of narration)
- No vocals

### **Transitions**

**Keep it simple:**
- Fade in/out between major sections
- No flashy effects (looks unprofessional)
- Consistent timing (0.5s fades)

### **Text Overlays**

**Key numbers to emphasize:**
- "₹12,500 CRORE" (large, bold)
- "15 SECONDS vs 90 SECONDS" (comparison)
- "1.2 MILLION AGENTS" (scale)

Use contrasting colors:
- White text on dark background
- Green for positive numbers
- Red for problem stats

---

## 🚀 Quick Start (Recommended Approach)

**Fastest way to create demo video (10 minutes):**

### **Step 1: Screen Record (5 minutes)**

```bash
# Make sure app is running
docker compose up

# Open OBS Studio
# Record screen while following this:

1. Navigate to http://localhost:3000
2. Wait 3 seconds (intro)
3. Speak: "BoliKhata - Voice-first accounting for India's mandis"
4. Wait 2 seconds
5. Speak: "Paper slips were banned in April 2024 due to fraud"
6. Click Preset 1 button
7. Speak: "Watch how natural speech gets parsed into structured accounting"
8. Wait 3 seconds (show parsing)
9. Scroll down to calculations
10. Speak: "BIS-compliant calculations happen automatically"
11. Scroll to receipt
12. Speak: "Instant WhatsApp receipt ready to send"
13. Scroll to top
14. Click Preset 3
15. Speak: "The system flags fraud automatically - this transaction has excessive katoti"
16. Wait 3 seconds
17. Scroll to history
18. Speak: "All transactions saved locally, works offline"
19. Speak: "At scale, this protects 12,500 crore rupees annually"
20. Speak: "15 seconds versus 90 seconds - 6 times faster"
21. Speak: "Built for Scaler and Wispr Flow hackathon 2026. Thank you."
22. Stop recording
```

### **Step 2: Edit (3 minutes)**

1. Trim start/end silence
2. Add title slide at beginning (optional)
3. Export as MP4

### **Step 3: Upload (2 minutes)**

1. YouTube → Upload
2. Title: "BoliKhata - Voice-First Mandi Accounting Demo"
3. Description: Paste from README.md
4. Visibility: Unlisted (or Public)
5. Upload `subtitles.srt` as captions
6. Done!

---

## 📊 Quality Checklist

Before submitting, verify:

**Video Quality:**
- [ ] Resolution: 1920x1080 minimum
- [ ] Duration: Under 3 minutes
- [ ] Audio: Clear, no background noise
- [ ] Transitions: Smooth, professional

**Content Quality:**
- [ ] Shows working demo (not just slides)
- [ ] Demonstrates voice/preset input
- [ ] Shows fraud detection
- [ ] Displays calculations
- [ ] Shows transaction history
- [ ] Mentions key numbers (₹12,500 crore, 15s vs 90s)

**Technical Quality:**
- [ ] Subtitles synced correctly
- [ ] Text is readable (font size adequate)
- [ ] No spelling errors in subtitles
- [ ] Background music (if used) is not too loud
- [ ] Video plays without buffering

**Submission Quality:**
- [ ] YouTube link is public or unlisted (not private)
- [ ] Video description includes GitHub link
- [ ] Title is clear and descriptive
- [ ] Thumbnail is attractive (optional)

---

## 🎉 Final Output Location

After running the automated script:

**Screenshots:** `bolikhata-app/demo-screenshots/`
- 01-intro.png
- 02-problem.png
- 03-load-app.png
- ... (20+ files)

**Subtitles:** `bolikhata-app/demo-screenshots/subtitles.srt`

**Narration:** `bolikhata-app/demo-screenshots/narration.txt`

**Final Video:** `bolikhata-app/final-video/BoliKhata-Demo-Final.mp4` (if FFmpeg installed)

---

## 🆘 Troubleshooting

**Problem:** "FFmpeg not found"
**Solution:** Install via `choco install ffmpeg` or use manual Option B/C

**Problem:** "Screenshots are blank"
**Solution:** App must be running at localhost:3000 during recording

**Problem:** "Video too long (>3 minutes)"
**Solution:** Trim intro/outro, speak faster, or cut some middle sections

**Problem:** "Audio out of sync"
**Solution:** Re-record with OBS screen + mic simultaneously

---

## 🎯 Success Criteria

**Your demo video is good if:**
- ✅ Shows actual working product (not vaporware)
- ✅ Demonstrates core value prop (voice → accounting)
- ✅ Proves fraud detection works
- ✅ Shows it working (preset buttons clicking)
- ✅ Mentions key impact numbers
- ✅ Under 3 minutes
- ✅ Subtitles included
- ✅ Judges can understand it without audio

**You're ready to submit when:**
- ✅ Video uploaded to YouTube
- ✅ Link is shareable (unlisted or public)
- ✅ Subtitles embedded or uploaded separately
- ✅ Description mentions GitHub repo
- ✅ You've watched it start-to-finish to verify quality

---

## 🚀 TIME ESTIMATE

| Method | Time Required | Quality | Difficulty |
|--------|---------------|---------|------------|
| **Option C: OBS Screen Record** | 10 min | ⭐⭐⭐⭐ | Easy |
| **Option A: Automated** | 20 min | ⭐⭐⭐⭐⭐ | Medium |
| **Option B: Manual Edit** | 30 min | ⭐⭐⭐⭐⭐ | Medium |

**Recommended:** Use Option C (OBS Screen Record) for quickest result!

---

**Next Steps:**
1. Wait for Playwright recording to complete (~5 minutes)
2. Review screenshots in `demo-screenshots/` folder
3. Choose Option A, B, or C above
4. Create final video
5. Upload to YouTube
6. Submit hackathon entry!

**You're 95% done. Just need this video!** 🎬🚀
