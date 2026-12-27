// Manba: atomlabs/src/projects.ts (nom, tavsif, stek, commitlar)
const p = (id, name, what, tech, url, commits) => ({ id, name, what, tech, url, commits })
export const projects = [
  p('maktabtop', 'MaktabTop', '229 private schools, compared', 'Next.js', 'https://maktabtop.uz', 265),
  p('kindergo', 'KinderGo', 'SaaS that runs kindergartens', 'React', 'https://kindergo.uz', 115),
  p('atomjs', 'atomjs', 'A coding lab for kids, in a tab', 'Vite', 'https://atomjs.uz', 298),
  p('classhub', 'ClassHub', 'CRM for tutors and centres', 'Firebase', 'https://classhub.uz', 129),
  p('blokk', 'blokk.uz', '6,400 squares, one brand each', 'React', 'https://blokk.uz', 113),
  p('atomtaxi', 'AtomTaxi', 'Drive a Cobalt taxi in Tashkent', 'Three.js', 'https://atomtaxi.vercel.app', 30),
  p('just-stat', 'Just Stat', 'Movie and series journal', 'TMDB', 'https://just-stat.vercel.app', 78),
  p('silkvista', 'Silkvista', 'Silk Road tours, 6 languages', 'Next.js', 'https://www.silkvista.uz', 27),
  p('shtabtabaka', 'Shtab Tabaka', 'A chicken eatery, two branches', 'Motion', 'https://shtabtabaka.uz', 36),
  p('malikago', 'MalikaGo', 'Bazaar sellers bid for you', 'grammY', 'https://malikago.vercel.app', 24),
  p('ruspeak', 'Ruspeak', 'Online Russian school', 'pdf.js', 'https://ruspeak-two.vercel.app', 21),
  p('duo-node', 'Duo Node', 'Node.js, the Duolingo way', 'Monaco', 'https://duo-node.vercel.app', 17),
  p('atommarket', 'AtomMarket', '3D supermarket simulator', 'Three.js', 'https://atommarket.vercel.app', 7),
  p('atomchill', 'AtomChill', 'Generative art studio', 'Canvas', 'https://atomchill-ag.vercel.app', 1),
  p('pixart', 'Pixart', 'Pixel art studio, offline', 'Canvas', 'https://pixart-nu.vercel.app', 1),
]
export const featured = projects.slice(0, 6)
export const links = [
  ['atomlabs.uz', 'https://atomlabs.uz'],
  ['giyozov.uz', 'https://giyozov.uz'],
  ['Telegram', 'https://t.me/atom_017'],
  ['Channel', 'https://t.me/atom_webdev'],
  ['LinkedIn', 'https://linkedin.com/in/elbekgiyozov'],
  ['Instagram', 'https://instagram.com/elbekgiyozov'],
  ['YouTube', 'https://www.youtube.com/c/elbekgiyozov'],
]
