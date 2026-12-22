import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/instrument-serif/400-italic.css';
import './styles/index.css';
import { sprite } from './ui/icons';
import { navView, initNav } from './components/sections/nav';
import { footerView } from './components/sections/footer';
import { legalView } from './components/sections/legal';
import { privacy, terms } from './data/legal';
import { site } from './config/site';

/** Entry for the legal pages (privacy.html and terms.html): same navigation and footer as the home page. */
const root = document.getElementById('app');
if (!root) throw new Error('#app element not found');

const isTerms = document.body.dataset.page === 'terms';
const doc = isTerms ? terms : privacy;
const other = isTerms ? { label: 'Privacy Policy', href: site.privacyUrl } : { label: 'Terms of Service', href: site.termsUrl };

document.title = `${doc.title} - FOS`;
root.innerHTML = [sprite(), navView('./index.html'), legalView(doc, other), footerView('./index.html')].join('');
document.getElementById('navMark')?.classList.add('is-in');
initNav();
