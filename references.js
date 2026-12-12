'use strict';

function setReferenceLink(link, href) {
  link.href = href;
  const { hostname, pathname } = new URL(href);
  const medicalJournal = hostname === 'mja.com.au' || hostname.endsWith('.mja.com.au') ||
    ((hostname === 'doi.org' || hostname.endsWith('.wiley.com')) && /\/10\.5694\//.test(pathname));
  if (!medicalJournal) return;

  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Medical Journal of Australia (MJA) · ' + link.textContent + ' (opens in a new tab)';
}
