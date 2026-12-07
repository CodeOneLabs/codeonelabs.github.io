const form = document.getElementById('signup-form');
const fields = document.getElementById('signup-fields');
const email = document.getElementById('signup-email');
const consent = document.getElementById('signup-consent');
const message = document.getElementById('signup-message');
const submit = form.querySelector('button[type="submit"]');
const endpoint = 'https://api.memegames.dev/bnbidler/registrations';
let pending = false;

// Keep village movement and balloon shortcuts out of the signup form.
form.addEventListener('keydown', event => event.stopPropagation());

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (pending) return;
  email.value = email.value.trim();
  if (!form.reportValidity()) return;
  pending = true;
  fields.disabled = true;
  form.setAttribute('aria-busy', 'true');
  submit.textContent = '신청 중…';
  message.dataset.state = 'pending';
  message.textContent = '신청을 저장하고 있어요.';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
      signal: controller.signal,
      body: JSON.stringify({ email: email.value, consent: consent.checked }),
    });
    if (!response.ok || (await response.json()).ok !== true) throw new Error('Signup failed');
    form.reset();
    form.hidden = true;
    message.dataset.state = 'success';
    message.textContent = '사전예약 신청이 완료됐어요! 쿠폰이 준비되면 이메일로 보내드릴게요.';
    message.focus({ preventScroll: true });
  } catch {
    message.dataset.state = 'error';
    message.textContent = '신청을 저장하지 못했어요. 잠시 후 다시 신청해 주세요.';
  } finally {
    clearTimeout(timeout);
    pending = false;
    fields.disabled = false;
    form.removeAttribute('aria-busy');
    submit.textContent = '사전예약 신청하기';
  }
});

fields.disabled = false;
