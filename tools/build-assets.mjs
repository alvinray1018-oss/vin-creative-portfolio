// Generates the SVG concept-ad compositions in assets/work/<brand>/.
// Run from the project root:  node tools/build-assets.mjs
// Every file it writes is a stand-in you can replace with a real export
// (keep the same file name, or update the path in js/data/projects.js).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'assets/work';
const SIZES = { '1:1': [1080, 1080], '4:5': [1080, 1350], '9:16': [1080, 1920], '16:9': [1920, 1080] };
const SANS = "'Arial Black','Helvetica Neue',Arial,sans-serif";
const BODY = "'Helvetica Neue',Arial,'Segoe UI',sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---------- product drawings (centred on 0,0, roughly 400 units tall) ---------- */
const products = {
  aurelle: (b) => `
    <ellipse cx="0" cy="215" rx="150" ry="22" fill="${b.ink}" opacity=".12"/>
    <rect x="-34" y="-250" width="68" height="70" rx="30" fill="${b.ink}"/>
    <rect x="-46" y="-190" width="92" height="44" rx="8" fill="#2a1513"/>
    <rect x="-118" y="-150" width="236" height="360" rx="44" fill="${b.glass}"/>
    <rect x="-118" y="-150" width="236" height="360" rx="44" fill="none" stroke="${b.ink}" stroke-opacity=".18" stroke-width="3"/>
    <rect x="-96" y="-128" width="30" height="300" rx="15" fill="#fff" opacity=".28"/>
    <rect x="-90" y="-30" width="180" height="150" rx="10" fill="${b.bgLight}"/>
    <text x="0" y="20" text-anchor="middle" font-family="${SANS}" font-size="30" letter-spacing="6" fill="${b.ink}">AURELLE</text>
    <text x="0" y="60" text-anchor="middle" font-family="${BODY}" font-size="19" fill="${b.ink}">Barrier Serum</text>
    <text x="0" y="92" text-anchor="middle" font-family="${BODY}" font-size="16" fill="${b.ink}" opacity=".7">30 ml</text>`,
  volterra: (b) => `
    <ellipse cx="0" cy="235" rx="230" ry="24" fill="#000" opacity=".45"/>
    <path d="M-190 40 C-200 -260 200 -260 190 40" fill="none" stroke="#2b3035" stroke-width="44" stroke-linecap="round"/>
    <path d="M-190 40 C-200 -260 200 -260 190 40" fill="none" stroke="${b.accent}" stroke-width="6" stroke-linecap="round" stroke-dasharray="40 900" stroke-dashoffset="-360"/>
    <rect x="-262" y="0" width="128" height="210" rx="56" fill="#23272b"/>
    <rect x="134" y="0" width="128" height="210" rx="56" fill="#23272b"/>
    <rect x="-246" y="16" width="96" height="178" rx="44" fill="#30363b"/>
    <rect x="150" y="16" width="96" height="178" rx="44" fill="#30363b"/>
    <circle cx="-198" cy="105" r="16" fill="${b.accent}"/>
    <circle cx="198" cy="105" r="16" fill="${b.accent}"/>`,
  forme: (b) => `
    <ellipse cx="0" cy="230" rx="210" ry="20" fill="#000" opacity=".14"/>
    <path d="M-110 -210 L-40 -230 C-20 -195 20 -195 40 -230 L110 -210 L220 -120 L170 -50 L120 -85 L120 215 L-120 215 L-120 -85 L-170 -50 L-220 -120 Z" fill="${b.ink}"/>
    <path d="M-40 -230 C-20 -195 20 -195 40 -230" fill="none" stroke="#333" stroke-width="10"/>
    <rect x="-120" y="40" width="240" height="26" fill="${b.accent}"/>
    <text x="0" y="-40" text-anchor="middle" font-family="${SANS}" font-size="40" letter-spacing="4" fill="${b.bg}">FORME</text>`,
  brew: (b) => `
    <ellipse cx="0" cy="238" rx="170" ry="20" fill="${b.ink}" opacity=".14"/>
    <rect x="30" y="-330" width="18" height="230" rx="9" fill="${b.accent}" transform="rotate(12 39 -215)"/>
    <path d="M-150 -170 C-150 -235 150 -235 150 -170 Z" fill="#fff" opacity=".85"/>
    <rect x="-162" y="-176" width="324" height="22" rx="11" fill="#fff"/>
    <path d="M-140 -150 L140 -150 L112 230 L-112 230 Z" fill="#fff" opacity=".55"/>
    <path d="M-133 -60 L133 -60 L112 230 L-112 230 Z" fill="${b.coffee}"/>
    <path d="M-136 -100 L136 -100 L133 -60 L-133 -60 Z" fill="${b.milk}"/>
    <rect x="-90" y="-128" width="70" height="66" rx="12" fill="#fff" opacity=".7" transform="rotate(-12 -55 -95)"/>
    <rect x="10" y="-118" width="66" height="62" rx="12" fill="#fff" opacity=".6" transform="rotate(14 43 -87)"/>
    <rect x="-50" y="20" width="100" height="100" rx="50" fill="${b.bg}"/>
    <text x="0" y="62" text-anchor="middle" font-family="${SANS}" font-size="24" fill="${b.ink}">BREW</text>
    <text x="0" y="92" text-anchor="middle" font-family="${BODY}" font-size="17" fill="${b.ink}">&amp; CO.</text>`,
  noire: (b) => `
    <ellipse cx="0" cy="238" rx="190" ry="18" fill="${b.accent}" opacity=".18"/>
    <rect x="-44" y="-260" width="88" height="96" rx="6" fill="${b.accent}"/>
    <rect x="-44" y="-260" width="20" height="96" fill="#fff" opacity=".22"/>
    <rect x="-24" y="-170" width="48" height="30" fill="#8a6c34"/>
    <path d="M-150 -140 L150 -140 L170 -110 L170 210 L150 236 L-150 236 L-170 210 L-170 -110 Z" fill="#141210"/>
    <path d="M-150 -140 L150 -140 L170 -110 L170 210 L150 236 L-150 236 L-170 210 L-170 -110 Z" fill="none" stroke="${b.accent}" stroke-width="3"/>
    <path d="M-140 -120 L-120 -120 L-120 216 L-140 216 Z" fill="#fff" opacity=".07"/>
    <text x="0" y="40" text-anchor="middle" font-family="${SERIF}" font-size="48" letter-spacing="10" fill="${b.accent}">NOIRÉ</text>
    <line x1="-70" y1="70" x2="70" y2="70" stroke="${b.accent}" stroke-width="2"/>
    <text x="0" y="108" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="22" fill="${b.text}">Eau de Parfum</text>`,
  flowstate: (b) => `
    <ellipse cx="0" cy="236" rx="300" ry="18" fill="${b.ink}" opacity=".1"/>
    <rect x="-300" y="-220" width="600" height="440" rx="22" fill="#fff" stroke="${b.ink}" stroke-opacity=".12" stroke-width="3"/>
    <rect x="-300" y="-220" width="600" height="56" rx="22" fill="${b.ink}"/>
    <rect x="-300" y="-186" width="600" height="22" fill="${b.ink}"/>
    <circle cx="-262" cy="-192" r="8" fill="${b.accent}"/><circle cx="-236" cy="-192" r="8" fill="#fff" opacity=".4"/>
    <text x="-200" y="-184" font-family="${BODY}" font-size="20" font-weight="700" fill="#fff">Flowstate, today</text>
    ${[0, 1, 2, 3].map((i) => `
    <rect x="-264" y="${-136 + i * 70}" width="34" height="34" rx="9" fill="${i < 2 ? b.accent : 'none'}" stroke="${b.ink}" stroke-opacity=".35" stroke-width="${i < 2 ? 0 : 3}"/>
    ${i < 2 ? `<path d="M${-256} ${-118 + i * 70} l8 8 l14 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
    <rect x="-210" y="${-128 + i * 70}" width="${[220, 180, 250, 160][i]}" height="18" rx="9" fill="${b.ink}" opacity="${i < 2 ? 0.25 : 0.7}"/>`).join('')}
    <circle cx="170" cy="10" r="96" fill="none" stroke="${b.ink}" stroke-opacity=".1" stroke-width="22"/>
    <path d="M170 -86 A96 96 0 1 1 79 40" fill="none" stroke="${b.accent}" stroke-width="22" stroke-linecap="round"/>
    <text x="170" y="22" text-anchor="middle" font-family="${SANS}" font-size="40" fill="${b.ink}">25:00</text>
    <text x="170" y="56" text-anchor="middle" font-family="${BODY}" font-size="18" fill="${b.ink}" opacity=".7">Focus block</text>`,
};

/* ---------- background motifs ---------- */
const motifs = {
  aurelle: (b, W, H) => `<circle cx="${W * 0.62}" cy="${H * 0.62}" r="${Math.min(W, H) * 0.42}" fill="${b.shape}"/>`,
  volterra: (b, W, H) => [1, 2, 3, 4, 5].map((i) => `<circle cx="${W * 0.66}" cy="${H * 0.6}" r="${i * Math.min(W, H) * 0.11}" fill="none" stroke="#fff" stroke-opacity="${0.1 - i * 0.015}" stroke-width="2"/>`).join(''),
  forme: (b, W, H) => `<g transform="rotate(-14 ${W / 2} ${H / 2})"><rect x="${-W}" y="${H * 0.58}" width="${W * 3}" height="${Math.min(W, H) * 0.13}" fill="${b.accent}"/>
    <text x="${-W * 0.5}" y="${H * 0.58 + Math.min(W, H) * 0.095}" font-family="${SANS}" font-size="${Math.min(W, H) * 0.075}" fill="${b.bg}" opacity=".9">${'FORME  /  TRAIN  /  '.repeat(10)}</text></g>`,
  brew: (b, W, H) => `<rect x="0" y="${H * 0.7}" width="${W}" height="${H * 0.3}" fill="${b.shape}"/>`,
  noire: (b, W, H) => [0.12, 0.88].map((x) => `<line x1="${W * x}" y1="0" x2="${W * x}" y2="${H}" stroke="${b.accent}" stroke-opacity=".35" stroke-width="2"/>`).join(''),
  flowstate: (b, W, H) => `<rect x="${W * 0.06}" y="${H * 0.06}" width="${W * 0.88}" height="${H * 0.88}" fill="none" stroke="${b.ink}" stroke-opacity=".08" stroke-width="2"/>`,
};

/* ---------- brands ---------- */
const brands = {
  aurelle: { name: 'AURELLE', bg: '#EBD9D0', bgLight: '#F7EDE7', shape: '#DDBFB2', glass: '#C98F76', ink: '#3A1F1C', text: '#3A1F1C', accent: '#8E3B2E', btnText: '#F7EDE7', font: SANS,
    cta: 'Shop the serum',
    variants: {
      cover: { lines: ['Calm skin', 'before', 'coffee.'], sub: 'A 3-step barrier routine that fits a busy morning.' },
      v1: { lines: ['Tight, dry', 'skin by', '10 a.m.?'], sub: 'Meet the serum built for barrier support.' },
      v2: { lines: ['One drop.', 'Done.'], sub: 'Lightweight, fragrance-free, layers under SPF.' },
      v3: { lines: ['The', 'shelfie', 'that', 'actually', 'works.'], sub: 'Your 30-second morning step.' },
    } },
  volterra: { name: 'VOLTERRA', bg: '#121518', ink: '#121518', text: '#F2F2F2', accent: '#FF5A1F', btnText: '#121518', font: SANS,
    cta: 'Hear the difference',
    variants: {
      cover: { lines: ['The city,', 'on mute.'], sub: 'Adaptive noise cancelling for commutes that never go quiet.' },
      v1: { lines: ['Open-plan', 'office?', 'Not today.'], sub: 'One tap and the room fades out.' },
      v2: { lines: ['All-day', 'battery.', 'No excuses.'], sub: 'Charge once, forget the cable.' },
      v3: { lines: ['Your', 'commute,', 'upgraded.'], sub: 'Swipe to hear the before and after.' },
    } },
  forme: { name: 'FORME', bg: '#D8D4CC', ink: '#111111', text: '#111111', accent: '#E2231A', btnText: '#FFFFFF', font: SANS,
    cta: 'Shop the drop',
    variants: {
      cover: { lines: ['Built for', 'the rep', 'you almost', 'skipped.'], sub: 'Training wear that moves when motivation does not.' },
      v1: { lines: ['5 a.m.', 'still', 'counts.'], sub: 'Sweat-wicking, squat-proof, made for early starts.' },
      v2: { lines: ['Fit check:', 'leg day.'], sub: 'Creator-style try-on, filmed in one take.' },
      v3: { lines: ['No mirror', 'needed.'], sub: 'Fits right on rep one and rep one hundred.' },
    } },
  brew: { name: 'BREW & CO.', bg: '#F1E4CC', shape: '#E7D3B1', coffee: '#5A3523', milk: '#C9A27E', ink: '#2B1A12', text: '#2B1A12', accent: '#D9622B', btnText: '#FFF6E8', font: SANS,
    cta: 'Order a 6-pack',
    variants: {
      cover: { lines: ['Your 3 p.m.,', 'sorted.'], sub: 'Small-batch cold brew, ready over ice in ten seconds.' },
      v1: { lines: ['Skip the', 'café line.'], sub: 'Barista-style iced coffee from your own fridge.' },
      v2: { lines: ['Pour.', 'Ice.', 'Sip.'], sub: 'Three steps, no machine, no mess.' },
      v3: { lines: ['POV: the', 'office', 'coffee', 'is gone.'], sub: 'Keep a bottle in the team fridge.' },
    } },
  noire: { name: 'NOIRÉ', bg: '#0B0A08', ink: '#0B0A08', text: '#F1E7D0', accent: '#C8A25A', btnText: '#0B0A08', font: SERIF,
    cta: 'Discover NOIRÉ',
    variants: {
      cover: { lines: ['Leave', 'before', 'your scent', 'does.'], sub: 'An evening fragrance of oud, black pepper and amber.' },
      v1: { lines: ['Quiet', 'confidence.'], sub: 'For the room you walk into, and the one you leave.' },
      v2: { lines: ['Black.', 'Gold.', 'You.'], sub: 'The gift that says it without a card.' },
      v3: { lines: ['After', 'dark,', 'after you.'], sub: 'Eau de Parfum, 100 ml.' },
    } },
  flowstate: { name: 'FLOWSTATE', bg: '#EDEFE8', ink: '#101412', text: '#101412', accent: '#1F8A5B', btnText: '#FFFFFF', font: SANS,
    cta: 'Start free trial',
    variants: {
      cover: { lines: ['Your to-do list,', 'finally on', 'your side.'], sub: 'Flowstate turns scattered tasks into focused work blocks.' },
      v1: { lines: ['12 tabs.', '3 apps.', '0 focus.'], sub: 'Bring every task into one calm view.' },
      v2: { lines: ['Plan less.', 'Finish more.'], sub: 'Auto-scheduled focus blocks around your meetings.' },
      v3: { lines: ['Monday', 'without', 'the dread.'], sub: 'See your whole week in one screen.' },
    } },
};

/* ---------- layout ---------- */
function wrapSub(text, maxChars) {
  const words = text.split(' '); const out = []; let line = '';
  for (const w of words) { if ((line + ' ' + w).trim().length > maxChars) { out.push(line.trim()); line = w; } else line += ' ' + w; }
  if (line.trim()) out.push(line.trim());
  return out;
}

function compose(key, variantKey, ratio) {
  const b = brands[key]; const v = b.variants[variantKey];
  const [W, H] = SIZES[ratio];
  const wide = ratio === '16:9'; const square = ratio === '1:1';
  const m = Math.round(Math.min(W, H) * 0.075);
  const textW = wide ? W * 0.5 : square ? W * 0.56 : W - 2 * m;
  const longest = Math.max(...v.lines.map((l) => l.length));
  const charW = b.font === SERIF ? 0.5 : 0.64;
  const maxSize = ratio === '9:16' ? 150 : wide ? 128 : 120;
  const size = Math.min(maxSize, Math.floor(textW / (longest * charW)));
  const lh = size * 1.0;
  const top = m + 90 + size;
  const head = v.lines.map((l, i) => `<text x="${m}" y="${top + i * lh}" font-family="${b.font}" font-size="${size}" ${b.font === SERIF ? 'font-style="italic"' : ''} letter-spacing="${b.font === SERIF ? 0 : -2}" fill="${b.text}">${esc(l)}</text>`).join('');
  const subSize = Math.round(Math.max(30, size * 0.3));
  const subLines = wrapSub(v.sub, Math.floor(textW / (subSize * 0.52)));
  const subTop = top + (v.lines.length - 1) * lh + subSize * 1.9;
  const sub = subLines.map((l, i) => `<text x="${m}" y="${subTop + i * subSize * 1.3}" font-family="${BODY}" font-size="${subSize}" fill="${b.text}" opacity=".85">${esc(l)}</text>`).join('');

  // product placement
  let px, py, ps;
  if (wide) { px = W * 0.74; py = H * 0.52; ps = H / 620; }
  else if (square) { px = W * 0.74; py = H * 0.6; ps = W / 1250; }
  else { const textBottom = subTop + subLines.length * subSize * 1.3; const free = H - textBottom - m - 150; ps = Math.min(W / 760, free / 520); px = W * 0.56; py = textBottom + free / 2 + 40; }

  // CTA
  const ctaSize = Math.round(Math.min(W, H) * 0.03);
  const ctaW = b.cta.length * ctaSize * 0.6 + ctaSize * 2.4; const ctaH = ctaSize * 2.6;
  const ctaY = H - m - ctaH;
  const cta = `<rect x="${m}" y="${ctaY}" width="${ctaW}" height="${ctaH}" rx="${ctaH / 2}" fill="${b.accent}"/>
    <text x="${m + ctaW / 2}" y="${ctaY + ctaH * 0.64}" text-anchor="middle" font-family="${BODY}" font-weight="700" font-size="${ctaSize}" fill="${b.btnText}">${esc(b.cta)}</text>`;
  const logo = `<text x="${m}" y="${m + 34}" font-family="${b.font}" font-size="36" letter-spacing="${b.font === SERIF ? 8 : 3}" fill="${b.text}" ${b.font === SERIF ? '' : 'font-weight="900"'}>${esc(b.name)}</text>`;
  const tag = `<text x="${W - m}" y="${m + 30}" text-anchor="end" font-family="${BODY}" font-size="22" fill="${b.text}" opacity=".6">Concept ad, fictional brand</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(b.name)} concept ad: ${esc(v.lines.join(' '))}">
  <rect width="${W}" height="${H}" fill="${b.bg}"/>
  ${motifs[key](b, W, H)}
  <g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${ps.toFixed(3)})">${products[key](b)}</g>
  ${logo}${tag}${head}${sub}${cta}
