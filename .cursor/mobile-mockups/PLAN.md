# Mobile redesign plan

Review mockups first. No application source has been changed. After approval, the later work would land in the portfolio site and in the React Sudoku Solver source on `escockrell/SudokuSolver` branch `create-website-client-side-solve` (`web-ui/`), then a new production build would be copied into `sudoku-solver/`.

The GitHub repo `SudokuSolver` default branch is the original Java desktop app. The live website embed is the React build. The Java window is 800×700 and already has a number pad; the React app dropped that pad and kept desktop-sized layout.

## What is broken today

Checked at about 320px, 390px, and 768px.

### Portfolio home

- The header is a desktop row. On a phone the name wraps to two lines and the four links wrap onto a second row, so the first screen is mostly navigation.
- About Me is three long paragraphs before the photos. On a phone the photos sit far below the fold.
- The headshot file is 3200×4480 and about 3.5 MB, which is heavy on a phone connection.
- Project writeups hide behind disclosure triangles. The React app, the piece most people will try, is a small text link inside the second disclosure.
- Java screenshots are desktop window captures. They become readable only after the 600px rule, and they still show a Swing UI rather than the web app.
- Skill names appear only on hover. A phone has no hover, so the icons are unlabeled.
- `index.css` asks for Open Sans, but the page never loads that font.
- The footer position is calculated in `script.js` from viewport math. That is fragile on mobile browser chrome and on-screen keyboards.
- Body copy uses light gray on a purple-to-red gradient. It is readable, but small yellow links are the only strong accent.

### Contact page

- The same wrapping header appears here.
- Below 600px the form already goes full width, so the fields themselves are usable.
- Labels are centered, inputs are only 32px tall, and Send is a small outline button.
- Input text is 16px, which is good, but the tap targets are still tight.
- There is no footer, and success/failure is a browser `alert`.
- On a 320px-tall phone view the Send button sits at or below the fold after the message box.

### Sudoku Solver, empty and filled board

This is the worst phone experience.

- “Back to Ethan’s Portfolio” and “Solving Techniques” are `position: fixed` in the top-left. They sit on top of the title, so “Sudoku Solver” reads as “ku Solver” at 390px and “Solver” at 320px.
- Each cell is 45×45. The board is about 433px wide, so it is clipped on both sides of a 320–430px phone.
- The starting-puzzle string container is `width: calc(100ch)`, about 800px. The Copy button sits off the right edge. At 768px the board fits, but the string and Copy button still overflow.
- Entry depends on a hardware keyboard. Each cell is a text input whose key handler calls `preventDefault()` for every key. That is a poor match for a phone keyboard. The Java app’s 1–9 pad was not carried over.
- Reset and Solve are small and sit under the overflowed string field.
- There is no safe-area padding for notched phones.

### Sudoku Solver, solving, result, and error

- The loading overlay is a full-screen white sheet with “Solving puzzle...”. That part is clear.
- After a solve, the difficulty/time bar is `width: 450px`, so it hangs off the phone. The solved grid is still 433px. Two 81-character strings and Copy buttons overflow. New Puzzle / View Results / View Changes sit in one row and crowd the bottom.
- Validation errors such as “Must have at least 17 given digits” or “Row 1 has duplicate numbers” do show, but they appear under the overlapping header.
- An unsolvable puzzle uses the same metrics bar with “This puzzle is not solvable”.

### Results, walkthrough, and techniques

- Results is the least broken solver page at 390px. The cards work, but they are not full width, and the 200px back button is still a floating overlay.
- Change Walkthrough keeps the desktop layout: pencil-mark board beside Next / Previous / Reset. On a phone the buttons and the right side of the board are off-screen, the title is clipped to “Change Walkthr”, and the step text is cut off.
- Solving Techniques is readable as a list of levels. Open a lesson and the 40px technique boards overflow, two boards try to sit side by side, and the fixed Back buttons cover the title.

### Tablet, about 768px

- Home is close to the desktop layout and is usable. The about photo sits beside the text. Skills fit on one row.
- Contact is still a narrow centered column because the 600px full-width rule no longer applies. Fields are 50% of a 900px max body, which is acceptable but not generous.
- Solver board fits. Title no longer collides as badly. The 100ch string field still runs off the right edge.

## Proposed mobile layout

Keep the current look: purple-to-red gradient, light text, Proza Libre headings, yellow links, glass solver buttons. Change structure, tap size, and overflow.

Breakpoints to design for:

