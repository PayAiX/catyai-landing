// Firul de navigare al paginilor platformei (vizibil + BreadcrumbList JSON-LD).

export const crumbs = (name, path) => [
  { name: 'CatyAI', path: '/', url: 'https://catyai.io/' },
  { name: 'Platformă', path: '/commercial-intelligence-os', url: 'https://catyai.io/commercial-intelligence-os' },
  { name, path, url: `https://catyai.io${path}` },
];
