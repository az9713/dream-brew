# Quick Start Guide

Get started with Agent Dreams in just 5 minutes, then explore 10 fun use cases!

## Super Quick Setup (5 Minutes)

### Prerequisites
- Node.js installed (download from https://nodejs.org/)
- Google AI API key (get from https://aistudio.google.com/apikey)

### Setup Commands

```bash
# 1. Install dependencies
npm install

# 2. Create your config file
cp .env.example .env

# 3. Edit .env and add your API key:
#    GOOGLE_AI_API_KEY=your_key_here

# 4. Start the application
npm run dev

# 5. Open http://localhost:3000 in your browser
```

That's it! Now try the use cases below.

---

## 10 Educational Use Cases

Each use case teaches you something new about Agent Dreams. Complete them in order for the best experience!

---

### Use Case 1: Your First Conversation

**Goal:** See how agents interact

**Steps:**
1. Open http://localhost:3000
2. Leave settings at default (3 exchanges, no images)
3. Click **"Start Simulation"**
4. Click **"Step"**
5. Read the exchange that appears

**What to observe:**
- Which coffee shop is Erica visiting?
- What does the barista say to her?
- What does Erica say back?

**What you learned:** The basic flow of a simulation - agents take turns talking!

---

### Use Case 2: Discovering Inner Thoughts

**Goal:** See what agents really think

**Steps:**
1. Continue from Use Case 1 (or start fresh)
2. Click **"Step"** to see another exchange
3. Find the purple "Inner Thought" sections

**What to observe:**
- Compare what the barista SAYS vs what they THINK
- Compare what Erica SAYS vs what she THINKS
- Are they being completely honest?

**What you learned:** Inner thoughts reveal hidden emotions, insecurities, and secret observations!

---

### Use Case 3: Watching Erica Travel

**Goal:** See how Erica moves between coffee shops

**Steps:**
1. Start a new simulation (click Reset first if needed)
2. Click **"Step"** and note the location
3. Click **"Step"** again and note the new location

**What to observe:**
- First exchange: Which shop? Which barista?
- Second exchange: Which shop? Which barista?
- Erica alternates between shops!

**What you learned:** Erica visits The Daily Grind, then Bean There, then back again. She's the bridge between the two worlds!

---

### Use Case 4: The Gossip Effect

**Goal:** See information travel between shops

**Steps:**
1. Start a fresh simulation
2. Run through 4-5 exchanges using Step
3. In later exchanges, watch for:
   - References to "the other shop"
   - Baristas asking about each other
   - Erica mentioning something from one shop to the other

**What to observe:**
- Does Jack ask about Claude (or vice versa)?
- Does Erica share any information?
- What do the baristas THINK about what Erica tells them?

**What you learned:** Information spreads through social networks - even accidental gossip!

---

### Use Case 5: Auto-Run Mode

**Goal:** Let the simulation run itself

**Steps:**
1. Start a new simulation
2. Click **"Auto-Run"** instead of Step
3. Watch as exchanges appear automatically
4. Wait until you see "Complete"

**What to observe:**
- How fast does it run?
- The story unfolds without any clicks
- All exchanges appear in sequence

**What you learned:** Auto-Run is great when you want to see the whole story quickly!

---

### Use Case 6: A Longer Story

**Goal:** See how characters develop over time

**Steps:**
1. Click **Reset**
2. Change "Exchanges" from 3 to **6**
3. Start simulation
4. Use Step or Auto-Run to complete

**What to observe:**
- Do the agents' inner thoughts change over time?
- Do relationships seem to develop?
- Is there more gossip in longer simulations?

**What you learned:** Longer simulations create richer narratives with character development!

---

### Use Case 7: Character Analysis - Jack

**Goal:** Understand Jack's personality

**Steps:**
1. Start a new simulation (any length)
2. Focus ONLY on Jack's exchanges (The Daily Grind)
3. Read all his dialogues and inner thoughts

**Questions to answer:**
- How does Jack greet Erica?
- What does Jack secretly worry about?
- Does Jack seem competitive with Claude?
- What makes Jack feel good about himself?

**What you learned:** Jack has a warm personality but harbors insecurities and competitive feelings!

---

### Use Case 8: Character Analysis - Claude

**Goal:** Understand Claude's personality

**Steps:**
1. Start a new simulation (any length)
2. Focus ONLY on Claude's exchanges (Bean There)
3. Read all his dialogues and inner thoughts

**Questions to answer:**
- How is Claude's greeting style different from Jack's?
- What topics does Claude like to discuss?
- What are Claude's secret thoughts about the other shop?
- Does Claude seem more reserved?

**What you learned:** Claude is more intellectual and reserved, but still cares deeply!

---

### Use Case 9: The Visual Experience

**Goal:** See agent thoughts as images

**Steps:**
1. Click **Reset**
2. Check the **"Enable Images"** checkbox
3. Set exchanges to **2** (images are slower)
4. Start simulation
5. Use Step mode (one at a time)
6. Wait for images to generate

**What to observe:**
- Each inner thought now has an image
- Images represent the emotional tone
- They're dreamlike and artistic

**Note:** This is slower and uses more API quota. If images don't appear, the feature might be unavailable or you've hit a limit.

**What you learned:** Mental images add a visual dimension to the agents' inner worlds!

---

### Use Case 10: Multiple Simulations Comparison

**Goal:** See how different each simulation can be

**Steps:**
1. Run a complete 3-exchange simulation
2. Take note of the main "story" that emerged
3. Reset and run another 3-exchange simulation
4. Compare the two!

**What to observe:**
- Are the conversations similar or different?
- Did different topics come up?
- Did the emotional tone change?
- Did the gossip flow differently?

**What you learned:** Every simulation is unique! The AI generates fresh responses each time, creating new stories.

---

## Quick Reference

### Control Buttons

| Button | What It Does |
|--------|--------------|
| Start Simulation | Begins a new simulation |
| Step | Advances one turn |
| Auto-Run | Runs all remaining turns |
| Reset | Clears everything |

### Settings

| Setting | What It Controls | Default |
|---------|-----------------|---------|
| Exchanges | Number of conversation rounds | 3 |
| Enable Images | Generate mental images | Off |

### The Three Agents

| Agent | Role | Location | Personality |
|-------|------|----------|-------------|
| Jack | Barista | The Daily Grind | Friendly, flirtatious, insecure |
| Claude | Barista | Bean There | Thoughtful, artistic, competitive |
| Erica | Customer | Mobile | Social, curious, gossip-prone |

### Communication Rules

```
Jack ←→ Erica ←→ Claude
(Jack and Claude never meet each other)
```

---

## What's Next?

Now that you've completed the quick start:

1. **Read the full User Guide** (`docs/USER_GUIDE.md`) for detailed explanations
2. **Experiment freely** - try different exchange counts and settings
3. **For developers** - check out the Developer Guide to learn how to modify the code

Have fun exploring Agent Dreams!

---

## Troubleshooting Quick Fixes

### "Failed to start simulation" or "no such table" error
This happens when the database wasn't set up correctly.

**Fix:**
1. Stop the terminal (press Ctrl+C)
2. Delete the `data` folder in the project directory
3. Run `npm run dev` again
4. The database will be recreated automatically

### "Step" button does nothing
- Wait longer (AI takes a few seconds)
- Check terminal for errors
- Try Reset and start over

### No images appearing
- Check "Enable Images" was checked BEFORE clicking "Start Simulation"
- Image generation takes 5-10 seconds per image - be patient
- Images sometimes fail due to API limits - this is normal
- Check terminal for error messages

### Application won't start
- Is the terminal open?
- Did you run `npm run dev`?
- Check for error messages in terminal

### API errors
- Check your API key in `.env`
- You might have hit rate limits - wait 1 hour
- Check your internet connection

### Database locked error
- Stop the dev server first (Ctrl+C)
- On Windows, close all terminal windows
- Delete the `data` folder
- Restart with `npm run dev`