</svg>`;
}

/* ---------- storyboards (video concepts, NOT produced videos) ---------- */
const supers = {
  volterra: ['Too loud?', '', 'VOLTERRA', 'Before / after', 'Adaptive ANC', 'The city, on mute.'],
  forme: ['5:00 a.m.', 'Fit check', 'Squat test', 'Still dry', 'Real talk', 'Built for the rep'],
  noire: ['', 'NOIRÉ', '', 'Oud. Pepper. Amber.', '', 'Leave before your scent does.'],
  flowstate: ['12 tabs open', 'One list', 'Auto-schedule', 'Focus: 25:00', 'Friday, done', 'Start free trial'],
};
const boards = {
  volterra: ['Hook 0–2s: train screech, subway crowd, harsh audio', 'Hands slip headphones on. Hard audio cut to silence', 'Product hero turn, orange accent ring catches light', 'Before/after split: noisy office vs calm desk', 'Benefit supers: adaptive ANC, all-day battery*', 'End card: The city, on mute. CTA Hear the difference'],
  forme: ['Hook 0–2s: alarm at 5:00, creator groans to camera', 'Pull on FORME set, quick fit-check spin', 'Squat test in front of mirror, fabric close-up', 'Sweat moment, wipe face, fabric stays dry*', 'Creator to camera: what she actually likes about it', 'End card: Built for the rep you almost skipped'],
  noire: ['Hook 0–2s: black frame, a single gold line draws', 'Macro: gold cap lifts, mist in slow motion', 'Silhouette walks through a dim hallway', 'Ingredient cut: pepper, oud wood, amber resin', 'Door closes, the scent "stays" as a gold trail', 'End card: Leave before your scent does'],
  flowstate: ['Hook 0–2s: screen recording of 12 open tabs', 'Tasks fly into one Flowstate list', 'Auto-schedule button fills the calendar', 'Focus timer starts, notifications fade', 'Friday view: tasks checked off, calm music', 'End card: Plan less. Finish more. Start free trial'],
};

function storyboard(key) {
  const b = brands[key]; const W = 1920, H = 1080; const fw = 270, fh = 480, gap = 36;
  const x0 = (W - (6 * fw + 5 * gap)) / 2; const y0 = 190;
  const frames = boards[key].map((cap, i) => {
    const x = x0 + i * (fw + gap);
    const capLines = wrapSub(cap, 22);
    return `<g>
      <rect x="${x}" y="${y0}" width="${fw}" height="${fh}" rx="14" fill="${i === 3 && b.shape ? b.shape : b.bg}" stroke="#F5F5F0" stroke-opacity=".25" stroke-width="2"/>
      <g transform="translate(${x + fw / 2 + [-30, 0, 0, 20, 0, 0][i]} ${y0 + fh * [0.62, 0.55, 0.5, 0.6, 0.58, 0.66][i]}) rotate(${[-8, 0, 6, 0, -4, 0][i]}) scale(${(key === 'flowstate' ? 0.36 : 0.45) * [0.9, 1.25, 0.7, 1, 0.8, 0.6][i]})">${products[key](b)}</g>
      ${supers[key][i] ? wrapSub(supers[key][i], 14).map((l, j) => `<text x="${x + fw / 2}" y="${y0 + 110 + j * 34}" text-anchor="middle" font-family="${b.font}" font-size="30" fill="${b.text}">${esc(l)}</text>`).join('') : ''}
      <text x="${x + 18}" y="${y0 + 42}" font-family="${SANS}" font-size="28" fill="${b.text}">${String(i + 1).padStart(2, '0')}</text>
      ${capLines.map((l, j) => `<text x="${x}" y="${y0 + fh + 46 + j * 30}" font-family="${BODY}" font-size="22" fill="#F5F5F0" opacity="${j === 0 ? 1 : 0.8}">${esc(l)}</text>`).join('')}
    </g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(b.name)} video storyboard, six frames. Not a produced video.">
  <rect width="${W}" height="${H}" fill="#151515"/>
  <text x="${x0}" y="96" font-family="${SANS}" font-size="44" fill="#F5F5F0">${esc(b.name)}, 15-second video storyboard</text>
  <text x="${x0}" y="140" font-family="${BODY}" font-size="24" fill="#A3A3A3">Planning frames for a 9:16 video. This is a storyboard, not a produced video. * claims to be confirmed by the brand.</text>
  ${frames}
</svg>`;
}

/* ---------- write ---------- */
const plan = {
  aurelle: { cover: '4:5', v1: '4:5', v2: '1:1', v3: '9:16' },
  volterra: { cover: '16:9', v1: '4:5', v2: '1:1', v3: '9:16' },
  forme: { cover: '9:16', v1: '4:5', v2: '9:16', v3: '1:1' },
  brew: { cover: '1:1', v1: '4:5', v2: '1:1', v3: '9:16' },
  noire: { cover: '9:16', v1: '4:5', v2: '1:1', v3: '9:16' },
  flowstate: { cover: '16:9', v1: '1:1', v2: '4:5', v3: '9:16' },
};
let count = 0;
for (const [key, variants] of Object.entries(plan)) {
  const dir = join(OUT, key); mkdirSync(dir, { recursive: true });
  for (const [vk, ratio] of Object.entries(variants)) {
    writeFileSync(join(dir, `${key}-${vk}-${ratio.replace(':', 'x')}.svg`), compose(key, vk, ratio)); count++;
  }
  if (boards[key]) { writeFileSync(join(dir, `${key}-storyboard-16x9.svg`), storyboard(key)); count++; }
}
console.log(`Wrote ${count} SVG files to ${OUT}/`);
