import { contentConfig, menuData } from './content.js';
import { siteConfig } from './config.js';

const tabs = document.querySelector('#menu-tabs');
const list = document.querySelector('#menu-list');
const search = document.querySelector('#menu-search');
let activeCategory = 'All';

const allCategories = ['All', ...menuData.map(section => section.category)];
if (tabs && list && search) {
  tabs.innerHTML = allCategories.map(category => `<button class="menu-tab${category === 'All' ? ' active' : ''}" type="button" aria-pressed="${category === 'All'}" data-category="${category}">${category}</button>`).join('');
}

tabs?.addEventListener('click', (event) => {
  const tab = event.target.closest('.menu-tab');
  if (!tab) return;
  activeCategory = tab.dataset.category;
  tabs.querySelectorAll('.menu-tab').forEach(button => {
    const isActive = button === tab;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', isActive);
  });
  renderMenu();
});
search?.addEventListener('input', renderMenu);

function itemMarkup(item) {
  const [name, price, note] = item;
  return `<div class="menu-item"><div class="menu-item-name"><span class="veg-dot" aria-hidden="true"></span><span>${name}${note ? `<small>${note}</small>` : ''}</span></div><span class="menu-price">${price === '' ? '' : `₹${price}`}</span></div>`;
}
function sectionMarkup(section, query) {
  const groups = section.groups || [{ title: '', items: section.items || [], note: '' }];
  const markup = groups.map(group => {
    const filtered = group.items.filter(item => item[0].toLowerCase().includes(query));
    if (!filtered.length) return '';
    return `<div class="menu-subcategory">${group.title ? `<h4>${group.title}</h4>` : ''}${filtered.map(itemMarkup).join('')}${group.note ? `<small>${group.note}</small>` : ''}</div>`;
  }).join('');
  if (!markup) return '';
  return `<div class="menu-category"><h3>${section.category}</h3></div>${markup}${section.note && !query ? `<div class="menu-subcategory"><small>${section.note}</small></div>` : ''}`;
}
function renderMenu() {
  const query = search.value.trim().toLowerCase();
  const sections = menuData.filter(section => activeCategory === 'All' || section.category === activeCategory);
  list.innerHTML = sections.map(section => sectionMarkup(section, query)).join('') || '<p>No dishes found. Try another search.</p>';
}
if (tabs && list && search) renderMenu();

document.querySelector('.menu-toggle')?.addEventListener('click', (event) => {
  const button = event.currentTarget;
  const nav = document.querySelector('.mobile-nav');
  const open = nav.classList.toggle('open');
  button.setAttribute('aria-expanded', open);
  button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.setAttribute('aria-hidden', !open);
});
document.querySelectorAll('.mobile-nav a').forEach(link => link.addEventListener('click', () => {
  const nav = document.querySelector('.mobile-nav');
  const button = document.querySelector('.menu-toggle');
  nav.classList.remove('open');
  nav.setAttribute('aria-hidden', 'true');
  button?.setAttribute('aria-expanded', 'false');
  button?.setAttribute('aria-label', 'Open navigation');
}));

const bookingForm = document.querySelector('#booking-form');
const checkinInput = bookingForm?.querySelector('[name="checkin"]');
const checkoutInput = bookingForm?.querySelector('[name="checkout"]');

if (checkinInput && checkoutInput) {
  const today = new Date().toISOString().split('T')[0];
  checkinInput.min = today;
  checkoutInput.min = today;
  checkinInput.addEventListener('change', () => {
    checkoutInput.min = checkinInput.value || today;
  });
}

bookingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = document.querySelector('#form-status');
  const checkin = checkinInput?.value;
  const checkout = checkoutInput?.value;
  const today = new Date().toISOString().split('T')[0];

  if (checkin < today || checkout < today) {
    status.textContent = contentConfig.booking.pastDateMessage;
    return;
  }

  if (!checkin || !checkout || checkout <= checkin) {
    status.textContent = contentConfig.booking.invalidDateMessage;
    return;
  }

  const bookingUrl = siteConfig.booking.url;
  if (siteConfig.booking.method === 'url' && bookingUrl && !bookingUrl.includes('[')) {
    status.textContent = contentConfig.booking.configuredMessage;
    window.location.assign(bookingUrl);
    return;
  }

  if (siteConfig.booking.method === 'whatsapp') {
    const formData = new FormData(bookingForm);
    const formatDate = value => new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const message = [
      'Hello Chandan Cottage, I would like to enquire about a stay.',
      `Name: ${formData.get('name')}`,
      '',
      `Check-in: ${formatDate(checkin)}`,
      `Check-out: ${formatDate(checkout)}`,
      `Adults: ${formData.get('adults')}`,
      `Children: ${formData.get('children')}`,
      `Rooms: ${formData.get('rooms')}`
    ].join('\n');
    const phoneNumber = siteConfig.booking.fallbackPhone.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    const whatsappLink = document.createElement('a');
    whatsappLink.href = whatsappUrl;
    whatsappLink.target = '_blank';
    whatsappLink.rel = 'noopener noreferrer';
    whatsappLink.textContent = 'Open WhatsApp';
    status.replaceChildren(
      document.createTextNode(contentConfig.booking.enquiryMessage),
      document.createTextNode(' '),
      whatsappLink
    );
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    return;
  }

  status.textContent = contentConfig.booking.enquiryMessage;
});