- Phone: 320–430px, single column, 16px page padding, 44px minimum tap targets.
- Tablet: around 768px, home can return to text-plus-photo, solver board can stay near the current cell size, strings still must fit.
- Desktop: keep the current 900px portfolio column and the current solver board size.

### Shared chrome

- Sticky compact header: name on the left, menu button on the right.
- Menu opens a full-width list of About Me, Projects, Skills, Contact.
- From 700px up, restore the current horizontal links and hide the menu button.
- Footer stays in normal document flow. Drop the JavaScript footer-margin calculation.

### Home

- Short first paragraph, then the two photos in a two-up row, then the remaining bio.
- Serve smaller photo files for the page. Keep the originals only if needed elsewhere.
- Projects become cards. The React solver card comes first, with a full-width “Open Sudoku Solver” button.
- Java project stays as a secondary card, with screenshots stacked full width.
- Skills become a labeled grid so names are visible without hover.

### Contact

- Same header and footer as home.
- Left-aligned labels, full-width 16px fields, taller inputs, full-width Send.
- Replace `alert` with an on-page success or error message.
- Keep EmailJS behavior otherwise unchanged.

### Sudoku Solver

- Replace floating corner buttons with a top bar: Portfolio and Techniques, then the full title.
- Scale the board to the screen: `width: min(100%, 396px)` and square cells. At 320px each cell is about 32px, which is still tappable; the number pad is the main entry method.
- Add a 1–9 pad plus Clear, matching the Java app. Keep keyboard entry for tablets and desktops.
- Stop calling `preventDefault()` on every key. Use `inputmode="numeric"` on cells.
- Puzzle strings wrap onto a few lines so all 81 digits stay visible, with Copy beside the block. The page itself does not scroll sideways.
- Metrics stack or sit in two equal columns that fit the screen.
- After solve, stack New Puzzle, View Results, and View Changes as full-width buttons on phones.
- Results cards go full width. Back sits in the top bar.
- Walkthrough: board first, then a row of Next / Previous / Reset, then the step text. Pencil marks stay, scaled with the cell.
- Techniques: stack lesson boards, scale them with the screen, keep captions under each board.
- Loading overlay stays over the board, using a dark scrim so “Solving puzzle...” stays readable. The error banner sits below the new top bar.

## What would change later in source

Portfolio repo `escockrell/escockrell.github.io`:

- `index.html`: header/menu markup, project cards, labeled skills, photo order.
- `index.css`: mobile header, stacked about layout, cards, skill grid, fluid type, footer in flow. Keep the current colors.
- `script.js`: menu toggle only. Remove footer distance math if the footer is in normal flow.
- `contact-page/contact.html` and `contact.css`: shared header/footer, larger fields, on-page status.
- `resources/images/`: add compressed headshot and family photo for page display.
- `sudoku-solver/`: replace with a new production build after the React source is updated. Do not hand-edit the hashed JS/CSS.

Sudoku Solver repo, branch `create-website-client-side-solve`:

- `web-ui/src/pages/InputPage.js` and `InputPage.css`: top bar, fluid board, number pad, wrapping strings, stacked actions, fluid metrics.
- `web-ui/src/components/SudokuCell.js`, `SudokuGrid.css`, `SudokuCell.css`, `App.css`: fluid cells, numeric input mode, safer key handling.
- `web-ui/src/components/ControlPanel.css`, `PortfolioButton.css`, `BackButton.css`: tap size and in-flow placement.
- `web-ui/src/pages/ResultsPage.css`, `ChangesPage.js`, `ChangesPage.css`: full-width cards, walkthrough controls under the board.
- `web-ui/src/pages/TechniquesPage.css`, `TechniqueBoard.css`: stacked, scaled lesson boards.
- `web-ui/src/index.css`: overflow-x hidden only after the overflowing widths are fixed; add safe-area padding.

Out of scope unless asked later: rewriting solver logic, changing puzzle rules, or restyling the Java desktop app.

## Mockups in this folder

Open `combined.html` to review the whole portfolio as one phone mockup. `index.html` links to that file first.

The combined mockup shows home, the open menu, contact, contact sent, and the Sudoku Solver screens: empty, filled, solving, solved, error, results, walkthrough, and techniques. Clicks move between those screens. It does not run the real solver.

The earlier one-screen files are still in this folder for comparison:

- `home.html`, `home-menu.html`
- `contact.html`, `contact-sent.html`
- `solver-empty.html`, `solver-filled.html`, `solver-solving.html`, `solver-solved.html`, `solver-error.html`
- `solver-results.html`, `solver-changes.html`, `solver-techniques.html`

These files are review mockups only. They are not the live site.
