const services = [
 ['Websites','Landing page',5999,'One mobile-friendly page with your offer, location and WhatsApp enquiry link.'],
 ['Websites','Business website',14999,'Up to five pages for a clinic, school or local business, including services, FAQs and contact details.'],
 ['Apps & tools','Mobile app prototype',24999,'A clickable prototype for up to eight screens, with a user flow and design handoff.'],
 ['Apps & tools','Mobile app development',59999,'An Android MVP with up to five core screens, one user role and one simple data workflow.'],
 ['Websites','Online store',29999,'A storefront with up to 20 products, cart, checkout setup and an order-management walkthrough.'],
 ['Apps & tools','Dashboard or portal',34999,'A browser-based tool with one role, one dashboard and up to three data-entry forms.'],
 ['Design & content','Brand identity kit',7999,'Two logo directions, one refined logo, a colour palette, font pairing and export files.'],
 ['Design & content','Social media pack',3999,'Eight branded static posts with captions, sized for one social platform.'],
 ['Design & content','Website copywriting',4999,'Copy for up to five pages, including headlines, service descriptions and calls to action.'],
 ['Growth & support','On-page SEO setup',5999,'Page titles, descriptions, heading structure and an indexing checklist for up to five pages.'],
 ['Apps & tools','Workflow automation',9999,'Connect two supported tools for one workflow, such as logging form enquiries in a spreadsheet.'],
 ['Growth & support','Website maintenance',2999,'Monthly checks for one website, a backup review and up to two hours of minor content edits.']
];

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});
const allServices = 'All services';
const form = document.querySelector('.brief');
const choice = form.querySelector('#choice');
const details = form.querySelector('#details');
const cards = document.querySelector('#cards');
const filters = document.querySelector('.filters');
const status = document.querySelector('#service-status');
const cardTemplate = document.querySelector('#service-card');
const monthlyService = 'Website maintenance';
const defaultGroup = 'Websites';

for (const [, name, price] of services) {
  const interval = name === monthlyService ? ' / month' : '';
  choice.add(new Option(name + ' · from ' + currency.format(price) + interval, name));
}

function renderServices(group) {
  const results = services.filter(([category]) => group === allServices || category === group);
  const fragments = results.map(([category, name, price, description]) => {
    const card = cardTemplate.content.cloneNode(true);
    card.querySelector('.service-category').textContent = category;
    card.querySelector('h3').textContent = name;
    card.querySelector('p').textContent = description;
    card.querySelector('.service-cost strong').textContent =
      currency.format(price) + (name === monthlyService ? ' / mo' : '');
    const link = card.querySelector('.service-link');
    link.setAttribute('aria-label', 'Enquire about ' + name);
    link.addEventListener('click', () => { choice.value = name; });
    return card;
  });
  cards.replaceChildren(...fragments);
  status.textContent = results.length + ' services shown';
}

for (const group of [allServices, ...new Set(services.map(([category]) => category))]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = group;
  button.setAttribute('aria-pressed', String(group === defaultGroup));
  button.addEventListener('click', () => {
    filters.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    renderServices(group);
  });
  filters.append(button);
}
renderServices(defaultGroup);

for (const link of document.querySelectorAll('.pick')) {
  link.addEventListener('click', () => {
    choice.value = link.dataset.service;
    if (!details.value.trim()) {
      details.value = 'I like the ' + link.closest('article').querySelector('h3').textContent.toLowerCase() + ' example.';
    }
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const selected = services.find(([, name]) => name === choice.value);
  let summary = 'I’d like help choosing a digital service.';
  if (selected) {
    const [, name, price] = selected;
    const interval = name === monthlyService ? ' per month' : '';
    summary = 'I’m interested in ' + name + ' (from ' + currency.format(price) + interval + ').';
  }
  const message = ['Hi Alok at Pixelwrights, ' + summary, details.value.trim()].filter(Boolean).join('\n\n');
  const whatsapp = new URL(form.action);
  whatsapp.searchParams.set('text', message);
  window.location.assign(whatsapp.href);
});

const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
for (const visual of document.querySelectorAll('.concept-visual')) {
  const restingYaw = visual.classList.contains('school') ? 12 : -12;
  const rest = () => {
    visual.style.removeProperty('--tilt-x');
    visual.style.removeProperty('--tilt-y');
  };
  visual.addEventListener('pointermove', (event) => {
    if (!precisePointer.matches || event.pointerType !== 'mouse') return;
    const bounds = visual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    visual.style.setProperty('--tilt-x', (10 - y * 16) + 'deg');
    visual.style.setProperty('--tilt-y', (restingYaw + x * 24) + 'deg');
  });
  visual.addEventListener('pointerleave', rest);
  precisePointer.addEventListener('change', rest);
}
