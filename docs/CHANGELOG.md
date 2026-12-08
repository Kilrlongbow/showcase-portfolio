# Portfolio V2 – Change Log

Working log of every change made after the V1 feedback round. Each entry follows the same template so it can be exported to the Word process log (`docs/build_docx.py` → `docs/Portfolio-V2-Process-Log.docx`).

Baseline: V1, commit `64acd8f`. Before screenshots: `docs/screenshots/before-*.png`.

<!-- Entry template
## ID · Title
- **Area:**
- **Feedback:**
- **Change:**
- **Why:**
- **Files:**
- **Before:** screenshot path
- **After:** screenshot path
- **Status:** Done | In progress | Waiting on content
-->

## 0.1 · Security upgrade of Next.js
- **Area:** Maintenance
- **Feedback:** Not from the feedback round. `npm audit` reported a critical advisory for Next.js 16.0.0–16.4.0 (remote code execution in the image optimisation API with SVG files, remote code execution in `use cache`, and a Server Actions denial of service).
- **Change:** Upgraded `next` and `eslint-config-next` from 16.4.0 to 16.4.6. After the upgrade `npm audit` reports 0 vulnerabilities and the production build passes.
- **Why:** The portfolio serves SVG project images, so the image-optimisation advisory applied to this site directly. Fixing it first means every later change is built and tested on a safe version.
- **Files:** `package.json`, `package-lock.json`
- **Before:** –
- **After:** –
- **Status:** Done

## 1.1 · Only the active project is highlighted
- **Area:** Home page
- **Feedback:** Improve colour coordination between folder titles and folder variants. Match or complement the text colours with the corresponding folder colours instead of keeping all titles red. *Review round 2:* only the active folder's name should be highlighted in a different colour; all other texts and folders keep their colours.
- **Change:** The selected name in the project wheel and its marker dot now take the active folder's colour. They used to be always red. All other names keep the V1 grey, the folders keep their own colours, and the Open button keeps its V1 style. Each project has an `ink` colour: its folder colour, darkened only where needed for 4.5:1 contrast on the papaya background. SmartHome uses `#2F6585` (folder `#669BBC` was 2.67:1) and the gold slot uses `#8A5A00` (folder `#D9A441` was 1.99:1). Round 1 also coloured every name and the button; that was reverted after review.
- **Why:** The highlighted name now visibly belongs to the highlighted folder, without making the rest of the page busier.
- **Files:** `data/projects.ts`, `components/wheel-carousel.tsx`, `components/hero.tsx`
- **Before:** docs/screenshots/before-home-desktop.png
- **After:** docs/screenshots/after-home-desktop.png
- **Status:** Done

## 1.2 · Home page fits one screen
- **Area:** Home page
- **Feedback:** Fix overlapping text, folders and other visual elements. Improve spacing so every element has enough room to breathe. *Review round 2:* keep the layout, the picture and the other elements as they were; remove the footer so the home page needs no further scrolling.
- **Change:** Round 1 rearranged the hero (folders moved off the photo, extra caption and hint). After review that was reverted, and the V1 layout and photo are back unchanged. Instead, the footer is hidden on the home page only (`HideOnHome`), so the page fits the screen. Measured with no scrolling at 1440×900, 1280×720 and 1024×700. On short laptop screens the folder block moves up only as far as needed to keep the Open button on screen (`top: min(30%, 100% − 468px)`); at normal heights it sits exactly where it did in V1. On phones the V1 stacked layout is still taller than the screen, so it scrolls (237 px at 390×844).
- **Why:** The layout and photo are part of the portfolio's identity. The scrolling on the home page came from the footer, not from the hero.
- **Files:** `components/hide-on-home.tsx`, `app/layout.tsx`, `components/hero.tsx`
- **Before:** docs/screenshots/before-home-desktop.png
- **After:** docs/screenshots/after-home-desktop.png
- **Status:** Done

## 1.3 · Opaque folder pop-ups
- **Area:** Home page
- **Feedback:** Make folder pop-ups fully opaque instead of transparent.
- **Change:** The lightbox backdrop changed from 80% see-through with a blur to solid page colour. Its round controls are now solid with a thin border, and the see-through gradient over the image was removed. The cards that fan out of a folder have a solid caption bar instead of a fading gradient.
- **Why:** With the page showing through, the pop-ups were hard to read and felt unfinished.
- **Files:** `components/image-lightbox.tsx`, `components/project-card.tsx`
- **Before:** –
- **After:** docs/screenshots/after-folder-open-desktop.png, docs/screenshots/after-lightbox-desktop.png
- **Status:** Done

## 1.4 · Folder contents explained
- **Area:** Home page
- **Feedback:** Include clear descriptions of the contents of each folder or pocket.
- **Change:** The cards that fan out of a folder are now labelled with what the folder contains: one card per case-study step ("The problem", "Research & early concepts", "Frontend build"). They used to say "HiccupViews screen 1". The same labels appear in the lightbox, and the full descriptions are on the new projects page (2.1). The caption under the folders from round 1 was removed after review to keep the V1 layout.
- **Why:** Visitors can see what is inside a folder by peeking into it, without any extra elements on the home page.
- **Files:** `components/animated-folder.tsx`, `data/projects.ts`
- **Before:** –
- **After:** docs/screenshots/after-folder-open-desktop.png
- **Status:** Done

## 1.5 · "WORK" becomes "EUGENE"
- **Area:** Home page
- **Feedback:** Replace the background word "WORK" with "EUGENE" to make the portfolio more personal.
- **Change:** The large background word now reads "Eugene", in the same place, size and colour as "Work" was.
- **Why:** It makes the portfolio more personal.
- **Files:** `components/hero.tsx`
- **Before:** docs/screenshots/before-home-desktop.png
- **After:** docs/screenshots/after-home-desktop.png
- **Status:** Done

## 1.6 · More realistic folders
- **Area:** Home page
- **Feedback:** Make the folders look more realistic (review round 2).
- **Change:** The back panel and tab are now drawn as one SVG shape with a curved shoulder, like a real folder, instead of two separate boxes. Two paper sheets peek out of the top and lift slightly when the folder opens. The front panel looks like card stock: light from above, a fold crease near the top edge, a diagonal sheen and a fine paper grain. A soft shadow under each folder replaces the hard black outlines. Size, position, colours and the open animation are unchanged, so the V1 layout stays the same.
- **Why:** The flat boxes read as icons. The extra depth and material detail make them look like folders you can open, which strengthens the portfolio's main idea.
- **Files:** `components/animated-folder.tsx`, `app/globals.css`
- **Before:** docs/screenshots/before-home-desktop.png
- **After:** docs/screenshots/after-home-desktop.png, docs/screenshots/after-folder-open-desktop.png
- **Status:** Done

