// ─────────────────────────────────────────────────────────────
//  All case-study content lives here. Every page reads from this file.
//
//  Case study order (recruiters skim, so the result comes first):
//  Hero + final preview → TL;DR → Problem → How I solved it
//  (research, before/after, steps) → Result (gallery, prototype) → Takeaways
//
//  ✏️  = drafted from your decks and resume. Re-read these in your own voice.
// ─────────────────────────────────────────────────────────────

const img = (f) => `img/${f}`
const figmaEmbed = (url) => `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`

const all = [
  {
    slug: 'privy',
    tags: ["Web", "Design system", "Shipped"],
    title: 'Privy',
    client: 'Privy · a Stripe company',
    kind: 'Client · Shipped',
    year: '2026',
    featured: true,
    status: 'Live',
    accent: '#7B61FF',
    tint: '#EDE8FF',
    blurb: 'A blog redesign and editorial design system for Privy, a Stripe company that builds wallet infrastructure for crypto and fintech apps.',
    tldr: [
      'Privy’s blog didn’t match the rest of privy.io, didn’t reflect the brand, and lacked a clear design structure.',
      'We designed a new blog page tailored to Privy’s different audiences, with a strong brand identity and a design system behind it.',
      'The redesign shipped. Privy publishes every new announcement with it.',
    ],
    role: 'Design Consultant',
    did: ['Redesigned the blog page', 'Built the editorial design system', 'Designing custom cover art'],
    team: 'Blockchain @ Berkeley × Privy',
    timeline: 'Sep 2026 — present',
    audience: 'Developers and enterprise buyers evaluating Privy',
    constraints: 'Fit Privy’s existing brand; support weekly publishing',
    tools: ['Figma', 'Design systems', 'Visual design'],
    stats: [['3', 'post types templated'], ['1', 'system for every post'], ['Live', 'on privy.io']],
    cover: img('privy-hero.jpg'),
    device: { kind: 'laptop', screen: img('privy-hero.jpg'), tour: [
      { src: img('privy-tour.jpg'), ar: 2.0142, scroll: [0.3, 0.56], tap: [[0.492, 0.507]] },
      { src: img('privy-tour-post.jpg'), ar: 1.6667, scroll: [0.35, 0.7] },
    ] },
    links: [
      { label: 'See it live on privy.io', href: 'https://www.privy.io/blog' },
    ],
    overview:
      'Privy builds wallet and authentication infrastructure for crypto and fintech products. Its blog is where Privy announces launches, partnerships and engineering work. The old blog page felt separate from the rest of privy.io: it didn’t carry Privy’s brand identity, and it lacked clear structure and design principles.',
    problem: 'How might we create a blog page that serves Privy’s many audiences, carries a strong brand identity, and feels cohesive with the rest of the site?',
    discovery: [ // ✏️ confirm these match what your team found
      {
        method: 'Site and brand audit',
        found: 'The blog’s layout and visuals didn’t match the rest of privy.io or Privy’s brand, so it felt like a separate site.',
        next: 'We built the new page on Privy’s brand identity so it feels like part of the product.',
      },
      {
        method: 'Audience and content review',
        found: 'Privy writes for several audiences, and posts fall into product news, partnerships and thought leadership.',
        next: 'We created a template for each content type and category filters so each reader finds their posts.',
      },
      {
        method: 'Layout review',
        found: 'The old page led with one featured post, then a grid where every post looked the same.',
        next: 'We set a clear hierarchy: a featured story, a ranked rail of recent posts, and a filterable grid.',
      },
    ],
    iteration: {
      before: img('privy-before.jpg'), beforeLabel: 'Before · May 2026', beforeLink: { label: 'Archived old blog', href: 'https://web.archive.org/web/20260520191624/https://privy.io/blog' },
      after: img('privy-hero.jpg'), afterLabel: 'After · live today', afterLink: { label: 'Live blog on privy.io', href: 'https://www.privy.io/blog' },
      slider: true,
      note: 'Drag to compare the blog before and after the redesign.',
    },
    process: [
      {
        title: 'Lead with what’s new',
        text: 'A featured story opens the page, with a ranked rail of recent posts beside it. Readers see the latest launch first, and the next three posts are one glance away.',
        img: img('privy-d-featured.jpg'),
        caption: 'Featured story and ranked rail of recent posts',
      },
      {
        title: 'Filters for each audience',
        text: 'Developers, finance teams and partners come for different posts. Category filters (Product and Engineering, Case studies, Market, Announcements) let each reader jump to their own content.',
        img: img('privy-d-filters.jpg'),
        caption: 'Category filters above a three-column grid',
      },
      {
        title: 'One card, every post',
        text: 'Every post uses the same card: cover art, title, one-line summary, category and date. We documented this and the post templates, so Privy’s team publishes new posts without a designer.',
        img: img('privy-d-card.jpg'),
        caption: 'The reusable post card',
      },
      {
        title: 'Cover art that carries the brand',
        text: 'Covers share Privy’s purple gradients and product UI, so the blog reads as one publication. I’m now designing custom cover art for each blog category.',
        img: img('privy-d-covers.jpg'),
        caption: 'Branded covers for security, case study and partner posts',
        link: { label: 'See it live', href: 'https://www.privy.io/blog' },
      },
    ],
    final: {
      text: 'The redesigned blog is live on privy.io. A featured hero, category filters and consistent cover art make it read like a product publication, not a list of links.',
      embed: { src: 'https://www.privy.io/blog', url: 'privy.io/blog', caption: 'The live blog. Scroll inside the frame to explore it.' },
      gallery: [],
    },
    impact: [
      'Shipped: live on privy.io and used for every new post.',
      'Delivered an editorial design system with templates for three post types.',
      'Created a consistent visual language across blog categories.',
    ],
    takeaways: ['A blog should feel like part of the product, not a separate site.', 'Design the system, not just the page.'], // ✏️
    learnings: 'Working with a company that ships every week showed me that the system matters more than any single page. I spent as much time on spacing rules and naming as on visuals.', // ✏️
    style: null,
  },

  {
    slug: 'atlas-agent',
    tags: ["Mobile", "AI", "Research"],
    title: 'Atlas Agent',
    client: 'Atlas Agent · UX @ Berkeley',
    kind: 'Client',
    year: '2025',
    featured: true,
    accent: '#5B57C9',
    tint: '#EFE4F1',
    blurb: 'A mobile app that lets real estate agents create market reports, manage deals and talk to an AI assistant, hands-free.',
    tldr: [
      'Agents work from cars and showings, but Atlas Agent’s AI tools only worked well on desktop.',
      'We designed a voice-first mobile app built around one AI conversation that creates reports and pulls up deals.',
      'We delivered a hi-fi prototype covering four end-to-end workflows.',
    ],
    role: 'UX Consultant',
    did: ['User research with agents', 'Mobile workflows', 'Wireframes and hi-fi prototype'],
    team: '4 designers',
    timeline: 'Aug — Dec 2025 · 3 months',
    audience: 'Real estate agents working on the go',
    constraints: 'Translate an existing desktop product to mobile',
    tools: ['Figma', 'User research', 'Prototyping'],
    stats: [['4', 'end-to-end workflows'], ['3', 'months'], ['4', 'designers']],
    cover: img('atlas-phone.png'),
    device: { kind: 'phones', screens: [img('atlas-s-chat.jpg'), img('atlas-s-welcome.jpg'), img('atlas-s-deals.jpg')], tour: [
      { src: img('atlas-s-welcome.jpg'), tap: [[0.31, 0.55]] },
      { src: img('atlas-s-chat.jpg'), tap: [[0.5, 0.6], [0.13, 0.96]] },
      { src: img('atlas-s-deals.jpg') },
    ] },
    coverPos: '50% 38%',
    links: [
      { label: 'Try the prototype', href: 'https://www.figma.com/proto/Cw3N5ppltxv2Bs22oL6oUz/Untitled?node-id=0-3261&scaling=scale-down&content-scaling=fixed&page-id=0%3A1' },
      { label: 'Final designs in Figma', href: 'https://www.figma.com/design/KlszadZhghtqSDxPmHLSqk/Atlas-Agent-Final-Designs?node-id=0-1' },
      { label: 'Midpoint deck', href: 'https://www.figma.com/slides/EgcCQiDyW77a7thBnYeM8U' },
    ],
    prototype: { label: 'Atlas Agent prototype', src: figmaEmbed('https://www.figma.com/proto/Cw3N5ppltxv2Bs22oL6oUz/Untitled?node-id=0-3261&scaling=scale-down&content-scaling=fixed&page-id=0%3A1'), phone: true },
    overview:
      'Atlas Agent is an AI productivity platform for real estate agents. It generates CMA (comparative market analysis) reports, answers questions in a chatbot, and tracks transactions. Agents spend their days between showings, but these tools lived on desktop. Atlas asked our team of four to bring them to mobile.',
    problem: 'How might we let agents run document-heavy workflows from their phone, often with busy hands, without losing the power of desktop?',
    discovery: [
      {
        method: 'Interviews with agents',
        why: 'We needed to know where agents actually use these tools.',
        found: 'Agents need these tools between showings and in the car, where typing long prompts is hard.',
        next: 'We made voice the main input and kept common tasks one tap from the home bar.',
      },
      {
        method: 'Mapping the desktop product',
        why: 'We had to see what a phone could hold before we drew a screen.',
        found: 'Four feature areas each had their own entry point, which wouldn’t fit a small screen.',
        next: 'We organized everything around one AI conversation that can create reports and pull up deals.',
      },
    ],
    rounds: [
      {
        screen: 'Voice assistant',
        stages: [
          { label: 'Lo-fi', img: img('atlas-r-lofi-main.png'), notes: ['A paper sketch: one greeting and one big mic'] },
          { label: 'Mid-fi', img: img('atlas-r-midfi-main.png'), notes: ['Flat colors lacked depth', 'The send bar was hard to see', 'The send bar looked like a button'] },
          { label: 'Hi-fi', img: img('atlas-r-hifi-main.png'), notes: ['Added depth to color and background', 'The reply appears after you tap the mic', 'A clear Stop button'] },
        ],
      },
      {
        screen: 'Transactions',
        stages: [
          { label: 'Lo-fi', img: img('atlas-r-lofi-deals.png'), notes: ['Modeled on Instagram so it’s easy to scan', 'A chat-style card for each property', 'Status and a preview of recent activity'] },
          { label: 'Mid-fi', img: img('atlas-r-midfi-deals.png'), notes: ['Brand colors', 'Large property photos so agents spot each one', 'Big, high-contrast text'] },
          { label: 'Hi-fi', img: img('atlas-r-hifi-deals.png'), notes: ['“Search for file” replaced a bare search icon', 'Added a profile picture', 'Color flags a property that needs attention'] },
        ],
      },
    ],
    testing: {
      title: 'Client feedback at midpoint',
      img: img('atlas-r-feedback.jpg'),
      link: { label: 'Open the deck', href: 'https://www.figma.com/slides/EgcCQiDyW77a7thBnYeM8U' },
      heard: ['Define scope and priorities', 'Standardize branding, type and button sizes', 'Chats are hard to read and type on the go', 'Calls to action need a clearer hierarchy'],
      changed: ['A user flow built around three main features', 'A branding kit for consistency', 'Larger text and buttons', 'Fewer decisions on each screen'],
    },
    process: [
      {
        title: 'Voice at the center',
        text: 'A microphone sits in the middle of the bottom bar. Agents tap to talk, Atlas transcribes, and the agent confirms before anything runs — for example, “Add ROI of kitchen and bath renovations” → Send or Cancel.',
      },
      {
        title: 'Documents inside the conversation',
        text: 'CMA reports, contracts and insurance PDFs attach to the chat and to each transaction. Agents never dig through a separate file manager.',
      },
    ],
    final: {
      text: 'The final design covers sign-in, the voice assistant, CMA reports, transactions with per-property documents, and team chat. A dark navy-violet theme keeps screens easy to read at a glance.',
      gallery: [{ src: img('atlas-hifi.png'), caption: 'Onboarding, voice assistant, transactions and documents', link: { label: 'Final designs in Figma', href: 'https://www.figma.com/design/KlszadZhghtqSDxPmHLSqk/Atlas-Agent-Final-Designs?node-id=0-1' } }],
    },
    impact: [
      'Delivered wireframes and a hi-fi Figma prototype to the Atlas Agent team.',
      'Designed four workflows: CMA reports, AI chat, team collaboration and transactions.',
      'Refined the designs after midpoint and final client reviews.',
    ],
    takeaways: ['Designing for AI means designing for trust: confirm before acting.', 'When your user is driving, voice beats typing.'], // ✏️
    learnings: 'The confirm step came from one question: what happens when the assistant mishears you? I also learned to present design rationale to a client and turn their feedback into the next round.', // ✏️
    style: { fonts: 'Inter', scale: [['Heading', 32], ['Subheading', 24], ['Body', 16], ['Caption', 12]], colors: ['#FFFFFF', '#39376C', '#000000'] },
  },

  {
    slug: 'lbnl-esnet',
    tags: ["Web", "Research", "Shipped"],
    title: 'ESnet K–12',
    client: 'Lawrence Berkeley National Lab',
    kind: 'Internship · Shipped',
    year: '2024',
    featured: true,
    status: 'Live',
    accent: '#E2501F',
    tint: '#DDEEFF',
    blurb: 'A website that introduces K–12 students and teachers to STEM careers at Berkeley Lab. I designed it, helped code it, and it’s still live.',
    tldr: [
      'Students from underrepresented communities rarely see themselves in national-lab STEM careers.',
      'We built the site around real people: career spotlights for students and classroom resources for teachers.',
      'We designed it, coded it in HTML and CSS, and launched it. It’s still live at education.es.net.',
    ],
    role: 'Design lead · Research Intern',
    did: ['Led design', 'Interviewed teachers and students', 'Coded pages in HTML/CSS'],
    team: '3 people',
    timeline: 'Jun — Jul 2024 · 6 weeks',
    audience: 'K–12 students and teachers',
    constraints: '6 weeks; hand-coded HTML/CSS',
    tools: ['Figma', 'HTML', 'CSS', 'User interviews'],
    stats: [['6', 'weeks, research to launch'], ['3', 'person team'], ['Live', 'since 2024']],
    cover: img('esnet-live.jpg'),
    device: { kind: 'laptop', screen: img('esnet-live.jpg'), tour: [
      { src: img('esnet-tour-home.jpg'), ar: 1.3558, scroll: [0.5, 1], tap: [[0.792, 0.925]] },
      { src: img('esnet-tour-guidance.jpg'), ar: 1.6783, scroll: [0.45, 0], tap: [[0.495, 0.173]] },
      { src: img('esnet-tour-career.jpg'), ar: 1.2933, scroll: [0.5, 1] },
    ] },
    links: [
      { label: 'Visit education.es.net', href: 'https://education.es.net/' },
      { label: 'Final presentation', href: 'https://docs.google.com/presentation/d/1fyyv0zd-mLafF8y3Um4m9ZQ23HFxwj0qV3ieRDNk7Eg/edit?usp=sharing' },
    ],
    overview:
      'ESnet, the Energy Sciences Network at Lawrence Berkeley National Laboratory, wanted a hub to spark interest in STEM among K–12 students from underrepresented communities. On a team of three, I led the design and helped build the site.',
    problem: 'How might we make a national lab feel welcoming to K–12 students and useful to their teachers?',
    discovery: [
      {
        method: 'Interviews with teachers and students',
        found: 'Students responded to real people and stories. Teachers wanted resources they could scan quickly.',
        next: 'We built two main paths: Career Spotlights and Educational Resources.',
      },
      {
        method: 'Field research at the lab',
        found: 'The lab’s people and spaces were our strongest content.',
        next: 'We used real photography and featured staff, starting with the hero.',
      },
    ],
    iteration: {
      before: img('esnet-hifi.png'), beforeLabel: 'Figma wireframes', beforeLink: { label: 'Final presentation', href: 'https://docs.google.com/presentation/d/1fyyv0zd-mLafF8y3Um4m9ZQ23HFxwj0qV3ieRDNk7Eg/edit?usp=sharing' },
      after: img('esnet-live.jpg'), afterLabel: 'Shipped site', afterLink: { label: 'education.es.net', href: 'https://education.es.net/' },
      note: 'I designed the pages in Figma, then coded them in HTML and CSS.',
    },
    process: [
      {
        title: 'Information architecture',
        text: 'I mapped four sections — Home, Career Spotlights, Educational Resources and Community — then added an FAQ, events and a feedback form.',
      },
      {
        title: 'Building it in HTML and CSS',
        text: 'I turned the Figma designs into responsive pages. I checked contrast, kept type readable, and tested layouts on phones and school Chromebooks.',
        img: img('esnet-site.jpg'),
        caption: 'Responsive build of the home page',
        link: { label: 'Visit the live site', href: 'https://education.es.net/' },
      },
    ],
    final: {
      text: 'Bold orange and teal, Montserrat headlines and a photo-led hero make the lab feel human. The site launched in 2024 and still serves as ESnet’s outreach platform.',
      gallery: [
        { src: img('esnet-live.jpg'), caption: 'Live home page', link: { label: 'education.es.net', href: 'https://education.es.net/' } },
        { src: img('esnet-site.jpg'), caption: 'Mission section and navigation' },
      ],
    },
    impact: [
      'Shipped: live at education.es.net and still ESnet’s outreach platform.',
      'Led design and co-developed the front end in HTML and CSS.',
      'Based each major decision on interviews with teachers and students.',
    ],
    takeaways: ['Knowing I’d write the CSS made me design in systems.', 'Real people interest students more than abstract science.'], // ✏️
    learnings: 'This was my first project where I designed something and then built it. Writing the CSS myself pushed me toward reusable patterns, a habit I still use.', // ✏️
    style: { fonts: 'Montserrat & Open Sans', scale: [['Heading', 72], ['Subheading', 24], ['Body', 18], ['Caption', 14]], colors: ['#FF3600', '#43C3D0', '#000000'] },
  },

  {
    slug: 'mise',
    tags: ["Mobile", "AI", "Prototype"],
    title: 'Mise',
    client: 'DES INV 15 · Design Methodology',
    kind: 'Product · Built',
    year: '2026',
    featured: true,
    status: 'Live demo',
    accent: '#2E5A6B',
    tint: '#F4EEE2',
    blurb: 'A cooking app that gathers your saved recipes in one place and walks you through them with a voice AI buddy.',
    tldr: [
      'Students save recipes everywhere but rarely cook them, and many give up after a few meals.',
      'We designed one clean cookbook, a hands-free voice buddy, and rewards for cooking.',
      'We built a working voice prototype and put it on the web.',
    ],
    role: 'Designer', // ✏️ confirm your role
    did: ['Research and storyboards', 'UI design', 'Usability testing'], // ✏️
    team: '4 designers',
    timeline: 'Fall 2026',
    audience: 'Busy college students who want to cook more',
    constraints: 'One semester; prototype had to run in a browser',
    tools: ['Figma', 'HTML/CSS/JS', 'Claude agent', 'Usability testing'],
    stats: [['3', 'core features, cut from many'], ['7', 'step voice-guided recipe'], ['Live', 'web demo']],
    cover: img('mise-home.jpg'),
    device: { kind: 'phones', screens: [img('mise-s-home.jpg'), img('mise-s-recipe.jpg'), img('mise-s-step2.jpg')], tour: [
      { src: img('mise-s-home.jpg'), tap: [[0.5, 0.88]] },
      { src: img('mise-s-recipe.jpg'), tap: [[0.5, 0.895]] },
      { src: img('mise-s-setup.jpg'), tap: [[0.5, 0.93]] },
      { src: img('mise-s-step2.jpg') },
    ] },
    links: [
      { label: 'Try the cooking buddy', href: 'https://mise-team5.vercel.app/mise-cooking-buddy-demo.html?embed=0' },
      { label: 'Project site', href: 'https://mise-team5.vercel.app' },
      { label: 'Final deck', href: 'https://canva.link/b061eef4i3gtwdl' },
      { label: 'Figma', href: 'https://www.figma.com/design/7E285z87FZgmPqWOnACUFy/mise?node-id=2-2' },
    ],
    prototype: { label: 'Mise cooking buddy (live demo)', src: 'https://mise-team5.vercel.app/mise-cooking-buddy-demo.html?embed=1' },
    overview:
      'Busy students waste groceries and order takeout because juggling recipes from different sites feels overwhelming. Mise, from mise en place (“everything in its place”), puts the digital side of cooking in one app.',
    problem: 'How might we help busy students organize saved recipes, cook with less stress, and build a home-cooking habit?',
    discovery: [
      {
        method: 'Persona',
        why: 'We wanted one real student in mind for every decision.',
        found: 'Nini, 19, cooks for herself. Her recipes are spread across websites, Instagram and TikTok. Videos move too fast, and her hands are too messy to touch the screen.',
        next: 'One cookbook for every source, and a buddy you can talk to hands-free.',
        img: img('mise-r-persona.jpg'),
      },
      {
        method: 'Abstract laddering',
        why: 'Asking “why” widened the problem; asking “how” made it concrete.',
        found: 'The real pain wasn’t finding recipes. It was following them across formats while busy and unmotivated.',
        next: 'We focused on following a recipe, not discovering one.',
        img: img('mise-r-laddering.jpg'),
      },
      {
        method: 'Storyboards',
        why: 'We tested the idea in a real day before drawing screens.',
        found: 'Joe, after a long day, photographs his fridge, gets a recipe he can actually make, and cooks while asking the buddy questions.',
        next: 'A fridge camera, tailored recipes and voice guidance.',
        img: img('mise-r-storyboard-joe.jpg'),
      },
      {
        method: 'Competitor map',
        why: 'We needed to know where Mise would be different.',
        found: 'Recime, Tasty and NYT Cooking organize recipes but give little guidance while you cook.',
        next: 'Aim for the top right: organized recipes plus guidance at the stove.',
        img: img('mise-r-competitor-map.png'),
      },
    ],
    rounds: [
      {
        screen: 'From sketch to screen',
        stages: [
          { label: 'Sketch', img: img('mise-r-sketches.jpg'), notes: ['The kitchen as the home screen', 'Inventory camera, past recipes and a cooking assistant'] },
          { label: 'Flows', img: img('mise-r-flows-cooking.jpg'), notes: ['Every cooking flow mapped screen by screen'] },
          { label: 'Final', img: img('mise-s-home.jpg'), notes: ['Tap the cookbooks, stove or market', 'Bigger text after testing'] },
        ],
      },
      {
        screen: 'Initial to final prototype',
        stages: [
          { label: 'Initial', img: img('mise-r-initial.jpg'), notes: ['Literal kitchen props and a red cookbook shelf', 'Recipes and buddy chat as walls of text'] },
          { label: 'Final', img: img('mise-r-final.jpg'), notes: ['A softer illustrated kitchen', 'One step per card, read aloud', 'Points to spend in the market'] },
        ],
      },
    ],
    testing: {
      title: 'User testing with three people',
      intro: 'All three understood what the app could do. What tripped them up set our next round.',
      worked: ['The problem felt real', 'A welcoming, distinct interface', 'Points and customization motivated them', 'Step-by-step guidance'],
      heard: ['Couldn’t get back home or to the cookbook', 'The loading screen ran too long', 'Game features were barely visible', 'The home screen was confusing at first'],
      changed: ['Increased the font size', 'Added more recipes and a baking flow', 'Added the buddy’s question screens', 'Show whether the buddy is listening, typing or speaking'],
      quotes: ['“The loading screen!! It takes a little too long to load.”', '“I couldn’t go back to the cookbook.”'],
    },
    process: [
      {
        title: 'Testing, then cutting',
        text: 'Usability tests and peer critique showed that people want speed and less clutter while cooking. We cut our feature list down to three: recipe import, buddy guidance and rewards.',
      },
      {
        title: 'Fixing information overload',
        text: 'We replaced walls of text with one-step cards, simple voice controls and a task list. We also swapped modals for scrolling panels to keep the kitchen metaphor intact.',
        img: img('mise-buddy.jpg'),
        caption: 'Cooking buddy demo: one step at a time, with voice',
        link: { label: 'Try the demo', href: 'https://mise-team5.vercel.app/mise-cooking-buddy-demo.html?embed=0' },
      },
    ],
    final: {
      text: 'The final prototype is an illustrated kitchen. Tap the cookbooks to browse, the stove to cook, and the market to spend points. The buddy reads steps aloud, answers questions like “how much salt?”, runs real timers, and can double a recipe or suggest a swap.',
      screens: [
        { src: img('mise-s-home.jpg'), caption: 'The kitchen is the menu: cookbooks, stove, bake and market' },
        { src: img('mise-s-recipe.jpg'), caption: 'Open a cookbook recipe and tick off your mise en place' },
        { src: img('mise-s-setup.jpg'), caption: 'Buddy sets servings, units and swaps before you start' },
        { src: img('mise-s-step2.jpg'), caption: 'One step at a time, read aloud' },
      ],
      gallery: [
        { src: img('mise-home.jpg'), caption: 'Project site and kitchen home screen', link: { label: 'Project site', href: 'https://mise-team5.vercel.app' } },
        { src: img('mise-buddy.jpg'), caption: 'Voice cooking buddy' },
      ],
    },
    impact: [
      'Built a working, voice-enabled prototype on the web with Figma, HTML and a Claude agent.',
      'Narrowed scope to the three features testers valued most.',
      'Presented as the final project for DES INV 15.',
    ],
    takeaways: ['The product got better as it got smaller.', 'You can’t test voice in static frames.'], // ✏️
    learnings: 'Cutting features was our hardest call and our best one. Building the buddy in code let us test voice in a way Figma couldn’t.', // ✏️
    style: null,
  },

  {
    slug: 'vera',
    tags: ["Mobile", "Design engineering", "Prototype"],
    title: 'VERA',
    client: 'Personal · Design + Build',
    kind: 'Designed & coded',
    year: '2026',
    featured: true,
    status: 'Live prototype',
    accent: '#166495',
    tint: '#FFF1C8',
    blurb: 'A social app that verifies creators with soulbound tokens, so young adults know whose advice to trust. I designed it and coded a working React prototype.',
    tldr: [
      'Young adults get advice from social media but can’t tell who to trust in a sea of unverified content.',
      'I designed a social app that turns verified experience into soulbound-token badges on creators’ profiles and posts.',
      'I designed and coded a working React prototype, solo, in about a week.',
    ],
    role: 'Solo designer and developer',
    did: ['Flows and UI', 'Visual identity', 'React prototype'],
    team: 'Just me',
    timeline: '~1 week',
    audience: 'Young adults looking for advice on social media, and the creators who give it',
    constraints: 'Solo; one week',
    tools: ['Figma', 'React', 'Claude Code', 'VS Code'],
    stats: [['1', 'week, design to code'], ['2', 'ways to verify'], ['Live', 'on your phone']],
    cover: img('vera-phone.png'),
    device: { kind: 'phones', screens: [img('vera-s-ffeed.jpg'), img('vera-s-fwelcome.jpg'), img('vera-s-profile.jpg')], tour: [
      { src: img('vera-s-fwelcome.jpg'), tap: [[0.5, 0.732]] },
      { src: img('vera-s-ffeed.jpg'), tap: [[0.24, 0.955]] },
      { src: img('vera-s-profile.jpg'), tap: [[0.64, 0.49]] },
      { src: img('vera-s-verify.jpg'), tap: [[0.5, 0.545]] },
      { src: img('vera-s-work.jpg') },
    ] },
    links: [
      { label: 'Test it on your phone', href: 'https://tinyurl.com/VeraProto' },
      { label: 'Figma prototype', href: 'https://www.figma.com/proto/jiABrxY4OzFSJqTB7r9sfj/B-B?node-id=164-48&p=f&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=164%3A48' },
      { label: 'Design process deck', href: 'https://canva.link/uhkb7z8cz432ec3' },
    ],
    prototype: { label: 'VERA Figma prototype', src: figmaEmbed('https://www.figma.com/proto/jiABrxY4OzFSJqTB7r9sfj/B-B?node-id=164-48&p=f&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=164%3A48'), phone: true },
    overview:
      'Young adults turn to social media for advice on careers, school and life. But feeds are full of unverified content, so it’s hard to know who actually has the experience they talk about. VERA uses soulbound tokens — credentials tied to one person that can’t be traded or faked — to verify creators and give them badges. When someone posts “internship tips,” you can see they did the internship.',
    problem: 'How might we help young adults know which creators to trust, by showing who has real, relevant experience?',
    discovery: [
      {
        method: 'Desk research',
        why: 'I needed to know how people judge credibility online, and whether soulbound tokens could help.',
        found: '42% of creators surveyed treat likes and shares as their main credibility signal. Social platforms let anyone publish without an editor.',
        next: 'Build a credibility signal from verified experience, not popularity.',
        img: img('vera-r-problem-research.jpg'),
      },
      {
        method: 'Problem statement',
        why: 'Brainstorming the issues around trust helped me write the problem in a user’s words.',
        found: '“I’m trying to land a summer internship, but TikTok and the internet have so many people saying different things that I don’t know who to trust.”',
        next: 'Focus on one question: why should I trust this person?',
        img: img('vera-r-brainstorm.jpg'),
      },
      {
        method: 'Persona',
        why: 'A persona kept the design grounded in one real kind of user.',
        found: 'Maya, 20, studies data science and turns to TikTok, Reddit and YouTube for advice. Everyone sounds sure of themselves, and checking creators takes her too long.',
        next: 'Show relevant experience right where she reads the advice.',
        img: img('vera-r-persona.jpg'),
      },
      {
        method: 'Journey map',
        why: 'Mapping how Maya looks for advice showed where trust breaks down.',
        found: 'Her confidence drops when she evaluates advice. She checks bios, likes and LinkedIn, and still decides on incomplete signals.',
        next: 'Add context to each piece of advice at the moment she evaluates it.',
        img: img('vera-r-journey.jpg'),
      },
      {
        method: 'Key pain points',
        why: 'I pulled the research into the few problems that mattered most.',
        found: 'Popularity isn’t expertise. Expertise is hard to verify. Without context, people can’t tell how much weight to give advice.',
        next: 'Badges show relevant, verified experience, not follower counts.',
        img: img('vera-r-painpoints.jpg'),
      },
      {
        method: 'How might we',
        why: 'Sorting “how might we” questions into themes showed what the design had to balance.',
        found: 'The ideas clustered around two needs: privacy for creators and simplicity for readers.',
        next: 'Verification had to be easy, and creators had to control where badges show.',
        img: img('vera-r-hmw.jpg'),
      },
    ],
    rounds: [
      {
        screen: 'Wireframes to hi-fi',
        stages: [
          { label: 'Lo-fi', img: img('vera-r-lofi.jpg'), notes: ['Paper sketches of landing, feed, profile and verify', 'Open questions: what counts as verified?'] },
          { label: 'Mid-fi', img: img('vera-r-midfi.jpg'), notes: ['Every screen of the verify flow in grayscale', 'Tested the order of steps before adding color'] },
          { label: 'Hi-fi', img: img('vera-r-hifi.jpg'), notes: ['Trustworthy blue from the mood board', 'Badges on profiles and relevant posts'] },
        ],
      },
    ],
    iteration: {
      before: img('vera-hifi-t.png'), beforeLabel: 'Figma hi-fi', beforeLink: { label: 'Figma prototype', href: 'https://www.figma.com/proto/jiABrxY4OzFSJqTB7r9sfj/B-B?node-id=164-48&p=f&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=164%3A48' },
      after: img('vera-proto.png'), afterLabel: 'Coded React prototype', afterLink: { label: 'Coded prototype', href: 'https://tinyurl.com/VeraProto' },
      note: 'I designed the flow in Figma, then rebuilt it in React so people could test it on their own phones.',
    },
    process: [
      {
        title: 'One flow, end to end',
        text: 'Onboarding → feed → profile badges → “What would you like to verify?” → add experience → choose a verification method → verified, with privacy controls.',
        img: img('vera-hifi-t.png'),
        caption: 'Full verification flow in Figma',
        link: { label: 'Figma prototype', href: 'https://www.figma.com/proto/jiABrxY4OzFSJqTB7r9sfj/B-B?node-id=164-48&p=f&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=164%3A48' },
      },
      {
        title: 'Soulbound tokens, without the crypto',
        text: 'VERA verifies the evidence and issues a soulbound token. It can’t be sold or transferred, so a badge always belongs to the person who earned it. Creators choose where it shows. Users never touch a wallet or see blockchain terms.',
        img: img('vera-r-sbt.jpg'),
        link: { label: 'Design process deck', href: 'https://canva.link/uhkb7z8cz432ec3' },
      },
      {
        title: 'A trustworthy, youthful look',
        text: 'My mood board aimed for trustworthy, youthful, approachable and social. That led to a calm blue palette, rounded cards and clear badge icons.',
        img: img('vera-r-moodboard.jpg'),
      },
      {
        title: 'Building the real thing',
        text: 'I rebuilt the design in React with Claude Code and VS Code. People test it on their own phones instead of clicking static frames.',
      },
    ],
    final: {
      text: 'Verified badges sit on creators’ profiles and on posts where the experience is relevant, so readers see who to trust at a glance. Tap a badge to see the soulbound-token credential behind it. Two toggles — show on profile, show on relevant posts — keep creators in control.',
      gallery: [
        { src: img('vera-hifi-t.png'), caption: 'Feed, profile, and verification screens' },
        { src: img('vera-proto.png'), caption: 'Coded prototype running on a phone', link: { label: 'Try it on your phone', href: 'https://tinyurl.com/VeraProto' } },
      ],
    },
    impact: [
      'Designed and coded a working React prototype in about a week.',
      'Built two verification paths and post-verification privacy controls into the core flow.',
    ],
    takeaways: ['Coding my own design showed me which details matter.', 'Trust is a design problem before it’s a technical one.', 'Verification needs privacy controls from day one.'], // ✏️
    learnings: 'Building the design showed me what matters in code: states, spacing tokens and empty screens. AI coding tools got me from Figma to a testable app in days.', // ✏️
    style: { fonts: 'Poppins', scale: [['Heading', 32], ['Subheading', 26], ['Body', 16], ['Caption', 12]], colors: ['#FFFFFF', '#90BCD8', '#166495'] },
  },

  {
    slug: 'newrium',
    featured: true,
    tags: ["Web", "Design system"],
    title: 'Newrium Foundation',
    client: 'Newrium Foundation · UX @ Berkeley',
    kind: 'Client',
    year: '2025',
    accent: '#D2702F',
    tint: '#FFE9D8',
    blurb: 'A website and design system for a nonprofit that teaches young people about money.',
    tldr: [
      'Financial literacy feels intimidating to young people.',
      'We designed a warm, illustrated site and a design system for the engineers.',
      'We handed off a hi-fi prototype and a reusable design system.',
    ],
    role: 'UX Consultant',
    did: ['Wireframes, lo-fi to hi-fi', 'Design system', 'Interaction and animation'],
    team: '5 designers',
    timeline: 'Aug — Dec 2025 · 3 months',
    audience: 'Young people learning about money',
    constraints: 'Designs had to be easy for a small engineering team to build',
    tools: ['Figma', 'Design systems', 'Prototyping'],
    stats: [['5', 'designers'], ['3', 'months'], ['1', 'design system']],
    cover: img('newrium-screen.jpg'),
    device: { kind: 'laptop', screen: img('newrium-screen.jpg'), tour: [
      { src: img('newrium-screen.jpg'), tap: [[0.479, 0.075]] },
      { src: img('newrium-p-pillars.jpg'), tap: [[0.599, 0.075]] },
      { src: img('newrium-p-bookshelf.jpg'), tap: [[0.533, 0.075]] },
      { src: img('newrium-p-blog.jpg'), tap: [[0.671, 0.075]] },
      { src: img('newrium-p-about.jpg') },
    ] },
    links: [
      { label: 'Prototype', href: 'https://www.figma.com/proto/HpQLbywlp5bxm8U49sAlx8/Untitled?node-id=1-838&scaling=scale-down&content-scaling=fixed&page-id=0%3A1' },
      { label: 'Figma file', href: 'https://www.figma.com/design/HpQLbywlp5bxm8U49sAlx8/Untitled?node-id=80-3311' },
    ],
    prototype: { label: 'Newrium prototype', src: figmaEmbed('https://www.figma.com/proto/HpQLbywlp5bxm8U49sAlx8/Untitled?node-id=1-838&scaling=scale-down&content-scaling=fixed&page-id=0%3A1') },
    overview: 'Newrium Foundation teaches young people about money. We designed a site that feels welcoming, not intimidating, plus a system so engineers could build it consistently.',
    problem: 'How might we make financial literacy approachable for young people, and easy for a small team to build?',
    discovery: [],
    iteration: {
      before: img('newrium-lofi-t.png'), beforeLabel: 'Lo-fi wireframes', beforeLink: { label: 'Figma file', href: 'https://www.figma.com/design/HpQLbywlp5bxm8U49sAlx8/Untitled?node-id=80-3311' },
      after: img('newrium-hifi-board.png'), afterLabel: 'Hi-fi pages', afterLink: { label: 'Prototype', href: 'https://www.figma.com/proto/HpQLbywlp5bxm8U49sAlx8/Untitled?node-id=1-838&scaling=scale-down&content-scaling=fixed&page-id=0%3A1' },
      note: 'Five designers converged from lo-fi sketches to a shared peach, teal and sage visual language.',
    },
    process: [
      { title: 'Design system', text: 'We documented type, color, buttons, navigation and footer components so engineers could build every page from the same parts.', img: img('newrium-system.png'), caption: 'Type, color and component library', link: { label: 'Figma file', href: 'https://www.figma.com/design/HpQLbywlp5bxm8U49sAlx8/Untitled?node-id=80-3311' } },
    ],
    final: { text: 'A bright, illustrated site that uses animation, color and accessible contrast to keep young readers engaged.', gallery: [] },
    impact: ['Handed off a hi-fi prototype and a reusable UI design system.'],
    takeaways: ['A shared system lets five designers move like one.'], // ✏️
    learnings: 'Designing with four others taught me to give and take critique quickly, and showed me how a shared system speeds everyone up.', // ✏️
    style: { fonts: 'Poppins', scale: [['Heading', 64], ['Subheading', 48], ['Body', 18], ['Caption', 14]], colors: ['#FEAC71', '#55A5BC', '#C7E2B6'] },
  },

  {
    slug: 'matchamap',
    tags: ["Web", "Concept"],
    title: 'MatchaMap',
    client: 'Personal project',
    kind: 'Concept',
    year: '2025',
    accent: '#4E8A5E',
    tint: '#DDF7EF',
    blurb: 'A web app for finding matcha cafés through a map, friends’ picks and reviews.',
    tldr: [
      'Finding a good matcha spot means jumping between maps, Instagram and review sites.',
      'I put a map, friends’ picks and tag-based reviews in one place.',
      'I designed hi-fi screens and a clickable prototype in one week.',
    ],
    role: 'Solo designer',
    did: ['Wireframes', 'Visual design', 'Prototype'],
    team: 'Just me',
    timeline: '1 week',
    audience: 'Matcha fans looking for new cafés',
    constraints: 'Solo; one week',
    tools: ['Figma'],
    stats: [['1', 'week'], ['4', 'key screens']],
    cover: img('matcha-hifi.png'),
    thumb: img('matcha-screen.jpg'),
    device: { kind: 'laptop', screen: img('matcha-screen.jpg'), tour: [
      { src: img('matcha-screen.jpg'), tap: [[0.898, 0.738]] },
      { src: img('matcha-tour-filters.jpg'), tap: [[0.768, 0.8]] },
      { src: img('matcha-screen.jpg'), tap: [[0.093, 0.806]] },
      { src: img('matcha-tour-cafe.jpg') },
    ] },
    coverPos: '0% 50%',
    links: [
      { label: 'Prototype', href: 'https://www.figma.com/proto/9A2qOoJ5cnEeK5ZITIpIz9/MatchaMap?node-id=44-881&scaling=scale-down&content-scaling=fixed&page-id=0%3A1' },
    ],
    prototype: { label: 'MatchaMap prototype', src: figmaEmbed('https://www.figma.com/proto/9A2qOoJ5cnEeK5ZITIpIz9/MatchaMap?node-id=44-881&scaling=scale-down&content-scaling=fixed&page-id=0%3A1') },
    overview: 'A personal project for people who plan their week around matcha. MatchaMap combines a map, friends’ picks, bookmarks and café pages with reviews.',
    problem: 'How might we make finding a great matcha spot feel as social and visual as the drink itself?',
    discovery: [],
    iteration: {
      before: img('matcha-lofi.png'), beforeLabel: 'Lo-fi',
      after: img('matcha-hifi.png'), afterLabel: 'Hi-fi', afterLink: { label: 'Prototype', href: 'https://www.figma.com/proto/9A2qOoJ5cnEeK5ZITIpIz9/MatchaMap?node-id=44-881&scaling=scale-down&content-scaling=fixed&page-id=0%3A1' },
      slider: true,
      note: 'Drag to compare the wireframes with the final screens.',
    },
    process: [
      { title: 'Four key screens', text: 'A map-first home with friends, bookmarks and hidden gems; a café page with menu and reviews; a review composer with quick tags; and a filter sheet.' },
    ],
    final: { text: 'A soft matcha-green identity, photo-led café cards and tag-based reviews.', gallery: [{ src: img('matcha-hifi.png'), caption: 'Home, café page, review composer and filters' }] },
    impact: [],
    takeaways: ['Resist adding every feature you love.'], // ✏️
    learnings: 'Designing for something I love made me notice small details, and made it harder to stop adding features.', // ✏️
    style: { fonts: 'Poppins', scale: [['Heading', 36], ['Subheading', 28], ['Body', 18], ['Caption', 14]], colors: ['#FFFFFF', '#ACC59A', '#000000'] },
  },
]

