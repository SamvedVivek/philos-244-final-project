# The AI Morality Test

An interactive piece of public philosophy for PHIL 244. Visitors make 26 decisions that AI forces on us (self-driving car policies, a 20-second strike approval, Petrov's 1983 false alarm, a risk-score fairness simulator, black-box diagnosis, deepfakes and a misinformation network, cognitive offloading, AI companions, reward hacking, a dish of neurons that plays Pong). After each choice, ethical theories respond with the course readings behind them.

Every answer also trains a real perceptron with the delta rule from the Foundations lecture. In chapter 10 it seals predictions of the visitor's next three moral choices, then reveals the visitor's "moral fingerprint" as a punch card.

## Run it
No build step. Open `index.html` in any browser, or host the folder as a static site.

**GitHub Pages:** push this repo to GitHub, then go to Settings → Pages → Deploy from branch → `main` / root. The site appears at `https://<username>.github.io/<repo>/`.

Deep links work for every scene, for example `index.html#strike`, `#scores`, `#card`.

## Files
- `index.html`: page shell
- `css/style.css`: all styling
- `js/model.js`: the perceptron (softmax, delta rule, L2)
- `js/art.js`: hand-built SVG illustrations
- `js/widgets.js`: interactive instruments (strike console, Petrov screen, fairness simulator, network model, memory test, robot room, DishBrain, perceptron diagram)
- `js/content.js`: every scene, dilemma, feature vector and philosophical reveal
- `js/app.js`: engine, navigation, predictions, final card, **team credits (edit before submitting)**

## Before submitting
Edit `TEAM` near the top of the final-card section in `js/app.js`.