## 1.7 · Blue folders, red when selected
- **Area:** Home page
- **Feedback:** Make all the folders blue, and when one is selected during the scroll it turns red (review round 3).
- **Change:** Every folder in the row is now steel blue (`#669BBC` from the site palette). The folder in the centre, the selected one, turns flag red (`#C1121F`), and the red moves from folder to folder as you scroll. The selected name in the project wheel and its marker dot are red to match, while the other names stay grey. This replaces the per-project colours from 1.1 on the home page. Case-study pages still use each project's own colour.
- **Why:** One colour for all folders makes the row calmer, and red is used for only one thing, so the selected folder stands out straight away.
- **Files:** `components/animated-folder.tsx`, `components/folder-row.tsx`, `components/hero.tsx`
- **Before:** docs/screenshots/before-home-desktop.png
- **After:** docs/screenshots/after-home-desktop.png, docs/screenshots/after-folder-open-desktop.png
- **Status:** Done

## 1.8 · Folder scrolling and opening
- **Area:** Home page
- **Feedback:** Scrolling should also work when hovering over the folders, in both directions. Clicking a folder after the hover animation should open it (review round 4).
- **Change:** Scroll: one mouse-wheel notch used to move two folders, because the leftover glide roughly doubled each step, so the row felt erratic. Now every notch or swipe moves exactly one folder. Up or left goes to the previous folder, down or right to the next, and the row wraps around at both ends. Small trackpad movements add up until they reach one step, and a short pause after each step stops one flick from skipping several folders. Opening: hovering still fans the folder open, and clicking it now opens the project's case study. Before, the click only toggled an invisible state. On touch screens the first tap fans the folder and the second opens the project. On the keyboard, Enter peeks inside and Enter again opens it. Clicking one of the fanned cards still opens the image viewer.
- **Why:** Scrolling is the main way through the folders, so it has to be predictable. Clicking a folder that is already open should do something.
- **Files:** `components/folder-row.tsx`
- **Before:** –
- **After:** –
- **Status:** Done (tested: down → next, up → previous, sideways in both directions, small trackpad deltas, and a click after hover opening `/projects/<slug>`)

## 1.9 · Clicking a folder further along keeps the animation going
- **Area:** Home page
- **Feedback:** Clicking a folder further along the row should also keep the folder animation going (review round 5).
- **Change:** Clicking a folder that is not in the centre used to make the row jump straight to it, and the folder stayed shut. Now the row slides smoothly to the clicked folder, which turns red as it reaches the centre and then fans its cards open, just like hovering does. Clicking it again opens the project. The arrow keys also slide one folder at a time instead of jumping, and pressing an arrow repeatedly queues the steps. Scrolling or dragging during the slide cancels the automatic fan-out.
- **Why:** Every way of moving through the folders (scroll, drag, keys or click) now has the same smooth movement, so the row reads as one continuous animation.
- **Files:** `components/folder-row.tsx`
- **Before:** –
- **After:** docs/screenshots/after-folder-open-desktop.png
- **Status:** Done (tested: clicking the next folder slides it in over several frames, it becomes the active project and fans open)

## 1.10 · Project wheel moves one project per scroll
- **Area:** Home page
- **Feedback:** Make the wheel move one project per scroll too (review round 6).
- **Change:** The curved project list on the right now works like the folders (1.8). Each mouse-wheel notch or trackpad swipe moves exactly one project: down for the next, up for the previous. Before, it spun freely and kept gliding, so one notch could skip names. Small trackpad movements add up to one step, and a short pause after each step stops one flick from racing through the list. The folders follow every step. Dragging and the keyboard work as before. The free-spinning mode is still available as an option (`stepWheel={false}`).
- **Why:** The wheel and the folders are two views of the same list, so they should behave the same way. Moving one project at a time makes it easy to land on the one you want.
- **Files:** `components/wheel-carousel.tsx`
- **Before:** –
- **After:** –
- **Status:** Done (tested: down → JoinUs → SmartHome, up → JoinUs → HiccupViews → New PR 2, with the folders and Open button following each step)

## 1.11 · Name and intro restructured
- **Area:** Home page
- **Feedback:** Most words still overlapped with the folder animations, and the name was not yet how Eugene wanted it. He asked to explore a new structure for this information, inspired by the Elias editorial hero, without losing the folder and wheel scrolling.
- **Change:** The left side of the home page now has three bands. (1) The name is the page title in giant type: EUGENE in red on the left, CHIVURAYISE in navy on the right, with the photo standing in front of it. This replaces the small red label and the faded background word. (2) The folder row sits below the name, and its cards fan up into open space over the name and photo, never over body text. (3) A bottom strip holds a roles line (Frontend developer / Interaction design / Fontys ICT, with red slashes), a short red rule, the description and the links, kept left of the photo. With a mouse, a circle follows the cursor over the name and shows the letters as outlines (off for touch screens and reduced motion). The folders, project wheel, Open button and scrolling are unchanged. Still fits one screen at 1440×900, 1280×720 and 1024×700. On phones the photo stands behind the folders, and the text follows below.
- **Why:** Each kind of content has its own zone, so the animations no longer cover text, and the name now leads the page.
- **Files:** `components/hero.tsx`, `components/name-spotlight.tsx` (new), `app/globals.css`
- **Before:** docs/screenshots/after-folder-open-desktop.png
- **After:** docs/screenshots/after-name-folder-open-desktop.png
- **Status:** Done

## 1.12 · Intro text above the folders
- **Area:** Home page
- **Feedback:** Eugene asked to move the text above the folders.
- **Change:** The intro strip (roles, red rule, description and links) moved from the bottom of the page to directly under the name. The folder row and the Open button now sit at the bottom, and the folder cards fan up into the space between the folders and the text. On short laptop screens (820px high or less) the folders are drawn at 70% size and the name is a little smaller, so the fanned cards still stop below the text. Measured with the cards fanned out: 50px clear at 1440×900, 7px at 1280×720 and 1px at 1024×700. All three still fit one screen with no scrolling. On phones the order is name, text, then photo and folders.
- **Why:** The text is read first, straight after the name, and the folders and photo follow as the visual part of the page.
- **Files:** `components/hero.tsx`, `app/globals.css`
- **Before:** docs/screenshots/after-name-folder-open-desktop.png
- **After:** docs/screenshots/after-text-above-folder-open-desktop.png
- **Status:** Done