// Shown on the home page as "In progress" — no case study yet.
// Strongest first: shipped client work, then working prototypes, then concept work
const ORDER = ['privy', 'lbnl-esnet', 'atlas-agent', 'mise', 'vera', 'newrium', 'matchamap']
export const projects = ORDER.map((slug) => all.find((p) => p.slug === slug))

export const inProgress = [
  {
    title: 'DevEval',
    role: 'UX Design Consultant (lead)',
    year: '2026',
    blurb: 'Leading a website redesign for an AI technical-interview platform used by recruiters, interviewers and candidates.',
  },
]

// Smaller pieces shown only in the Designs gallery
export const gallery = [
  { src: img('privy-hero.jpg'), title: 'Privy blog — featured story', cat: 'Web', project: 'privy' },
  { src: img('atlas-hifi.png'), title: 'Atlas Agent — hi-fi screens', cat: 'Mobile', project: 'atlas-agent' },
  { src: img('mise-home.jpg'), title: 'Mise — project site', cat: 'Web', project: 'mise' },
  { src: img('esnet-live.jpg'), title: 'ESnet K–12 — live site', cat: 'Web', project: 'lbnl-esnet' },
  { src: img('vera-hifi-t.png'), title: 'VERA — verification flow', cat: 'Mobile', project: 'vera' },
  { src: img('mise-buddy.jpg'), title: 'Mise — cooking buddy', cat: 'Mobile', project: 'mise' },
  { src: img('newrium-system.png'), title: 'Newrium — design system', cat: 'Systems', project: 'newrium' },
  { src: img('vera-proto.png'), title: 'VERA — coded prototype', cat: 'Mobile', project: 'vera' },
  { src: img('privy-mobile.jpg'), title: 'Privy blog — mobile', cat: 'Web', project: 'privy' },
  { src: img('newrium-hifi.jpg'), title: 'Newrium — hi-fi pages', cat: 'Web', project: 'newrium' },
  { src: img('matcha-hifi.png'), title: 'MatchaMap — hi-fi', cat: 'Web', project: 'matchamap' },
  { src: img('esnet-hifi.png'), title: 'ESnet — Figma wireframes', cat: 'Web', project: 'lbnl-esnet' },
  { src: img('atlas-midpoint.png'), title: 'Atlas Agent — midpoint deck', cat: 'Mobile', project: 'atlas-agent' },
  { src: img('cmu-hifi.png'), title: 'Postura — 2-hour venture competition prototype', cat: 'Mobile', href: 'https://www.figma.com/proto/3snXeDpfV544GIwfNC68bg/Postura?node-id=1-2&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2' },
  { src: img('km-hifi.png'), title: 'KMJewels — my first Figma design', cat: 'Mobile', href: 'https://www.figma.com/proto/pGaAfSC373e8qZ0J0htLHX/km-jewels?type=design&node-id=141-327&scaling=scale-down&page-id=0%3A1&starting-point-node-id=141%3A327' },
  { src: img('g1.jpg'), title: 'Aveti Learning — quarterly newsletter', cat: 'Graphic', href: 'https://www.canva.com/design/DAGCtli-0lQ/0dzeDWksJ4PKHDbFPJ8tMg/view' },
  { src: img('g2.jpg'), title: 'Aveti Learning — annual newsletter', cat: 'Graphic', href: 'https://drive.google.com/file/d/1CP7cVJFoFFUt4MAbyljSEWwfjvmaFdZn/view?usp=sharing' },
  { src: img('g3.jpg'), title: 'Aveti Learning — quarterly newsletter', cat: 'Graphic', href: 'https://drive.google.com/file/d/15JT8KKL_c8sxREogSYPM7v3_LdXp385E/view?usp=sharing' },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
