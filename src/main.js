/**
 * Harmony Site — логика подписки и формы оплаты
 * Для VPS: после сборки (npm run build) раздаётся статика из dist/
 */

const form = document.getElementById('form');
const purchaseForm = document.getElementById('purchase-form');
const formPlanId = document.getElementById('form-planId');
const emailInput = document.getElementById('email');
const formError = document.getElementById('form-error');
const btnCancel = document.getElementById('btn-cancel');
const btnCloseForm = document.getElementById('btn-close-form');
const btnChangePlan = document.getElementById('btn-change-plan');
const selectedPlanSummary = document.getElementById('selected-plan-summary');
const selectedPlanName = document.getElementById('selected-plan-name');
const selectedPlanPrice = document.getElementById('selected-plan-price');

// Product ID совпадают с приложением (Google Play / App Store) и бэкендом
const plans = {
  harmony_premium_month: {
    id: 'harmony_premium_month',
    name: 'Premium — МЕСЯЦ',
    price: '299₽ / мес',
    priceExtra: null,
  },
  harmony_premium_year: {
    id: 'harmony_premium_year',
    name: 'Premium — ГОД',
    price: '199₽ / мес',
    priceExtra: '2388₽ / год',
  },
  harmony_pro_month: {
    id: 'harmony_pro_month',
    name: 'Pro — МЕСЯЦ',
    price: '2599₽ / мес',
    priceExtra: null,
  },
  harmony_pro_3months: {
    id: 'harmony_pro_3months',
    name: 'Pro — 3 МЕС',
    price: '5997₽ / 3 мес',
    priceExtra: null,
  },
  harmony_pro_6months: {
    id: 'harmony_pro_6months',
    name: 'Pro — 6 МЕС',
    price: '8994₽ / 6 мес',
    priceExtra: null,
  },
  harmony_pro_year: {
    id: 'harmony_pro_year',
    name: 'Pro — 12 МЕС',
    price: '12475₽ / 12 мес',
    priceExtra: null,
  },
};

function showPurchaseForm(planKey) {
  const plan = plans[planKey];
  if (!plan || !purchaseForm || !formPlanId) return;

  formPlanId.value = plan.id;
  selectedPlanName.textContent = plan.name;
  selectedPlanPrice.textContent = plan.priceExtra ? `${plan.price} · ${plan.priceExtra}` : plan.price;
  selectedPlanSummary?.classList.remove('hidden');

  purchaseForm.classList.remove('hidden');
  purchaseForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
  emailInput?.focus();
  clearError();
}

function hidePurchaseForm() {
  purchaseForm?.classList.add('hidden');
  selectedPlanSummary?.classList.add('hidden');
  if (selectedPlanName) selectedPlanName.textContent = '';
  if (selectedPlanPrice) selectedPlanPrice.textContent = '';
  form?.reset();
  if (formPlanId) formPlanId.value = '';
  clearError();
  document.getElementById('subscription')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function clearError() {
  if (formError) {
    formError.classList.add('hidden');
    formError.textContent = '';
  }
}

function setError(message) {
  if (!formError) return;
  formError.textContent = message;
  formError.classList.remove('hidden');
}

// Клик по кнопке «Купить» на карточке тарифа (Premium и Pro)
document.querySelectorAll('.btn-plan').forEach((btn) => {
  btn.addEventListener('click', () => {
    const plan = btn.getAttribute('data-plan');
    if (plan && plans[plan]) showPurchaseForm(plan);
  });
});

// Закрыть форму (крестик)
btnCloseForm?.addEventListener('click', hidePurchaseForm);

// Изменить тариф — закрыть форму и прокрутить к карточкам
btnChangePlan?.addEventListener('click', hidePurchaseForm);

// Отмена
btnCancel?.addEventListener('click', hidePurchaseForm);

// Отправка формы — проверка тарифа и email
form?.addEventListener('submit', async (e) => {
  e.preventDefault();

  clearError();

  const email = emailInput?.value?.trim();
  const planId = formPlanId?.value?.trim();

  if (!planId || !plans[planId]) {
    setError('Тариф не выбран. Закройте форму и нажмите «Купить» на нужном тарифе.');
    return;
  }

  if (!email) {
    setError('Введите email вашего аккаунта в приложении.');
    emailInput?.focus();
    return;
  }

  // Здесь: вызов API создания платежа и редирект на ЮKassa
  // const apiUrl = import.meta.env.VITE_API_URL || '/api';
  // const res = await fetch(`${apiUrl}/create-payment`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, planId }) });
  // const data = await res.json();
  // if (data.paymentUrl) { window.location.href = data.paymentUrl; return; }
  // setError(data.message || 'Ошибка создания платежа.');

  setError('Настройте API оплаты в src/main.js (create-payment → paymentUrl).');
});

// Запасной логотип, если картинка не загрузилась
document.querySelectorAll('.logo-img').forEach((img) => {
  img.addEventListener('error', () => {
    const block = img.closest('.logo') || img.closest('.footer-brand');
    block?.classList.add('logo--fallback');
  });
});

// Мобильное меню
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');

function closeNav() {
  nav?.classList.remove('is-open');
  navToggle?.setAttribute('aria-expanded', 'false');
}

function openNav() {
  nav?.classList.add('is-open');
  navToggle?.setAttribute('aria-expanded', 'true');
}

navToggle?.addEventListener('click', () => {
  if (nav?.classList.contains('is-open')) closeNav();
  else openNav();
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNav);
});