## 1.13 · Footer bar on the home page
- **Area:** Home page
- **Feedback:** Eugene asked for View work, GitHub, About and Contact to sit at the bottom as a footer, with a matching design and a copyright line.
- **Change:** The links moved out of the intro text into a slim footer bar along the bottom of the home page. *Follow-up:* Eugene asked for no different colour and no bold letters, so the bar has the page background with a thin line above it, and the links and copyright are in regular-weight Inter, with the red underline on hover. On the left is "© 2026 Eugene Chivurayise / Frontend developer, Fontys ICT". The year comes from the same `CopyrightYear` as the main footer. The bar is 48px high, and the hero reserves that space, so the page still fits one screen. The name and the folders on short screens were made slightly smaller to keep the fanned cards clear of the text. Gaps measured with the cards fanned out: 42px at 1440×900, 51px at 1280×720, 25px at 1024×700. On phones the bar ends the page, with the links above the copyright.
- **Why:** The quick links read as navigation, not as part of the intro, and the home page gets a clear end like the other pages.
- **Files:** `components/home-footer.tsx` (new), `components/footer.tsx`, `components/hero.tsx`, `app/page.tsx`, `app/globals.css`
- **Before:** docs/screenshots/after-text-above-folder-open-desktop.png
- **After:** docs/screenshots/after-footer-folder-open-desktop.png
- **Status:** Done

## 1.14 · Name set as one block
- **Area:** Home page
- **Feedback:** Eugene asked for the last name to fit better, without the big space separating it from the first name, and to look more appealing.
- **Change:** EUGENE and CHIVURAYISE are now one left-aligned block of equal width. CHIVURAYISE is set at 0.6 of EUGENE's size, which makes both lines exactly as wide (measured from the Barlow Condensed ExtraBold Italic letter widths), and the two lines sit close together. The last name no longer runs behind the photo. The size follows both screen width and height, so the home page still fits one screen at 1440×900, 1280×720 and 1024×700. With the folders fanned out, the gaps to the text are 31px, 37px and 11px. On phones the block fills most of the width.
- **Why:** The name now reads as one strong unit next to the photo, instead of two words split across the page.
- **Files:** `app/globals.css`, `components/name-spotlight.tsx`, `components/hero.tsx`
- **Before:** docs/screenshots/after-footer-folder-open-desktop.png
- **After:** docs/screenshots/after-lockup-home-desktop.png
- **Status:** Done

## 1.15 · Name back as a watermark
- **Area:** Home page
- **Feedback:** Eugene asked to keep the original idea of the name as a watermark, not a solid headline, and to lay out EUGENE CHIVURAYISE better so the name and text sit well with the background.
- **Change:** The solid red and navy name block (1.11, 1.14) was removed. The full name is now a faint steel-blue watermark, as in the original "EUGENE", set as an equal-width block: EUGENE over CHIVURAYISE at 0.6 of its size. It sits in the open space under the text, behind the photo and the folders, anchored just above the folder row so both lines stay readable. With a mouse, the outline spotlight from 1.11 now works on the watermark: a circle follows the cursor and shows the letters as steel-blue outlines (off for touch screens and reduced motion). There is no visible red name label: the watermark is the name, and the page title (`h1`) stays for screen readers and search engines only. The text moved up to where it started in the original. With that room back, the folders on short laptop screens returned to 82% size (from 65%). Still fits one screen at 1440×900, 1280×720 and 1024×700. With the folders fanned out, the gaps to the text are 199px, 93px and 64px. On phones the watermark sits behind the photo, above the folders.
- **Why:** The name keeps the soft background character of the original design, while the text, photo and folders stay in front and easy to read.
- **Files:** `components/hero.tsx`, `components/name-watermark.tsx` (new), `app/globals.css`, `components/name-spotlight.tsx` (removed)
- **Before:** docs/screenshots/after-lockup-home-desktop.png
- **After:** docs/screenshots/after-watermark-home-desktop.png
- **Status:** Done

## 1.16 · Checked on all screen sizes
- **Area:** Home page
- **Feedback:** Eugene asked to optimise the home page for all screens.
- **Change:** The home page was measured at 14 sizes: phones (360×640, 390×844, 430×932), tablets (768×1024, 1024×768, 1024×1366), laptops (1024×700, 1280×720, 1280×800, 1366×768) and desktops (1440×900, 1536×864, 1920×1080, 2560×1440). Nothing scrolls sideways at any size, and every laptop and desktop size fits one screen. Two fixes came out of it. (1) On very large screens the name watermark grew so big it ran into the project wheel; its size is now capped at 300px, so it stays in the left column. (2) On narrow screens the roles line wrapped with a slash at the start of a line; each slash now stays at the end of the role before it.
- **Why:** The layout holds up on whatever screen a visitor or assessor uses.
- **Files:** `app/globals.css`, `components/hero.tsx`
- **Before:** –
- **After:** docs/screenshots/after-allscreens-2560.png, docs/screenshots/after-allscreens-phone-se.png
- **Status:** Done

