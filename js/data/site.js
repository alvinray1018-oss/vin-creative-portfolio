/*
  SITE CONFIG: contact details, socials, form, services, packages, tools and FAQ.
  Edit the values here; the page updates itself. No HTML edits needed.
*/
window.SITE = {
  name: 'Alvin Ray Davis',
  brand: 'ViN Creative',
  role: 'Creative Advertising Specialist',
  location: 'Based in the Philippines, available for remote work',
  email: 'alvinrayp.davis@gmail.com',

  // Availability badge in the hero. Set available:false to hide it.
  availability: { available: true, text: 'Open to freelance and long-term remote work' },

  /*
    Contact form delivery. While provider is '' the form uses the mailto: fallback
    (it opens the visitor's email app and says clearly that nothing is sent yet).

    Option A, Web3Forms (recommended, free plan: 250 submissions a month):
      1. Go to https://web3forms.com, enter alvinrayp.davis@gmail.com and create an access key.
      2. Set provider: 'web3forms' and paste the key into web3formsKey.
      The key is public by design; it only lets people send messages to your inbox.
    Option B, Formspree (free plan: 50 submissions a month):
      1. Create a form at https://formspree.io and copy its ID (the part after /f/).
      2. Set provider: 'formspree' and paste the ID into formspreeId.
    The page only shows "Message sent" after the service confirms the submission.
  */
  form: { provider: 'web3forms', web3formsKey: 'dda1c596-2e50-4a89-bb2d-d58fbe4ebfe1', formspreeId: '' },

  // Socials: leave a url empty ("") to hide it.
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alvinraydavis' },
    { label: 'Behance', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'TikTok', url: '' },
    { label: 'OnlineJobs.ph', url: '' },
    { label: 'VA portfolio', url: 'https://alvinray1018-oss.github.io/alvin-portfolio/' },
  ],

  // Downloadable portfolio PDF. The button in the contact section only appears when src is set
  // AND the file loads. Set to null to hide it. Never link a Canva edit URL here.
  portfolioPdf: {
    src: 'assets/portfolio/vin-creative-portfolio.pdf',
    filename: 'ViN-Creative-Portfolio-Alvin-Ray-Davis.pdf',
    note: '12 pages, about 1.2 MB. Concept campaigns for fictional brands.',
  },

  // Showreel. Set src to a real video file (e.g. "assets/video/showreel.mp4") to show a player
  // above the storyboards. While it is null, only the storyboards show, clearly labelled.
  showreel: { src: null, poster: null },

  services: [
    {
      id: 'static', title: 'Static Ad Creatives',
      summary: 'Scroll-stopping image ads for Meta, TikTok and Pinterest, built around one clear hook per ad.',
      deliverables: ['Hook-led headlines and primary text', 'Feed, square and story sizes (4:5, 1:1, 9:16)', 'Several angle variations for testing', 'Editable source files'],
      example: 'assets/creatives/web/volterra-b.webp', exampleAlt: 'VOLTERRA static concept ad',
    },
    {
      id: 'video', title: 'Short-Form Video Ads',
      summary: '15–30 second Reels and TikTok ad concepts: hook, script, shot list and edit plan.',
      deliverables: ['Hook options for the first 2 seconds', 'Script with on-screen captions', 'Storyboard and shot list', 'Edit in Canva when footage is supplied'],
      example: 'assets/creatives/web/forme-d.webp', exampleAlt: 'FORME story-format concept ad',
    },
    {
      id: 'ai', title: 'AI Product Advertising',
      summary: 'Product visuals and scenes made with AI tools, then checked and refined so the product stays accurate.',
      deliverables: ['Prompt sets and visual direction', 'AI-assisted product scenes', 'Manual clean-up and brand checks', 'Clear notes on which parts used AI'],
      example: 'assets/creatives/web/aurelle-b.webp', exampleAlt: 'AURELLE concept ad with a product photo generated in Canva AI',
    },
    {
      id: 'ugc', title: 'UGC-Style Advertising',
      summary: 'Creator-style ad concepts that feel native to the feed: scripts, hooks and briefs for creators.',
      deliverables: ['Creator brief and talking points', 'Hook and script variations', 'Shot list for phone filming', 'Caption and end-card design'],
      example: 'assets/creatives/web/brew-d.webp', exampleAlt: 'BREW & CO. creator-style story concept',
    },
    {
      id: 'strategy', title: 'Creative Strategy',
      summary: 'Audience angles, messaging pillars and a testing plan before anything gets designed.',
      deliverables: ['Audience and pain-point map', 'Angles by awareness stage', 'Hook bank', 'A/B testing roadmap'],
      example: 'assets/creatives/web/flowstate-b.webp', exampleAlt: 'FLOWSTATE strategy-led concept ad',
    },
    {
      id: 'social', title: 'Social Media Creatives',
      summary: 'On-brand posts, carousels and story frames that keep a feed consistent between campaigns.',
      deliverables: ['Post and carousel designs', 'Story templates', 'Captions', 'Canva templates your team can reuse'],
      example: 'assets/creatives/web/aurelle-c.webp', exampleAlt: 'AURELLE square social concept post',
    },
  ],

  /*
    Packages. price: null shows "Request a quote".
    To publish a price later, set price to a string such as "From US$ ___".
  */
  packages: [
    { name: 'Starter', price: null, for: 'Testing a new product or a first round of ads.',
      includes: ['3 static ad creatives', '1 creative direction', '1 round of revisions'] },
    { name: 'Growth', price: null, for: 'Brands ready to test angles across feed and short-form.', featured: true,
      includes: ['5 static ad creatives', '2 short-form video concepts', 'Multiple angles to test', '2 rounds of revisions'] },
    { name: 'Creative Partnership', price: null, for: 'Ongoing monthly creative for brands and agencies.',
      includes: ['Custom monthly production', 'Creative strategy', 'Variations for testing', 'Testing concepts each cycle', 'Ongoing support'] },
  ],

  // Tools shown in the About section. List only tools you use in real work.
  tools: ['Canva', 'ChatGPT', 'Claude', 'Gemini', 'Google Workspace', 'Microsoft Office'],

  faq: [
    { q: 'What types of brands do you work with?', a: 'DTC and Shopify brands, agencies that need extra creative hands, and small businesses in beauty, fitness, food and drink, tech and fashion. If you sell online and run social ads, we can talk.' },
    { q: 'What do you need from me to get started?', a: 'Your product or offer, who it is for, any brand guidelines, the platforms you advertise on, and examples of ads you like or dislike. A short discovery call covers the rest.' },
    { q: 'Can you work with my existing assets?', a: 'Yes. Product photos, logos, past ads and creator footage can all be reused. Working with your existing assets keeps the ads on-brand and saves production time.' },
    { q: 'How do you use AI in production?', a: 'AI helps with research, copy options, concept exploration and some product scenes. Every output is reviewed and edited by hand, and I tell you which parts used AI. I check that product details, claims and text are accurate before anything is delivered.' },
    { q: 'Do I get the source files?', a: 'Yes. You receive the final exports plus editable files (for example Canva links or layered files), so your team can update them later.' },
    { q: 'How many revisions are included?', a: 'Each package lists a set number of revision rounds. Extra rounds can be added. Revisions are not unlimited, because a clear brief and a fixed number of rounds keep the project focused.' },
    { q: 'Can you make several variations of one ad?', a: 'Yes, and it is recommended. Variations of the hook, visual or format let you test what works with your audience instead of guessing.' },
    { q: 'Do you offer long-term partnerships?', a: 'Yes. The Creative Partnership is a monthly arrangement for ongoing ads, testing concepts and support. Timelines and scope are agreed together on a discovery call.' },
    { q: 'Can you guarantee results?', a: 'No one can honestly guarantee ad performance; it depends on your offer, budget, targeting and market. What I do promise is clear strategy, careful work and creatives built to be tested and improved.' },
  ],
};
