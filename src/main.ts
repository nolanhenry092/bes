import './style.css';

type CourseOffer = {
  title: string;
  price: number;
  format: string;
};

const offer: CourseOffer = {
  title: 'вайбкодингу',
  price: 29000,
  format: 'онлайн + поддержка',
};

const heading = document.querySelector<HTMLElement>('h1');
const cardTitle = document.querySelector<HTMLElement>('.hero__card h2');

if (heading) {
  heading.textContent = `Собирай сильные продукты в режиме ${offer.title}.`;
}

if (cardTitle) {
  cardTitle.textContent = `${offer.price.toLocaleString('ru-RU')} ₽`;
}

const accentText = document.querySelector<HTMLElement>('.card__label');
if (accentText) {
  accentText.textContent = `${offer.format.toUpperCase()}`;
}

const modal = document.getElementById('request-modal');
const form = document.querySelector<HTMLFormElement>('.request-form');
const openButtons = document.querySelectorAll<HTMLElement>('[data-action="details"], [data-action="hero-cta"], [data-action="request-open"]');

const openModal = () => {
  modal?.classList.add('is-open');
  modal?.setAttribute('aria-hidden', 'false');
};

const closeModal = () => {
  modal?.classList.remove('is-open');
  modal?.setAttribute('aria-hidden', 'true');
};

openButtons.forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.getElementById('buy');
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    openModal();
  });
});

document.querySelectorAll<HTMLElement>('[data-close-modal]').forEach((item) => {
  item.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (button) {
    button.textContent = 'Заявка отправлена';
    button.disabled = true;
  }
  setTimeout(() => {
    closeModal();
    if (button) {
      button.textContent = 'Отправить заявку';
      button.disabled = false;
    }
    form.reset();
  }, 1200);
});