## 2.4 · Project grid and easier case-study navigation
- **Area:** Navigation & project pages
- **Feedback:** Eugene asked to make the projects overview and the project pages more appealing and easier to navigate, adapting a blog-grid layout.
- **Change:** *All Projects:* a short header, a full-width divider, then filter buttons (All, UX research, UI & visual design, Interaction & motion, each with a count) that narrow the grid without leaving the page. The projects show in a three-column grid of cards (two on tablets, one on phones). Each card has a 16:9 cover with the folder-colour bar, a meta line (discipline · when), the title in the project's colour with an arrow, and a three-line summary. The whole card is one link; on hover the cover zooms in slightly and the card gets a soft blue tint. *Case studies:* a breadcrumb at the top (← All projects / discipline / project), larger previous/next cards, and a "More projects" section at the end with the next three projects as the same cards, plus "View all". Screen readers hear how many projects a filter shows; zoom and tint are off under reduced motion.
- **Why:** Visitors can scan all work at a glance, narrow it to what interests them, and always see where they are and where to go next.
- **Files:** `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `components/projects/project-tile.tsx` (new), `components/projects/project-browser.tsx` (new), `components/projects/full-width-divider.tsx` (new)
- **Before:** –
- **After:** docs/screenshots/after-grid-projects-desktop.png, docs/screenshots/after-grid-case-bottom.png
- **Status:** Done

## 2.5 · HiccupViews case study with a looping photo reel
- **Area:** Project pages
- **Feedback:** Eugene asked to restructure the HiccupViews page so it shows what the project really was, with the photos looping endlessly while the story scrolls, using the HaloReel component and the full project narrative.
- **Change:** HiccupViews now has its own long-form case study. *Header:* "Selected project / 01 · 2026", the title, the tagline "Photography. Design. Technology.", the summary, four facts (role, type, disciplines, stack) and links to the live site and the code. *Body:* on desktop a ring of 16 of Eugene's own photos turns on its own in a sticky column on the left, running out to the screen edge, while 11 chapters scroll on the right (overview, challenge, research & strategy, visual identity, UX & interface, development, photography, iteration, outcome, future exploration, reflection). Beside the ring a large counter shows the chapter in view ("06 / 11 · Development"). On phones the full ring sits as a band above the chapters. Each chapter has a short text and real evidence from the project files: moodboards, logo tests and the final logo, the colour palette, sitemaps, a hand-drawn and a digital wireframe, V1 and V2 screenshots, and photos. The AR chapter is clearly labelled "Concept, not built yet". The ring can also be dragged or turned with the arrow keys, pauses on hover, and stays still under reduced motion. The other case studies keep their layout. The reel is the HaloReel component, added under `components/ui/` (the shadcn location for reusable building blocks); missing prop types were added, and it uses `next/image`.
- **Why:** The project is the strongest proof that Eugene can take an idea from research to a live product. Showing the process with real evidence, while the photography stays in view the whole time, tells that story far better than four short paragraphs.
- **Files:** `components/ui/halo-reel.tsx` (new), `components/projects/reel-case-study.tsx` (new), `app/projects/[slug]/page.tsx`, `data/projects.ts`, `public/images/projects/hiccupviews/` (new)
- **Before:** docs/screenshots/after-grid-case-top.png
- **After:** docs/screenshots/after-reel-hiccupviews-top.png, docs/screenshots/after-reel-hiccupviews-scroll.png, docs/screenshots/after-reel-hiccupviews-mobile.png
- **Status:** Done

## 2.6 · Crow Studio case study with a wall of question cards
- **Area:** Project pages
- **Feedback:** Eugene asked to fix up the Crow Studio project the same way as HiccupViews: use the AssistantWall component as the template for the example cards, use his written project overview, and pull evidence from his own project files. Choices: call the game Kauwe Bende, show the game's real question cards on the wall, and place the wall as a full-width band.
- **Change:** Crow Studio now has its own long-form case study. *Header:* "Case study / 02 · 2026", the tagline "Branding. Strategy. Collaboration.", a new summary and four facts (my role, team, stakeholder, disciplines). *Wall:* a full-width band of frosted glass cards in the Crow Studio palette (navy, violet, pink) with a "crow" badge, cycling through 12 real questions from the Kauwe Bende deck. A card can be clicked to bring it to the centre; it stays still under reduced motion; screen readers get the questions as a plain list. *Story:* 15 chapters following the recommended structure (overview, stakeholder, establishing the agency, my role, research, naming & symbolism, strategy, visual identity, applications, guidelines, testing, collaboration, outcome, reflection, and the next chapter: Kauwe Bende), with evidence from the brand guide, branding iterations, team SWOT, team charter, card sheets and user-testing report. On desktop a sticky chapter index beside the story shows where you are and jumps to any chapter. The chapter layout is now one shared component, so HiccupViews and Crow Studio match. The AssistantWall component was added under `components/ui/`; its broken line breaks were repaired, refs are synced after render, the noise texture is made after mount (no hydration mismatch), it uses the site font, and a `decorative` option keeps its repeated cards out of the keyboard order.
- **Why:** The page now shows that the project was more than a game: Eugene helped build a whole agency identity, and the cards on the wall show the product that identity led to.
- **Files:** `components/ui/assistant-wall.tsx` (new), `components/projects/wall-case-study.tsx` (new), `components/projects/case-study-chapter.tsx` (new), `components/projects/reel-case-study.tsx`, `app/projects/[slug]/page.tsx`, `data/projects.ts`, `public/images/projects/crow-studio/` (new)
- **Before:** –
- **After:** docs/screenshots/after-wall-crow-studio-desktop.png, docs/screenshots/after-wall-crow-studio-chapters.png, docs/screenshots/after-wall-crow-studio-mobile.png
- **Status:** Done

## 2.7 · Crow Studios name
- **Area:** Project pages
- **Feedback:** Eugene asked to use the agency's full name, "Crow Studios".
- **Change:** The project title is now "Crow Studios" everywhere it is shown: home folder and wheel, projects grid, case-study header, breadcrumb, previous/next and "More projects" cards. The page address stays `/projects/crow-studio`, so existing links keep working. Text quoted from images (early sketches, the brand-guide slide, Eugene's first concept wordmark) still says "Crow Studio", because that is what those images show.
- **Why:** It matches the name the team chose and uses in the brand guide and logo lockups.
- **Files:** `data/projects.ts`
- **Before:** –
- **After:** –
- **Status:** Done

## 2.8 · Flash cards instead of assistant cards
- **Area:** Project pages
- **Feedback:** Eugene asked to scrap the frosted "assistant" card design, keep the card animation, redesign the cards as flash cards, and not make it slow.
- **Change:** The AssistantWall is removed. A new `FlashCardWall` keeps its staggered hand-off motion (cards leave a beat after each other, with motion blur that settles into crisp type), but every card is now a Kauwe Bende flash card: a thick border in the category colour from the printed deck (yellow Positive, blue Reflective, green Future, red Competitive), a white face with the category label and the card's symbol (crow, feather, stick or egg), the question in bold, and the deck name with the symbol upside down at the foot, like a playing card. Cards rest at a slight tilt, like a spread deck, and straighten and lift on hover. The motion runs twice as fast as the original (speed 2) and a new card comes to the centre every 3 seconds instead of every 10. The deck grew to 16 real questions (four per category), and cards are placed so the same question never appears twice on screen and neighbouring cards always differ in colour. The glass, glow and microphone details of the assistant design are gone.
- **Why:** Flash cards show what the game actually looks like, and the quicker rhythm keeps the band lively instead of drifting.
- **Files:** `components/ui/flashcard-wall.tsx` (new), `components/ui/assistant-wall.tsx` (removed), `components/projects/wall-case-study.tsx`, `data/projects.ts`
- **Before:** docs/screenshots/after-wall-crow-studio-desktop.png
- **After:** docs/screenshots/after-flashcards-crow-studio-desktop.png, docs/screenshots/after-flashcards-crow-studio-mobile.png
- **Status:** Done

## 2.9 · Flash cards in the site palette, and a performance clean-up
- **Area:** Project pages, home page, performance
- **Feedback:** "The colours and imagery don't quite sit well, the cards should not have a background but embed into the collection." Then: "The website is lagging and not responsive, clean it up."
- **Change:** *Cards:* the dark violet band is gone. The flash cards now sit straight on the page and fade out at every edge, so they read as part of the case study. Each card is white with a thin border in its category colour, now taken from the portfolio palette: gold for Positive, steel blue for Reflective, deep-space navy for Future and flag red for Competitive. The text is navy, as on the rest of the site. *Speed:*
  - **Flash-card wall:** the per-card motion blur (an SVG filter on every moving card, the most expensive part) is removed. The animation loop now sleeps between hand-offs instead of redrawing every frame, and only touches a card when it actually moves. The edge fade is a GPU mask over cards that already sit on their own compositor layers.
  - **Case studies:** scrolling only updates the chapter index. The wall and the chapters are memoised, so they no longer re-render on every chapter change (the Crow Studios script time while scrolling dropped from about 57 ms to about 21 ms per 4 seconds).
  - **Home:** the name spotlight no longer repaints the large name on every mouse move anywhere on the window, only when the cursor is near it (home page main-thread time while scrolling dropped from about 129 ms to about 35 ms per 4 seconds).
  - **HiccupViews:** the reel cards get their own compositor layer and a lighter shadow, and the fixed case-study backdrop is promoted to its own layer.
- **Why:** The site should feel instant. The wall now belongs to the page instead of sitting on top of it.
- **Files:** `components/ui/flashcard-wall.tsx`, `components/projects/wall-case-study.tsx`, `components/projects/case-study-chapter.tsx`, `components/projects/reel-case-study.tsx`, `components/ui/halo-reel.tsx`, `components/name-watermark.tsx`, `app/projects/[slug]/page.tsx`
- **Before:** docs/screenshots/after-flashcards-crow-studio-desktop.png
- **After:** docs/screenshots/after-cleanup-crow-studio-desktop.png
- **Status:** Done

## 2.11 · Card wall restored, images without background frames
- **Area:** Project pages
- **Feedback:** "Undo last changes, it's working fine. All images added to the files should not sit on top of another card with a different colour background, make it transparent."
- **Change:** The removal of the flash-card wall and the cap on the HiccupViews photo ring (the change between 2.9 and this entry, reverted in Git) is undone, so the site is back to entry 2.9. Images no longer sit on a coloured card: the beige frame behind the case-study evidence images, behind the images on the other case studies, and behind the photo-ring cards while they load is removed. Images shown whole (scans, logos, slides, sitemaps, card sheets) are blended with multiply, so their white paper becomes see-through and only the artwork shows on the page. Photos that fill their frame are unchanged.
- **Why:** The evidence should read as part of the page, not as boxes stacked on top of it.
- **Files:** `components/projects/case-study-chapter.tsx`, `app/projects/[slug]/page.tsx`, `components/ui/halo-reel.tsx`
- **Before:** docs/screenshots/after-cleanup-crow-studio-desktop.png
- **After:** docs/screenshots/after-transparent-crow-studio.png, docs/screenshots/after-transparent-hiccupviews.png
- **Status:** Done

## 2.12 · Kauwe Bende's completion: the playable game
- **Area:** Project pages
- **Feedback:** Eugene asked to include the completion of Kauwe Bende in the Crow Studios project, with the final result being a playable game at https://kauwebende.vercel.app/.
- **Change:**
  - *New chapter 15, "The final game":* the finished Kauwe Bende combines the physical cards with a companion web app on a tablet. The colour of the card played decides which category to tap, and the app then shows a random question. The chapter lists what the app does: four 3D category cards built with Three.js, random questions per category, a Dutch read-aloud voice, one "other question" per turn, tilting the tablet to move the scene, and installing to the home screen. It shows three screenshots of the live game in phone frames (the 3D cards, a Positive question, the built-in rules) and a "Play Kauwe Bende" button. All of this was checked against the live site and its rules.
  - *Chapter 14 "Kauwe Bende"* now covers the game's development and testing, and *Personal reflection* moves to the end (16 chapters in total).
  - *Header and card:* the case-study header has a "Play Kauwe Bende" link; the summary mentions the playable game, and the stack now includes Three.js and Vite.
  - *Layout:* a new `phones` option on chapters shows screenshots side by side in a phone frame.
- **Why:** The project now ends with its real outcome: a game anyone can open and play.
- **Files:** `data/projects.ts`, `components/projects/case-study-chapter.tsx`, `public/images/projects/crow-studio/kauwe-live-*.jpg` (new)
- **Before:** –
- **After:** docs/screenshots/after-final-game-crow-studio.png
- **Status:** Done

## 2.13 · Krom Studio case study: Linked, with a mesh-gradient figure
- **Area:** Project pages
- **Feedback:** Eugene asked to do the same for Krom Studio as for HiccupViews and Crow Studios, to use the pasted MeshGradientSVG component, and to build the story from his reading guide and project files.
- **Change:**
  - *Header:* "Case study / 03 · 2026 – 2027", the tagline "Research. Design. Development.", four facts (my role, the team by name, Krom Studio as client, status) and links to the live app and the public repository.
  - *Figure band:* under the header, a floating mesh-gradient blob in Linked's own palette sits next to the service principle from the research: "You're safe to pause here. What would help you right now?" Its eyes follow the cursor.
  - *14 chapters, with a sticky index:* overview, brief (with the main research question), research, problem framing, user journey, concept, interface design, my role, NFC wristbands, development, the live prototype in phone frames, testing, collaboration and reflection.
  - *Evidence:* the team's design documents (audience map, help spectrum, Sara's journey, three concept directions, sitemap, wireframes, NFC sequence, request states), the Trello assignment chart, and three screenshots of the live app.
  - *Accuracy:* "My role" lists Eugene's own commits in the team repository: NFC wristbands, Web Serial registration, the Vercel and Postgres backend, shared requests, feedback, and the phone-first redesign. Testing is stated honestly: automated tests cover every part, and user testing is planned before the project ends in January 2027.
  - *Component:* the pasted component is in `components/ui/shader-svg.tsx` with the `@paper-design/shaders-react` package, rewritten for speed. The eyes follow the cursor without re-rendering React, the shader pauses off screen and under reduced motion, the shape is a CSS clip path instead of a canvas inside SVG `foreignObject`, and the blink moved from `styled-jsx` to the global stylesheet.
- **Why:** The page now shows the whole project, from research to a live app, with Eugene's own part clearly marked.
- **Files:** `components/ui/shader-svg.tsx` (new), `components/projects/wall-case-study.tsx`, `app/projects/[slug]/page.tsx`, `app/globals.css`, `data/projects.ts`, `package.json`, `package-lock.json`, `public/images/projects/krom-studio/` (new)
- **Before:** –
- **After:** docs/screenshots/after-krom-studio-top.png, docs/screenshots/after-krom-studio-nfc.png, docs/screenshots/after-krom-studio-mobile.png
- **Status:** Done (user-testing results to add when available)

## 2.14 · Better covers and folder pop-ups, fewer obvious texts
- **Area:** Projects overview, home page, About page
- **Feedback:** "Remove obvious texts like 'Every project in one place. Filter by the kind of work, or browse the same projects as folders on the home page.' And use better cover images and folder image pop-ups to make it more appealing."
- **Change:**
  - *Texts:* removed the projects-page intro, the "every project is a folder you can open" lines and the visible "Replace this text with your own story" placeholder on About, the "Click a card…" and "Move your cursor…" instructions in captions, and the "← → to navigate" hint in the image viewer (the arrow keys still work).
  - *Covers:* projects now have their own wide cover for the project cards and the home wheel. HiccupViews shows the finished site's hero (the logo in a ring of photos). Crow Studios and Krom Studio show three live phone screens fanned on the project's own dark colour: the Kauwe Bende rules, 3D cards and a question; and Linked's feedback, help and wristband pages.
  - *Folder pop-ups:* each folder now fans out three strong images with short labels. HiccupViews: Portraits, Events, The website. Crow Studios: the logo, Kauwe Bende, Playable game. Krom Studio: Ask for help, NFC wristbands, Feedback. In the image viewer every image is shown whole on a soft blurred copy of itself, so portrait, landscape and phone images all fill the frame without white bands.
- **Why:** The first things a visitor sees are now the work itself, not instructions or diagrams.
- **Files:** `data/projects.ts`, `components/projects/project-tile.tsx`, `components/hero.tsx`, `components/animated-folder.tsx`, `components/image-lightbox.tsx`, `app/projects/page.tsx`, `app/about/page.tsx`, new images in `public/images/projects/{hiccupviews,crow-studio,krom-studio}/` (`cover.jpg`, `fan-*.jpg`)
- **Before:** docs/screenshots/after-grid-projects-desktop.png
- **After:** docs/screenshots/after-covers-projects-desktop.png, docs/screenshots/after-covers-folder-open-desktop.png, docs/screenshots/after-covers-lightbox-desktop.png
- **Status:** Done (About page still needs Eugene's own story)

## 2.15 · SmartHome project removed
- **Area:** Projects
- **Feedback:** Eugene asked to remove the SmartHome project.
- **Change:** SmartHome is removed from the site: its folder on the home page, its name in the project wheel, its card on All Projects (the filters now count 3 projects), its case-study page and its four placeholder images. The home page still fills one screen and the wheel repeats the remaining three projects.
- **Why:** It had no real content yet (placeholder images and "Description coming soon"), so it weakened the three finished case studies.
- **Files:** `data/projects.ts`, `public/images/projects/smarthome-*.svg` (removed)
- **Before:** docs/screenshots/after-covers-projects-desktop.png
- **After:** docs/screenshots/after-no-smarthome-home-desktop.png, docs/screenshots/after-no-smarthome-projects-desktop.png
- **Status:** Done

## 2.1 · New "All Projects" page
- **Area:** Navigation & accessibility
- **Feedback:** Create a separate page that clearly lists and explains every project in the portfolio. Provide an alternative way to explore projects for users who find the homepage animations difficult to navigate.
- **Change:** New page at `/projects`. It lists every project as a plain card grid, grouped by discipline, and has jump links to each group. Each card shows the cover image, title in the project colour, summary, role, stack, what is inside, and a link to the case study (the whole card is clickable and has a visible keyboard focus ring). No animation is needed to use it.
- **Why:** The folders are the creative concept, but they should not be the only way in. This page also suits keyboard, screen-reader and reduced-motion users, and visitors who just want an overview.
- **Files:** `app/projects/page.tsx`, `data/projects.ts`
- **Before:** –
- **After:** docs/screenshots/after-projects-desktop.png, docs/screenshots/after-projects-mobile.png
- **Status:** Done

## 2.2 · Clearer navigation
- **Area:** Navigation & accessibility
- **Feedback:** Make the overall navigation more intuitive and understandable.
- **Change:** The main menu is now Home · Projects · About Me · Contact, and Projects stays highlighted on the case-study pages. The extra hint and "See all projects as a list" link added under the folders in round 1 were removed after review to keep the V1 home layout. The menu link is now the way to the list view.
- **Why:** The projects can be reached without the animation, from every page, without changing the home page.
- **Files:** `components/nav.tsx`
- **Before:** docs/screenshots/before-home-desktop.png
- **After:** docs/screenshots/after-home-desktop.png
- **Status:** Done

## 3.1 · Research: Lando Norris website
- **Area:** About page
- **Feedback:** Research the Lando Norris website for animation and interaction inspiration.
- **Change:** I studied landonorris.com and took four takeaways from it. (1) Every helmet card has a base image and a hover image, so hovering reveals a second side of the same object. (2) It uses one strong accent colour (lime) against calm neutrals. (3) A big signature-style name acts as a personal brand mark. (4) Small playful prompts invite interaction ("tap to lock", "Back to scroll"). Applied here: the About photo became a card with two sides (see 3.2), the name is used as a brand mark (1.5), and each project has its own accent colour (1.1).
- **Why:** Feedback asked for a more engaging, personal About page. The Lando Norris site does that with a few strong, repeated interactions rather than lots of movement.
- **Files:** –
- **Before:** –
- **After:** –
- **Status:** Done

## 3.2 · Flip-card portrait
- **Area:** About page
- **Feedback:** Explore animating the personal image to make the page more engaging. Consider a flip animation that reveals the front of the image.
- **Change:** The photo is now a card. It tilts slightly towards the mouse, and a click, tap or Enter flips it to a dark back side with "Hi, I'm Eugene" and three short facts. A "Flip me" / "Flip back" label shows that it is interactive. It is a real `<button>` with `aria-pressed` and a clear label. With reduced motion it does not tilt and fades between the sides instead of rotating. On desktop the card stays in view while the text scrolls.
- **Why:** It makes the page more engaging without a lot of movement, and the back side is a place for personality.
- **Files:** `components/flip-portrait.tsx`, `app/about/page.tsx`
- **Before:** docs/screenshots/before-about-desktop.png
- **After:** docs/screenshots/after-about-desktop.png, docs/screenshots/after-about-flipped-desktop.png
- **Status:** Done (the facts on the back are placeholders for Eugene to confirm)

## 4.1 · Home page scroll behaviour kept as in V1
- **Area:** Portfolio page & scrolling
- **Feedback:** Reduce excessive movement during scrolling. Ensure scrolling effects work correctly without distracting users. *Review round 2:* keep the other scroll functions as they were.
- **Change:** Round 1 made the folder row react only to sideways scrolling and stopped the wheel taking over scrolling on mobile. After review those changes were reverted, and the folders and project wheel scroll exactly as in V1. Now that the home page fits one screen (1.2), the mouse wheel is only used to browse the folders, so it no longer competes with scrolling the page.
- **Why:** Scrolling through the folders is a core part of the home page. The conflict came from the page itself scrolling, and removing the footer fixed that.
- **Files:** `components/folder-row.tsx`, `components/wheel-carousel.tsx`
- **Before:** –
- **After:** –
- **Status:** Done

## 4.2 · Fixed background on the case-study pages
- **Area:** Portfolio page & scrolling
- **Feedback:** Consider keeping the background stationary while the content scrolls. Improve scroll animation performance and smoothness.
- **Change:** Each case-study page now has a fixed background: a soft glow in the project colour and the project title very large and faint. The content scrolls over it on solid panels. Sections fade in and rise 24 px as they enter the screen, using CSS scroll-driven animations (`animation-timeline: view()`). These run in the browser's compositor with no JavaScript scroll listeners and are skipped when reduced motion is on or the browser has no support. The body text is no longer bold italic.
- **Why:** A still background gives a calm sense of place, and the CSS-only reveal stays smooth because it does not run JavaScript on every scroll event.
- **Files:** `app/projects/[slug]/page.tsx`, `app/globals.css`
- **Before:** docs/screenshots/before-projects-hiccupviews-desktop.png
- **After:** docs/screenshots/after-projects-hiccupviews-desktop.png
- **Status:** Done

## 5.1 · Projects grouped by discipline
- **Area:** Portfolio structure & content
- **Feedback:** Organise the portfolio into clear, relevant topics or categories. Make sure projects are grouped logically under the appropriate topics.
- **Change:** There are four disciplines, each with a one-line explanation: UX research, UI & visual design, Frontend development, and Interaction & motion. Every project has a `discipline`, and the projects page and homepage caption use it.
- **Why:** Grouping by kind of work shows the range of skills and helps visitors find relevant work quickly.
- **Files:** `data/projects.ts`, `app/projects/page.tsx`
- **Before:** –
- **After:** docs/screenshots/after-projects-desktop.png
- **Status:** Waiting on content. The current assignments are first guesses (HiccupViews: Frontend, JoinUs: UI & visual design, SmartHome: Interaction & motion), and Eugene needs to confirm them.

## 5.2 · Case-study structure and prompts
- **Area:** Portfolio structure & content
- **Feedback:** Improve the quality, relevance and completeness of project content. Make project descriptions clear enough for visitors to understand the work.
- **Change:** Every case study follows the same four steps: The problem → Research & early concepts → Frontend build → Result & reflection. The placeholder text is now a set of specific writing prompts that ask for the audience, the brief, research findings, an idea that was rejected, key technical decisions, accessibility and performance, feedback, and lessons learned. If a summary has not been written yet, it is hidden on the site (`isPlaceholder`), so "TODO" text never goes live.
- **Why:** The same structure on every page makes the case studies easy to scan and compare, and the prompts make writing the real content quicker.
- **Files:** `data/projects.ts`, `app/projects/[slug]/page.tsx`
- **Before:** docs/screenshots/before-projects-hiccupviews-desktop.png
- **After:** docs/screenshots/after-projects-hiccupviews-desktop.png
- **Status:** Done (structure)

## 5.3 · Real project content
- **Area:** Portfolio structure & content
- **Feedback:** Improve the quality, relevance and completeness of project content.
- **Change:** Still to do. Eugene will supply the real summaries, case-study texts, screenshots and confirmed disciplines for HiccupViews, JoinUs and SmartHome. All placeholders are marked `TODO(Eugene)` in `data/projects.ts` and `app/about/page.tsx`.
- **Why:** Only the project owner can write accurate project content.
- **Files:** `data/projects.ts`, `public/images/projects/`
- **Before:** –
- **After:** –
- **Status:** Waiting on content

## 5.4 · Creative concept kept
- **Area:** Portfolio structure & content
- **Feedback:** Maintain the existing creative concept while refining its basic usability and presentation.
- **Change:** The folders, the curved wheel, the fan-out cards, the lightbox and the colour palette are all unchanged in concept. Every change above refines layout, colour, readability or control, and the projects list was added next to the folders, not instead of them.
- **Why:** The folder concept is what makes the portfolio memorable. The feedback was about usability, not the idea.
- **Files:** –
- **Before:** docs/screenshots/before-home-desktop.png
- **After:** docs/screenshots/after-home-desktop.png
- **Status:** Done

## 6.1 · Exploring more creative fonts
- **Area:** Typography
- **Feedback:** Explore more creative fonts within the portfolio.
- **Change:** Round 1 built a temporary page comparing three directions: editorial (Fraunces, Instrument Serif), handmade (Caveat Brush, Permanent Marker) and racing (Unbounded, Big Shoulders). After review, font changes are on hold, so the comparison page was removed and the site keeps Barlow Condensed and Inter. It is still in the git history (commit `6758dd5`) if needed.
- **Why:** This round focused on layout and usability.
- **Files:** `app/fonts/page.tsx` (removed)
- **Before:** –
- **After:** –
- **Status:** Skipped for now

## R.1 · Review of round 1
- **Area:** Review
- **Feedback:** The layout had to stay the same without changing the picture or other elements. Remove the footer so that no further page scrolling is needed on the home page, but keep the other scroll functions as they were. Only the active folder's name should be highlighted in a different colour; the rest of the texts and folders stay the same. Skip the font changes for now.
- **Change:** The home hero, folder row and project wheel were restored to V1. On top of that, only the requested changes were applied again: the "Eugene" background word, the colour on the active name only, folder contents on the fan-out cards, and the footer hidden on the home page. The font comparison page was removed. The projects page, the About flip card, opaque pop-ups and case-study changes stay. Entries 1.1, 1.2, 1.4, 1.5, 2.2, 4.1 and 6.1 were updated to match.
- **Why:** The folder layout is the creative concept and should be refined, not redesigned.
- **Files:** `components/hero.tsx`, `components/folder-row.tsx`, `components/wheel-carousel.tsx`, `components/animated-folder.tsx`, `components/hide-on-home.tsx`, `app/layout.tsx`
- **Before:** –
- **After:** docs/screenshots/after-home-desktop.png
- **Status:** Done

## 5.5 · HiccupViews, Crow Studio and Krom Studio added as real work
- **Area:** Portfolio structure & content
- **Feedback:** Improve the quality, relevance and completeness of project content (see 5.3). Eugene asked to add HiccupViews, Crow Studio and Krom Studio as work he has done, kept brief.
- **Change:** HiccupViews now has a real summary, role, stack and four short case-study steps. The JoinUs folder was renamed Crow Studio (the student agency that made the JoinUs icebreaker game). The "New PR 1" slot became Krom Studio (the group project Linked, for Krom Studio's brief *Who Owns the Night?*). Each step is one or two sentences. The placeholder SVGs were replaced with real images from the project files: the HiccupViews logo, wireframes and photos; the Crow Studio brand guide and game screens; the Linked user journey, concepts, wireframes and flow. Diagrams and screenshots are shown in full on the case-study page, photos fill the frame. Disciplines: HiccupViews → UI & visual design, Crow Studio → Interaction & motion, Krom Studio → UX research. SmartHome and "New PR 2" are unchanged.
- **Why:** Visitors see real work with short, readable stories instead of placeholders. Group projects name Eugene's own part.
- **Files:** `data/projects.ts`, `app/projects/[slug]/page.tsx`, `public/images/projects/`
- **Before:** docs/screenshots/after-projects-hiccupviews-desktop.png
- **After:** docs/screenshots/after-new-work-projects-krom-studio-desktop.png
- **Status:** Done

## 2.3 · Navigation letters react to the cursor
- **Area:** Navigation
- **Feedback:** Eugene asked for a variable-font cursor-proximity effect in the navigation bar that still matches the site.
- **Change:** Each nav link is split into letters. As the cursor moves over the nav, letters within 60px of it get heavier (from weight 500 up to 900), fading out with distance. The links keep Barlow Condensed italic capitals, the red hover colour and the red underline on the current page. Barlow Condensed is not a variable font, so the extra weights 500–900 are loaded and each letter steps between them. Screen readers hear the whole word, not separate letters, and the effect is off for visitors who prefer reduced motion.
- **Why:** The nav gets a small, playful touch that fits the bold type of the site, without changing its layout.
- **Files:** `components/motion/variable-font-cursor-proximity.tsx` (new), `components/nav.tsx`, `app/layout.tsx`
- **Before:** docs/screenshots/after-home-desktop.png
- **After:** docs/screenshots/after-white-nav-hover-desktop.png
- **Status:** Done

## 6.2 · White background
- **Area:** Visual design
- **Feedback:** Eugene asked for a white page background for a cleaner look.
- **Change:** The page background changed from papaya whip (`#FDF0D5`) to white. The other palette colours, the cream project cards and the folders are unchanged. Text contrast only improves on white, so the project ink colours still pass 4.5:1.
- **Why:** A white background makes the photo, the folders and the red accents stand out more cleanly.
- **Files:** `app/globals.css`
- **Before:** docs/screenshots/after-home-desktop.png
- **After:** docs/screenshots/after-white-nav-home-desktop.png
- **Status:** Done

