const route = window.location.hash.replace(/^#!?\/?/, '').replace(/\/+$/, '');
const pageRoutes = new Map([
  ['about', '/#about'],
  ['products', '/products/'],
  ['services', '/services/'],
  ['hse', '/hse/'],
  ['contact', '/contact/'],
  ['support', '/contact/'],
  ['login', '/contact/'],
  ['register', '/contact/'],
]);
const productRoutes = new Map([
  ['pulser', '/products/rotary-pulse/'],
  ['em', '/products/em-mwd/'],
  ['gobt', '/products/near-bit/'],
  ['duo', '/products/dual-telemetry/'],
]);
const legacyRoute = route.replace(/^hello\//i, '');
const detail = /^Product\/[^/]+\/image\/[^/]+\/markdown\/([a-z]+)(?:\.md)?$/i.exec(legacyRoute);
const destination = detail
  ? productRoutes.get(detail[1].toLowerCase())
  : pageRoutes.get(legacyRoute.toLowerCase());

if (destination && window.location.pathname + window.location.hash !== destination) {
  window.location.replace(destination);
}
