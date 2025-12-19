# User Guide

Welcome to Agent Dreams! This guide will teach you everything you need to know to use and enjoy this application.

## Table of Contents

1. [What is Agent Dreams?](#what-is-agent-dreams)
2. [Installing the Application](#installing-the-application)
3. [Getting Your API Key](#getting-your-api-key)
4. [Starting the Application](#starting-the-application)
5. [Understanding the Interface](#understanding-the-interface)
6. [Running Your First Simulation](#running-your-first-simulation)
7. [Understanding the Agents](#understanding-the-agents)
8. [Reading Inner Thoughts](#reading-inner-thoughts)
9. [Using Step Mode vs Auto Mode](#using-step-mode-vs-auto-mode)
10. [Enabling Image Generation](#enabling-image-generation)
11. [Adjusting Settings](#adjusting-settings)
12. [Resetting the Simulation](#resetting-the-simulation)
13. [Tips for Getting the Most Out of Agent Dreams](#tips-for-getting-the-most-out-of-agent-dreams)
14. [Troubleshooting Common Problems](#troubleshooting-common-problems)
15. [Frequently Asked Questions](#frequently-asked-questions)

---

## What is Agent Dreams?

Agent Dreams is a fun and fascinating application that lets you watch AI characters have conversations with each other. But here's what makes it special: you can see not just what they **say**, but also what they're **thinking**.

### The Story

Imagine two competing coffee shops on the same street:
- **The Daily Grind** - where Jack works as a barista
- **Bean There** - where Claude works as a barista

Both shops have the same regular customer: **Erica**, a social butterfly who loves coffee and can't resist a bit of gossip.

Here's the twist: Jack and Claude never meet each other (they're always at their own shops), but Erica visits both! She becomes the bridge between them, sometimes carrying information - or gossip - from one shop to the other.

### What You'll See

When you run a simulation, you'll see:
1. **Dialogue** - What the characters say out loud to each other
2. **Inner Thoughts** - What they're really thinking but keeping to themselves
3. **Mental Images** (optional) - AI-generated pictures of what they're imagining

---

## Installing the Application

### What You Need

Before you begin, you need to install some free software:

#### Step 1: Install Node.js

Node.js is the engine that runs this application.

1. Open your web browser
2. Go to: **https://nodejs.org/**
3. Click the big green button that says **"LTS"** (this means Long Term Support - the most stable version)
4. Wait for the download to complete
5. Double-click the downloaded file to run the installer
6. Click "Next" through all the screens (the default options are fine)
7. Click "Install"
8. Click "Finish" when done

#### Step 2: Verify Node.js is Installed

Let's make sure it worked:

**On Windows:**
1. Press the Windows key on your keyboard
2. Type "cmd" and press Enter (this opens Command Prompt)
3. Type: `node --version` and press Enter
4. You should see something like `v20.10.0` (the exact number doesn't matter)

**On Mac:**
1. Press Command + Space
2. Type "terminal" and press Enter
3. Type: `node --version` and press Enter
4. You should see a version number

If you see an error instead, try restarting your computer and checking again.

#### Step 3: Download Agent Dreams

If you received Agent Dreams as a ZIP file:
1. Find the ZIP file in your Downloads folder
2. Right-click it and select "Extract All" (Windows) or double-click it (Mac)
3. Choose where to save it (your Documents folder is a good place)
4. Remember this location - you'll need it!

#### Step 4: Install the Application's Components

1. Open Command Prompt (Windows) or Terminal (Mac)
2. Navigate to the Agent Dreams folder. For example:
   ```
   cd Documents\agent_dreams_me
   ```
   (Replace the path with wherever you saved it)

3. Type this command and press Enter:
   ```
   npm install
   ```

4. Wait for it to complete (this may take 1-2 minutes)
5. You should see messages about packages being added - this is normal!

---

## Getting Your API Key

Agent Dreams uses Google's AI to power the conversations. You need a free API key to use it.

### What is an API Key?

Think of an API key like a password that lets your application talk to Google's AI. It's free to get and use for personal projects.

### Step-by-Step Instructions

1. **Open your web browser** and go to: **https://aistudio.google.com/apikey**

2. **Sign in with your Google account**
   - If you have Gmail, you already have a Google account
   - Click "Sign in" and enter your email and password

3. **Create your API key**
   - Once signed in, you'll see a page about API keys
   - Click the button that says **"Create API Key"**
   - A key will be generated (it looks like a long string of letters and numbers)

4. **Copy your API key**
   - Click the "Copy" button next to your key
   - Your key is now in your clipboard

5. **Create your environment file**
   - In the Agent Dreams folder, find the file called `.env.example`
   - Make a copy of it and name the copy `.env` (just `.env`, nothing else)
   - Open `.env` in a text editor (Notepad on Windows, TextEdit on Mac)

6. **Paste your API key**
   - You'll see a line that says: `GOOGLE_AI_API_KEY=your_gemini_api_key_here`
   - Replace `your_gemini_api_key_here` with your actual API key
   - The line should now look like: `GOOGLE_AI_API_KEY=AIzaSyA...your_key...`
   - Save the file

### Important Notes About Your API Key

- **Keep it secret!** Don't share your API key with others
- **Don't put it online** - Never post it on social media or websites
- **It's free** for personal use, but Google may have usage limits
- **If it stops working**, you may have hit a limit - wait an hour and try again

---

## Starting the Application

### Step 1: Open Your Terminal

**On Windows:**
- Press the Windows key, type "cmd", press Enter

**On Mac:**
- Press Command + Space, type "terminal", press Enter

### Step 2: Navigate to the Agent Dreams Folder

Type this command (adjust the path to where you saved the folder):
```
cd Documents\agent_dreams_me
```

### Step 3: Start the Application

Type this command:
```
npm run dev
```

### Step 4: Wait for It to Start

You'll see some text appear. Look for these lines:
```
▲ Next.js 16.1.0 (Turbopack)
- Local: http://localhost:3000
```

This means it's running!

### Step 5: Open in Your Browser

1. Open your web browser (Chrome, Firefox, Edge, Safari - any will work)
2. Type in the address bar: **http://localhost:3000**
3. Press Enter
4. You should see the Agent Dreams interface!

### Keeping It Running

**Important:** Keep the terminal window open while using Agent Dreams. If you close it, the application stops.

To stop the application later, go to the terminal and press **Ctrl + C** (hold Ctrl and press C).

---

## Understanding the Interface

When you open Agent Dreams, you'll see several parts:

### The Header

At the top of the page, you'll see:
- **"Agent Dreams"** - The application name
- **"Coffee Shop Simulation"** - A subtitle

### The Control Panel

Below the header is a dark panel with:

1. **Exchanges Setting**
   - A number input showing how many conversation rounds to run
   - Default is 3
   - You can set it from 1 to 10

2. **Enable Images Checkbox**
   - When checked, the AI will generate pictures of what agents are imagining
   - Leave it unchecked for faster simulations
   - Note: This uses more of your API quota

3. **Control Buttons**
   - **Start Simulation** - Begins a new simulation
   - **Step** - Advances one turn at a time (appears after starting)
   - **Auto-Run** - Runs all turns automatically (appears after starting)
   - **Reset** - Clears everything and starts over

4. **Status Indicator**
   - Shows "Ready", "Running", or "Complete"
   - Also shows the current turn number

### The Conversation Area

Below the controls, you'll see the conversation exchanges. Each exchange shows:

1. **Location** - Which coffee shop (The Daily Grind or Bean There)
2. **Turn Number** - Which turn this is
3. **Barista Section** - The barista's dialogue and thoughts
4. **Customer Section** - Erica's response and thoughts

---

## Running Your First Simulation

Let's run through a complete simulation step by step.

### Step 1: Start a New Simulation

1. Make sure "Exchanges" is set to 3 (a good starting number)
2. Leave "Enable Images" unchecked for now
3. Click the **"Start Simulation"** button
4. The status should change to "Running"

### Step 2: Watch the First Turn

1. Click the **"Step"** button
2. Wait a few seconds (the AI is generating the conversation)
3. A new exchange will appear!

### Step 3: Read What Happened

Look at the exchange that appeared:

1. **Location** - You'll see which coffee shop Erica is visiting
2. **Barista's Dialogue** - What Jack or Claude said to Erica
3. **Barista's Inner Thought** - What they were really thinking!
4. **Erica's Dialogue** - What Erica said back
5. **Erica's Inner Thought** - What she was really thinking!

### Step 4: Continue the Simulation

Click **"Step"** again to see the next turn. Notice:
- Erica has moved to the other coffee shop
- The other barista is now talking to her
- The agents might reference things from earlier conversations

### Step 5: Finish the Simulation

Keep clicking **"Step"** until you see "Complete" in the status.

Or, click **"Auto-Run"** to let it finish automatically!

### Step 6: Read Through Everything

Scroll through all the exchanges and enjoy:
- The developing relationship between characters
- The gossip that Erica carries between shops
- The hidden jealousy, insecurity, or curiosity in the inner thoughts

---

## Understanding the Agents

### Jack - The Friendly Barista

**Where:** The Daily Grind coffee shop

**Personality:**
- Warm and welcoming
- Slightly flirtatious
- Proud of his coffee skills
- Sometimes insecure about his life choices

**What to watch for:**
- How he tries to impress Erica
- His competitive feelings toward the other shop
- His genuine care for his customers

### Claude - The Thoughtful Barista

**Where:** Bean There coffee shop

**Personality:**
- More reserved and intellectual
- Artistic and poetic
- Deep thinker
- Secretly competitive

**What to watch for:**
- His philosophical comments
- How he shows care in subtle ways
- His curiosity about what happens at the other shop

### Erica - The Social Customer

**Where:** Mobile - visits both shops!

**Personality:**
- Social butterfly
- Curious about everything
- Sometimes a gossip (intentionally or not)
- Enjoys the attention from both baristas

**What to watch for:**
- How she adapts to each barista's style
- What information she carries between shops
- Her inner conflicts about loyalty

### The Social Dynamic

Here's what makes it interesting:

```
Jack at Daily Grind     Claude at Bean There
        ↑                        ↑
        │                        │
        └────── Erica ───────────┘
              (visits both)
```

- Jack and Claude **never meet** each other
- They only know about each other through **what Erica tells them**
- This creates interesting dynamics:
  - Jealousy ("I wonder what she said to him...")
  - Curiosity ("What's it like at the other shop?")
  - Competition ("I'll make better coffee than him!")

---

## Reading Inner Thoughts

The inner thoughts are shown in a purple-tinted box with the label "Inner Thought."

### What Inner Thoughts Show You

Inner thoughts reveal:
- **True feelings** - What they really think about the situation
- **Insecurities** - What they worry about
- **Desires** - What they secretly want
- **Observations** - What they notice but don't say
- **Plans** - What they're thinking of doing next

### Examples

**Dialogue:** "Great to see you again, Erica!"

**Inner Thought:** "She seems tired today. I wonder if she's been staying up late at that other coffee shop..."

Notice how the inner thought reveals jealousy that the dialogue hides!

### The Memory Effect

As the simulation progresses, agents remember previous thoughts. Watch for:
- References to earlier events
- Building emotions over time
- Changing attitudes based on what's happened

---

## Using Step Mode vs Auto Mode

### Step Mode (Recommended for First Time)

**How to use:** Click "Step" to advance one turn at a time.

**Best for:**
- Your first few simulations
- When you want to read everything carefully
- When you want to pause and think about what's happening
- When you want to predict what might happen next

**Tip:** Try to guess what Erica might say at the other coffee shop before clicking Step!

### Auto Mode

**How to use:** Click "Auto-Run" to run all remaining turns automatically.

**Best for:**
- When you've seen a few simulations and want to see the full story quickly
- When you're curious about the ending
- When you want to run multiple simulations to compare

**Tip:** Even in Auto Mode, you can click "Pause" to stop and read, then "Resume" to continue.

---

## Enabling Image Generation

Images add a visual dimension to the simulation - you can see what agents are imagining!

### How to Enable Images

1. Before starting a simulation, check the **"Enable Images"** checkbox
2. Start the simulation as normal
3. Each turn will now include generated images

### What You'll See

- Each agent's inner thought will have an accompanying image
- The images represent the emotional tone of their thoughts
- They appear as dreamlike, artistic visualizations

### Things to Know About Images

- **Slower:** Image generation takes longer (5-10 seconds per image)
- **Uses More API Quota:** Each image counts toward your Google AI usage
- **Sometimes Surprising:** The AI's interpretation might be unexpected!
- **Optional:** The simulation works great without images too

### Troubleshooting Images

If images don't appear:
1. Make sure you checked the "Enable Images" checkbox **before** clicking "Start Simulation"
2. Image generation takes 5-10 seconds per image - be patient
3. Image generation might fail sometimes due to API limits - this is normal
4. Check the terminal for error messages
5. The simulation will continue even if image generation fails

---

## Adjusting Settings

### Changing the Number of Exchanges

The "Exchanges" setting controls how long the simulation runs.

- **1 exchange** = Erica visits one shop (very short)
- **3 exchanges** = Good for a quick story (default)
- **5 exchanges** = More developed relationships
- **10 exchanges** = Long, detailed narrative

**When to use more exchanges:**
- When you want to see relationships develop
- When you want more gossip to spread
- When you want to see how agents' thoughts evolve

**When to use fewer exchanges:**
- When you're testing the application
- When you want a quick demo
- When you're low on API quota

### Settings Can Only Be Changed Before Starting

**Important:** You must set your preferences BEFORE clicking "Start Simulation." Once started, settings are locked until you reset.

---

## Resetting the Simulation

### When to Reset

Reset the simulation when you want to:
- Start completely fresh
- Try different settings
- Clear all the conversation history
- See how a new simulation plays out differently

### How to Reset

1. Click the **"Reset"** button (red button)
2. The screen will clear
3. Status returns to "Ready"
4. All previous exchanges are removed
5. Agents "forget" everything from the previous simulation

### What Gets Reset

- All conversation history
- All inner thoughts
- The turn counter
- Which coffee shop Erica is at

### What Doesn't Get Reset

- Your settings (exchanges count, images toggle)
- Your API key
- The agents' basic personalities

---

## Tips for Getting the Most Out of Agent Dreams

### Tip 1: Read the Inner Thoughts Carefully

The real story is in the inner thoughts! Compare what agents say versus what they think.

### Tip 2: Watch for Gossip

Pay attention to what Erica might share between coffee shops. Sometimes she accidentally reveals something!

### Tip 3: Run Multiple Simulations

Each simulation is unique because the AI generates new responses each time. Run several to see different stories unfold.

### Tip 4: Start Without Images

Images are cool, but they slow things down. Get familiar with the basic simulation first, then enable images.

### Tip 5: Use Step Mode to Predict

Before clicking Step, try to predict:
- What will the barista say?
- What will they be thinking?
- What will Erica say at the other shop?

It's fun to see if your predictions match!

### Tip 6: Look for Character Development

In longer simulations (5+ exchanges), watch how the agents' attitudes change over time.

### Tip 7: Notice the Location

The current location affects which barista appears. Erica alternates between shops.

### Tip 8: Try Different Exchange Counts

Short simulations (1-2) feel like quick encounters. Long ones (8-10) feel like developing relationships.

---

## Troubleshooting Common Problems

### Problem: "GOOGLE_AI_API_KEY not set"

**What it means:** The application can't find your API key.

**How to fix:**
1. Make sure you created a `.env` file (not `.env.example`)
2. Make sure it contains: `GOOGLE_AI_API_KEY=your_actual_key`
3. Make sure there are no spaces around the `=`
4. Restart the application (Ctrl+C then `npm run dev`)

### Problem: Nothing Happens When I Click Step

**What it means:** The AI is processing, or there's an error.

**How to fix:**
1. Wait a few more seconds (AI can take 5-10 seconds)
2. Check the terminal for error messages
3. Try clicking Reset and starting over
4. Check your internet connection

### Problem: "Failed to execute step" Error

**What it means:** Something went wrong with the AI request.

**Common causes:**
- Invalid API key
- API rate limit reached
- Network connection issues

**How to fix:**
1. Check your API key is correct
2. Wait a few minutes (you might have hit a rate limit)
3. Check your internet connection
4. Try resetting and starting again

### Problem: "no such table: conversations" Error

**What it means:** The database wasn't set up correctly.

**How to fix:**
1. Close the terminal window running the application (or press Ctrl+C)
2. Find and delete the `data` folder inside the Agent Dreams folder
3. Open a new terminal and navigate back to the Agent Dreams folder
4. Run `npm run dev` again

The database will be recreated automatically when you restart.

### Problem: The Page Shows "Loading..." Forever

**How to fix:**
1. Refresh the page (F5 or Ctrl+R)
2. Check if the terminal shows errors
3. Restart the application

### Problem: I Can't Open http://localhost:3000

**What it means:** The application might not be running.

**How to fix:**
1. Check the terminal - is it showing errors?
2. Make sure you ran `npm run dev`
3. Try a different port: `npm run dev -- -p 3001` then go to http://localhost:3001

### Problem: The Application Stopped

**What it means:** You probably closed the terminal or pressed Ctrl+C.

**How to fix:**
1. Open a new terminal
2. Navigate to the Agent Dreams folder
3. Run `npm run dev` again

---

## Frequently Asked Questions

### Q: Is this free to use?

**A:** The application itself is free. Google's AI API is free for personal use but has usage limits. If you hit the limit, wait an hour and try again.

### Q: Does it remember my previous simulations?

**A:** Only while the application is running. When you reset or restart, everything starts fresh. The database stores the current simulation only.

### Q: Can I create my own agents?

**A:** Yes! But it requires editing the code. See the Developer Guide for instructions.

### Q: Why are the agents named Jack, Claude, and Erica?

**A:** These are just creative names chosen for the demo. The personalities are designed to create interesting social dynamics.

### Q: How do the agents "remember" things?

**A:** The application keeps track of recent conversations (last 10) and inner thoughts (last 5). This history is sent to the AI with each request.

### Q: Why do the agents sometimes say similar things?

**A:** The AI generates responses based on the personality and context. Sometimes responses might feel similar. Try running more exchanges for more variety.

### Q: Can I run this offline?

**A:** No, Agent Dreams requires an internet connection to communicate with Google's AI.

### Q: Is my data private?

**A:** Your conversations are processed by Google's AI service. Google's privacy policy applies. The application itself doesn't collect or store your data externally.

### Q: Can multiple people use this at once?

**A:** The current version is designed for single-user use. Multiple users on the same computer would share the same simulation.

### Q: The images look weird. Is that normal?

**A:** AI-generated images can sometimes be unexpected or abstract. They're meant to capture the emotional essence rather than literal scenes.

### Q: How do I update to a new version?

**A:** Download the new version, copy your `.env` file to the new folder, and run `npm install` again.

---

## Getting Help

If you're still stuck after trying the troubleshooting steps:

1. Check the terminal window for error messages
2. Review the Developer Guide for technical details
3. Make sure all steps in this guide were followed exactly
4. Try deleting the `data/` folder and `node_modules/` folder, then reinstalling

Remember: The most common issues are:
- Missing or incorrect API key
- Forgetting to save the `.env` file
- Not keeping the terminal open while using the app

Happy simulating!