## 6.3 · Blue hard-hat favicon
- **Area:** Visual design
- **Feedback:** Eugene asked for a favicon of the blue helmet he wears in the home page photo.
- **Change:** Replaced the default Next.js favicon with a blue hard hat drawn in the helmet's colours from the photo (`#1A6FD8` dome, lighter centre ridge, `#0B4FA3` brim). `app/icon.svg` serves modern browsers at any size and `app/favicon.ico` (16, 32 and 48 px, rendered from the same SVG) covers older ones.
- **Why:** The browser tab now carries the same personal mark as the hero photo instead of the framework's logo.
- **Files:** `app/icon.svg`, `app/favicon.ico`
- **Before:** –
- **After:** –
- **Status:** Done

## 1.17 · New home page description
- **Area:** Home page
- **Feedback:** Eugene supplied a new personal description for the home page.
- **Change:** The intro under the roles now reads: "I enjoy exploring what happens when creativity meets technology. Whether I'm designing an interface, building a website or experimenting with interactive experiences, I'm interested in creating things that people can connect with, rather than things that simply look good or function well." It replaces the one-line description in the same spot and style; the layout is unchanged and the page still fits one screen on desktop.
- **Why:** The new text says what drives the work rather than listing tools, which fits the portfolio's creative concept better.
- **Files:** `components/hero.tsx`
- **Before:** docs/screenshots/after-white-nav-home-desktop.png
- **After:** –
- **Status:** Done

