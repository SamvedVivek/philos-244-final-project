# The AI Morality Test

An interactive piece of public philosophy for PHIL 244. Visitors make 13 decisions about AI in war across five chapters: approving a strike in 20 seconds and then assigning blame when it goes wrong, deciding whether a weapon may engage on its own and setting the accuracy that would justify it, choosing between a planner’s two strike plans and whether to hard-code the line between them, and reliving Stanislav Petrov’s 1983 false alarm, including a moral-luck counterfactual. After each choice, ethical theories respond with the course readings behind them.

Every answer also trains a real perceptron with the delta rule from the Foundations lecture. In chapter 5 it seals predictions of the visitor's next three moral choices, then reveals the visitor's "moral fingerprint" as a punch card.

## Run it
No build step. Open `index.html` in any browser, or host the folder as a static site.

**GitHub Pages:** push this repo to GitHub, then go to Settings → Pages → Deploy from branch → `main` / root. The site appears at `https://<username>.github.io/<repo>/`.

Deep links work for every scene, for example `index.html#strike`, `#dial`, `#petrov`, `#card`.

## Files
- `index.html`: page shell
- `css/style.css`: layout and components
- `css/theme.css`: the military briefing theme
- `js/model.js`: the perceptron (softmax, delta rule, L2)
- `js/art.js`: hand-built SVG illustrations
- `js/widgets.js`: interactive instruments (strike console, 100-target shift, blame split, accuracy dial, Petrov screen, perceptron diagram)
- `js/content.js`: every scene, dilemma, feature vector and philosophical reveal
- `js/tour.js`: guided tour and first-time tips
- `js/app.js`: engine, navigation, predictions, final card, **team credits (edit before submitting)**

## Before submitting
Edit `TEAM` near the top of the final-card section in `js/app.js`.
