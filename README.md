# The AI Morality Test

An interactive piece of public philosophy for PHIL 244. Visitors make 7 decisions across three chapters, in about 10 minutes. First they approve an AI-recommended strike against a 20-second clock, then split the blame when the system turns out to be wrong. Next they decide whether a weapon may engage on its own, name the accuracy that would justify it, and choose between an AI planner’s two strike plans (the tactical bomber and the terror bomber). Finally they relive two real nights when a machine was sure: Stanislav Petrov’s 1983 false alarm, and a missile-defense battery modelled on the 2003 Patriot friendly-fire shootdowns. After each choice, the site shows how consequentialist, deontological and other views judge it, what happened in real cases, and a question to reflect on.

The final page is a short conclusion: the argument the decisions add up to, discussion questions, sources and credits.

## Run it
No build step. Open `index.html` in any browser, or host the folder as a static site.

**GitHub Pages:** push this repo to GitHub, then go to Settings → Pages → Deploy from branch → `main` / root. The site appears at `https://<username>.github.io/<repo>/`.

Deep links work for every scene, for example `index.html#strike`, `#dial`, `#petrov`, `#patriot`, `#card`.

## Files
- `index.html`: page shell
- `css/style.css`: layout and components
- `css/theme.css`: the military briefing theme
- `js/art.js`: hand-built SVG illustrations
- `js/widgets.js`: interactive instruments (strike console, blame split, accuracy dial, Petrov screen, Patriot radar scope)
- `js/content.js`: every scene, dilemma and philosophical reveal
- `js/app.js`: engine, navigation, conclusion page, **team credits (edit before submitting)**

## Before submitting
Edit `TEAM` near the top of the final-card section in `js/app.js`.