## 3.3 · About page rewritten around the personal story
- **Area:** About page
- **Feedback:** Eugene supplied a full personal content revision. The site should present them as a multidisciplinary creative developer and designer ("A creative mind with a technical foundation"), not only a frontend developer.
- **Change:** The About page now opens with "More than what I create." and a six-paragraph personal introduction, followed by What drives me, What I do (UX/UI Design, Front-end Development, Creative Technology, Visual Storytelling), "From curiosity to creation." (01 Understand, 02 Explore, 03 Create, 04 Reflect & Improve), "There's more to me than what I build.", Skills and capabilities in six groups (Design, Development, Creative Technology, Creative Media, Research & Strategy, Professional Capabilities), and "Always a work in progress." with a Let's Talk link to Contact. Four short statements are placed between sections as pull quotes rather than all ten, so the page does not feel crowded. The two-column layout, the sticky portrait and the existing tile and heading styles are kept.
- **Why:** The page now tells who Eugene is, how they think and what they can do, in a personal voice, and separates personal identity from technical skills.
- **Files:** `app/about/page.tsx`
- **Before:** –
- **After:** docs/screenshots/personal-about-desktop.png, docs/screenshots/personal-about-mobile.png
- **Status:** Done

## 3.4 · Profile card text
- **Area:** About page
- **Feedback:** Part of the personal content revision. The flipping photo card should stay, with new text on both sides.
- **Change:** The front shows "Eugene Chivurayise" and "Creative Developer & Designer" on a dark label, and the prompt "Get to know the person behind the work." replaces "Flip me". The back's heading is now "Curious by nature. Creative by choice." with three new lines about Zimbabwe, the Netherlands and Eugene's interests. The heading became a prop. The flip, tilt and reduced-motion behaviour are unchanged.
- **Why:** The card introduces the person behind the work in the same voice as the rest of the page.
- **Files:** `components/flip-portrait.tsx`, `app/about/page.tsx`
- **Before:** –
- **After:** docs/screenshots/personal-about-flipped-desktop.png
- **Status:** Done

