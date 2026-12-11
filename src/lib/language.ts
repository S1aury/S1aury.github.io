import translations from '../data/translations.json';
import homeTranslations from '../data/home-translations.json';

// Keep the original DOM text so switching back restores English exactly.
export function initLanguage() {
  const home = !!document.querySelector('.hero');
  const dictionary: Record<string, string> = home ? { ...translations, ...homeTranslations } : translations;
  const texts = new Map<Text, string>();
  const attributes: Array<{ element: Element; name: string; original: string }> = [];
  const normalize = (text: string) => text.replace(/\s+/g, ' ').trim();
  const translate = (original: string) => {
    const key = normalize(original);
    const translated = dictionary[key];
    const value = home ? translated?.replaceAll('。', '.') : translated;
    if (value !== undefined) return original.replace(/\S[\s\S]*\S|\S/, value);
    if (key.startsWith('Enlarge: ')) return `放大：${dictionary[key.slice(9)] ?? key.slice(9)}`;
    return original;
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (node.parentElement?.closest('script, style, code, pre, svg, [data-language-switch]')) continue;
    if (node.textContent?.trim()) texts.set(node, node.textContent);
  }
  document.querySelectorAll('[alt], [aria-label], [title], [placeholder]').forEach(element => {
    if (element.closest('[data-language-switch]')) return;
    for (const name of ['alt', 'aria-label', 'title', 'placeholder']) {
      const original = element.getAttribute(name);
      if (original) attributes.push({ element, name, original });
    }
  });
  const originalTitle = document.title;
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-language]');
  function apply(language: string) {
    const chinese = language === 'zh';
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    texts.forEach((original, node) => { node.textContent = chinese ? translate(original) : original; });
    attributes.forEach(({ element, name, original }) => element.setAttribute(name, chinese ? translate(original) : original));
    document.title = chinese ? translate(originalTitle) : originalTitle;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    try { localStorage.setItem('portfolio-language', language); } catch { /* Choice still works without storage. */ }
  }
  let language = 'en';
  try { language = localStorage.getItem('portfolio-language') ?? 'en'; } catch { /* English is the default. */ }
  const queryLanguage = new URLSearchParams(location.search).get('lang');
  if (queryLanguage === 'zh' || queryLanguage === 'en') language = queryLanguage;
  apply(language === 'zh' ? 'zh' : 'en');
  buttons.forEach(button => button.addEventListener('click', () => {
    const language = button.dataset.language!;
    apply(language);
    // An explicit preview URL must agree with the selection after a reload.
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', language);
      history.replaceState(null, '', url);
    }
  }));
  // Translation changes text height; resolve deep links after that layout change.
  if (location.hash) requestAnimationFrame(() => {
    try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' }); }
    catch { /* Ignore a malformed fragment. */ }
  });
}
