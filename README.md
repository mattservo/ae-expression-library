# After Effects Expression Library

A collection of production-tested Adobe After Effects expressions built for automated motion graphics pipelines, dynamic typography, and batch-rendered templates.

## Expressions Included

### 1. Display Comp Name
* **File:** [`display-comp-name.js`](expressions/display-comp-name.js)
* **Apply to:** Text > Source Text
* **Description:** Dynamically displays the name of the current composition inside a text layer. Built for batch-versioning workflows where compositions are duplicated and renamed (for locations, titles, or data variations), eliminating manual text updates.

### 2. Conditional Keyword Line Break
* **File:** [`conditional-keyword-line-break.js`](expressions/conditional-keyword-line-break.js)
* **Apply to:** Text > Source Text
* **Description:** Pulls the current composition name, capitalizes every word, and automatically inserts a line break before specific capitalized trigger words (`"City"` or `"County"` by default). Lowercase instances are ignored to prevent unwanted breaks, and the trigger words can be swapped in the code for any keyword. Works best when paired with **Auto-Center Anchor Point**.

### 3. Auto-Center Anchor Point
* **File:** [`auto-center-anchor-point.js`](expressions/auto-center-anchor-point.js)
* **Apply to:** Transform > Anchor Point
* **Description:** Dynamically locks a layer's anchor point to its geometric center, even as text or shape content changes. Evaluates at frame 0 to ignore Text Animator offsets, keeping transforms and animations predictable.

### 4. Auto-Scale to Max Width
* **File:** [`auto-scale-to-max-width.js`](expressions/auto-scale-to-max-width.js)
* **Apply to:** Transform > Scale
* **Setup:** Add **Effect > Expression Controls > Slider Control** to the text layer and rename it `Max Width`.
* **Description:** Prevents text overflow by proportionally scaling a text layer down whenever its width exceeds the pixel limit set by the `Max Width` slider. Text shorter than the limit remains at its normal scale.

### 5. Dynamic Text Box
* **Files:** [`dynamic-text-box-size.js`](expressions/dynamic-text-box-size.js) and [`dynamic-text-box-position.js`](expressions/dynamic-text-box-position.js)
* **Apply to:** Shape Layer > Rectangle Path 1 > Size, and Shape Layer > Transform > Position
* **Setup:** Name your target text layer `"Text Layer"` (or update the layer name in the code).
* **Description:** A pair of expressions that automatically resize and center a rectangular shape layer behind a target text layer with customizable pixel padding, adapting in real time as the text changes.

### 6. Dynamic Audio Fade-Out
* **File:** [`dynamic-audio-fade-out.js`](expressions/dynamic-audio-fade-out.js)
* **Apply to:** Effect > Audio > Stereo Mixer > Left Level (pick-whip Right Level to Left Level)
* **Description:** Creates an automatic fade-out anchored to the layer's `outPoint` without keyframes, adapting automatically whenever the clip is trimmed. Because the fade runs through Stereo Mixer, you can still adjust the layer's main Audio Levels (dB) independently without breaking the fade.

### 7. Comp-Matched Layer Switcher
* **File:** [`comp-matched-layer-switcher.js`](expressions/comp-matched-layer-switcher.js)
* **Apply to:** Transform > Opacity
* **Description:** Built for batch-versioning templates. Stack every asset variation (such as regional maps, client logos, or product shots) into a single master composition and apply this expression to all of them. When you duplicate and rename the composition (for example, to `"Alabama"` or `"Alaska"`), each comp automatically isolates its matching layer at `100%` opacity and hides the rest at `0%`, eliminating manual layer-toggling across dozens of versions.

## How to Use
1. Select the target property in After Effects.
2. `Alt+Click` (Windows) or `Option+Click` (Mac) the property stopwatch to open the expression field.
3. Paste the expression code and press `Numpad Enter`.