## 4.3 · Introduction on the All Projects page
- **Area:** Projects overview
- **Feedback:** Part of the personal content revision: the "Introduction to my work" text.
- **Change:** Under the "All Projects" heading, added "A collection of ideas brought to life." and a short paragraph about what the work reflects. The filters, tiles and every project's content are unchanged.
- **Why:** It gives the collection a personal frame without touching how the projects themselves are presented.
- **Files:** `app/projects/page.tsx`
- **Before:** –
- **After:** docs/screenshots/personal-projects-desktop.png
- **Status:** Done

## 7.1 · Contact page copy and Let's Talk button
- **Area:** Contact page
- **Feedback:** Part of the personal content revision.
- **Change:** The heading is now "Good things start with a conversation." with four intro paragraphs about internships, collaborations and conversations. A line, "Tell me a little about yourself and what you have in mind.", sits next to a Let's Talk button that opens a new email. There is no form, because the site has no backend. The heading size dropped from 8xl to 7xl to fit the longer text. The Email, GitHub and LinkedIn list is unchanged.
- **Why:** The page invites contact in a personal way and gives one clear action.
- **Files:** `app/contact/page.tsx`
- **Before:** –
- **After:** docs/screenshots/personal-contact-desktop.png, docs/screenshots/personal-contact-mobile.png
- **Status:** Done

## 7.2 · Footer, metadata and README
- **Area:** Site-wide
- **Feedback:** Part of the personal content revision: the footer text and the website metadata.
- **Change:** The footer on the inner pages now shows Eugene's name, "A creative mind with a technical foundation." and three short lines (exploring design and technology, based in the Netherlands, open to internships and collaborations). The links and copyright stay. The site title is now "Eugene Chivurayise — Creative Developer & Designer", with a new meta description and Open Graph / Twitter title and description for sharing. The README line was updated to match. The home page, including its slim footer, is unchanged at Eugene's request.
- **Why:** Search results, shared links and every inner page now carry the same positioning.
- **Files:** `components/footer.tsx`, `app/layout.tsx`, `README.md`
- **Before:** –
- **After:** –
- **Status:** Done
