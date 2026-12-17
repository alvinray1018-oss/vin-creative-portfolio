/*
  SITE CONFIG: contact details, socials, form, services, packages, tools and FAQ.
  Edit the values here; the page updates itself. No HTML edits needed.
*/
window.SITE = {
  name: 'Alvin Ray Davis',
  brand: 'ViN Creative',
  role: 'AI-Powered Creative Ads Specialist',
  location: 'Based in the Philippines, working remotely worldwide',
  email: 'alvinrayp.davis@gmail.com',

  // Availability badge in the hero. Set available:false to hide it.
  availability: { available: true, text: 'Open to freelance and long-term remote work' },

  /*
    Contact form.
    - Leave formEndpoint empty ("") to use the mailto: fallback (opens the visitor's email app).
    - To receive submissions directly, create a free form at a service such as Formspree
      and paste its endpoint, e.g. "https://formspree.io/f/abcdwxyz".
      The page only shows "Message sent" when that service confirms it.
  */
  formEndpoint: '',

  // Socials: leave a url empty ("") to hide it.
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alvinraydavis' },
    { label: 'Behance', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'TikTok', url: '' },
    { label: 'OnlineJobs.ph', url: '' },
    { label: 'VA portfolio', url: 'https://alvinray1018-oss.github.io/alvin-portfolio/' },
  ],

  // Showreel. Set src to a real video file (e.g. "assets/video/showreel.mp4") to show a player.
  // While it is null the hero shows storyboard frames, clearly labelled.
  showreel: { src: null, poster: null },

  services: [
    {
      id: 'static', title: 'Static Ad Creatives',
      summary: 'Scroll-stopping image ads for Meta, TikTok and Pinterest, built around one clear hook per ad.',
      deliverables: ['Hook-led headlines and primary text', 'Feed, square and story sizes (4:5, 1:1, 9:16)', 'Several angle variations for testing', 'Editable source files'],
      example: 'assets/work/aurelle/aurelle-v1-4x5.svg', exampleAlt: 'AURELLE static concept ad',
    },
    {
      id: 'video', title: 'Short-Form Video Ads',
      summary: '15–30 second Reels and TikTok ad concepts: hook, script, shot list and edit plan.',
      deliverables: ['Hook options for the first 2 seconds', 'Script with on-screen captions', 'Storyboard and shot list', 'Edit in Canva when footage is supplied'],
      example: 'assets/work/volterra/volterra-v3-9x16.svg', exampleAlt: 'VOLTERRA story-format concept ad',
    },
    {
      id: 'ai', title: 'AI Product Advertising',
      summary: 'Product visuals and scenes made with AI tools, then checked and refined so the product stays accurate.',
      deliverables: ['Prompt sets and visual direction', 'AI-assisted product scenes', 'Manual clean-up and brand checks', 'Clear notes on which parts used AI'],
      example: 'assets/work/noire/noire-v1-4x5.svg', exampleAlt: 'NOIRÉ product concept ad',
    },
    {
      id: 'ugc', title: 'UGC-Style Advertising',
      summary: 'Creator-style ad concepts that feel native to the feed: scripts, hooks and briefs for creators.',
      deliverables: ['Creator brief and talking points', 'Hook and script variations', 'Shot list for phone filming', 'Caption and end-card design'],
      example: 'assets/work/forme/forme-v2-9x16.svg', exampleAlt: 'FORME UGC-style concept ad',
    },
    {
      id: 'strategy', title: 'Creative Strategy',
      summary: 'Audience angles, messaging pillars and a testing plan before anything gets designed.',
      deliverables: ['Audience and pain-point map', 'Angles by awareness stage', 'Hook bank', 'A/B testing roadmap'],
      example: 'assets/work/flowstate/flowstate-v1-1x1.svg', exampleAlt: 'FLOWSTATE strategy-led concept ad',
    },
    {
      id: 'social', title: 'Social Media Creatives',
      summary: 'On-brand posts, carousels and story frames that keep a feed consistent between campaigns.',
      deliverables: ['Post and carousel designs', 'Story templates', 'Captions', 'Canva templates your team can reuse'],
      example: 'assets/work/brew/brew-v2-1x1.svg', exampleAlt: 'BREW & CO. social concept post',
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

  tools: {
    using: ['Canva', 'ChatGPT', 'Claude', 'Gemini'],
    exploring: ['CapCut', 'Google AI Studio', 'Veo', 'Photoshop', 'Premiere Pro', 'Figma', 'ElevenLabs', 'Runway'],
  },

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
