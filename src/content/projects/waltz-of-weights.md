---
title: Waltz of Weights
order: 4
genre: 3D puzzle game
role: Gameplay Designer / Level Designer
summary: "Separate or possess two characters to trade remote interaction for strength and jumping."
focus: [Three-Weight Mechanic, Dual-Character Interaction, Rapid Prototyping]
accent: olive
year: 'Nov 2025'
image: images/waltz-of-weights/level-1.webp
imageAlt: A floating puzzle level with colored blocks, gates, and pressure plates.
tier: supporting
contribution: "Three-weight rules, possession interactions and puzzle maps."
outcome: "Playable jam prototype · 3 people · 3 days."
decision: "Connect two characters through a shared weight rule."
video: videos/waltz-of-weights/demo-1.mp4
team: "3 people"
platform: "Unity prototype"
videoTitle: "Remote interaction and moving boxes · 9 seconds"
---

## Gameplay overview

<div class="case-brief">

<figure><a href="../../images/waltz-of-weights/level-1.webp"><img src="../../images/waltz-of-weights/level-1.webp" alt="A floating puzzle level with colored blocks, gates, and pressure plates." loading="lazy"/></a><figcaption>Colored blocks and plates share the three-weight rule.</figcaption></figure>

<p>Control two characters with the keyboard and mouse. Stay separate for remote interaction, or possess the main body to become heavy, push heavy objects and jump, temporarily giving up remote control.</p>

</div>

<details class="case-details">
<summary><span class="when-closed">Read more</span><span class="when-open">Show less</span></summary>
<div class="case-detail-body">

### Problem

For the jam theme “Dance with the World,” I wanted one player to coordinate two characters with complementary abilities. We had three people and three days.

### Decision

I connected the two characters through **three weight states** and possession. The keyboard controls the main character; the mouse controls a separate lightweight character.

<div class="state-compare"><div><h3>Separate</h3><p><b>Mouse · light / blue</b><br/>Moves freely and remotely interacts with light items, including blue boxes and plates.</p><p><b>Body · medium / yellow</b><br/>Moves with WASD and interacts with medium and light items.</p></div><div><h3>Possessed</h3><p><b>Combined body · heavy / red</b><br/>Can push heavy objects. This is the only state that can jump.</p><p><b>Cost:</b> the mouse temporarily loses independent remote interaction.</p></div></div>

**The choice is reach versus strength:** stay separate to operate a distant light object, or possess the body to move a heavy obstacle and jump. This rule diagram explains abilities, not a demonstrated full level solution.

</div>
</details>

## One example

<div class="case-brief">

<figure><a href="../../images/waltz-of-weights/level-2.webp"><img src="../../images/waltz-of-weights/level-2.webp" alt="Waltz of Weights Three weight states and possession" loading="lazy"/></a><figcaption>The same level appears in the expanded possession demonstration.</figcaption></figure>

<p>A distant blue plate can be operated by the separate mouse character. Possession instead gives the body strength and jumping; the player trades remote reach for physical ability. This describes the rule, not a complete recorded solution.</p>

</div>

<details class="case-details">
<summary><span class="when-closed">Read more</span><span class="when-open">Show less</span></summary>
<div class="case-detail-body">

### Implementation evidence

Keyboard: move; **F** pushes a box; **R** restarts. Mouse: hold a blue plate, or select a blue box and drag its arrows.

<figure>
<video controls playsinline preload="none" poster="../../images/waltz-of-weights/level-2.webp" aria-label="Waltz of Weights Three weight states and possession">
<source src="../../videos/waltz-of-weights/demo-2.mp4" type="video/mp4" />
<a href="../../videos/waltz-of-weights/demo-2.mp4">Watch Three weight states and possession</a>
</video>
<figcaption>Three-weight puzzle · 27 seconds. Watch the character relationship alongside the colored boxes and plates; possession changes available actions.</figcaption>
</figure>

<figure>
<a href="../../images/waltz-of-weights/level-3.webp"><img src="../../images/waltz-of-weights/level-3.webp" alt="A pink floating level with raised paths and red, yellow, and blue puzzle objects." loading="lazy" width="2560" height="1440" /></a>
<figcaption>An additional level with raised paths and objects at different heights.</figcaption>
</figure>

</div>
</details>

## My contribution

<div class="case-brief">

<figure><a href="../../images/waltz-of-weights/level-3.webp"><img src="../../images/waltz-of-weights/level-3.webp" alt="A pink floating level with raised paths and red, yellow, and blue puzzle objects." loading="lazy"/></a><figcaption>A puzzle map I built around the shared weight rule.</figcaption></figure>

<p>I defined the three-weight and possession rules, designed the puzzle structure and built the maps. I worked with two programmers to deliver a playable prototype within three days.</p>

</div>

<details class="case-details">
<summary><span class="when-closed">Read more</span><span class="when-open">Show less</span></summary>
<div class="case-detail-body">

**I defined** gameplay logic and puzzle structure, built the maps, and worked with two programmers on the prototype. The player chooses which character, weight and interaction to use.

### Results & reflection

<span class="status accent">Playable jam prototype</span>

The team delivered a playable puzzle game in three days. Focusing on one shared rule gave the interactions and level puzzles a common foundation.

<details><summary>Evidence still to add</summary><p>The itch.io URL, a specific map revision and recorded playtest findings. The coordination experience is a design intent, not a measured outcome.</p></details>

</div>
</details>
