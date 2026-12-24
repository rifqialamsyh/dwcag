(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const form = $('signup');
  const submit = $('submit');
  const status = $('form-status');
  const formError = $('form-error');
  const done = $('done');
  const fields = ['name', 'email', 'password'].map($);

  // This demo has no server. Replace the body with a request to yours, and throw an Error
  // with the message 'offline' or 'email-taken' for those cases.
  // To see the error states: go offline, or sign up with taken@example.com.
  async function createAccount(details) {
    if (!navigator.onLine) throw new Error('offline');
    await new Promise((resolve) => setTimeout(resolve, 900));
    if (details.get('email') === 'taken@example.com') throw new Error('email-taken');
  }

  const problems = {
    name: (value) => (value.trim() ? '' : 'Enter your name.'),
    email: (value) => {
      if (!value.trim()) return 'Enter your email address.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a full email address, like nama@example.com.';
    },
    password: (value) => {
      if (!value) return 'Enter a password.';
      return value.length >= 10 ? '' : `Use at least 10 characters. This has ${value.length}.`;
    },
  };

  function showError(field, message) {
    const box = $(`${field.id}-error`);
    box.textContent = message;
    box.hidden = !message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  const check = (field) => {
    const message = problems[field.id](field.value);
    showError(field, message);
    return !message;
  };

  // The script gives clearer messages than the browser. Without it, the browser's checks remain.
  form.noValidate = true;

  for (const field of fields) {
    // Do not complain about a field someone only passed through.
    field.addEventListener('blur', () => field.value && check(field));
    // Once there is an error, clear it as soon as it is fixed.
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid') && !problems[field.id](field.value)) showError(field, '');
    });
  }

  function showPlan() {
    $('month').dataset.plan = form.elements.plan.value;
  }
  form.addEventListener('change', (event) => event.target.name === 'plan' && showPlan());
  showPlan(); // The browser may restore an earlier choice after a reload.

  const reveal = $('reveal');
  reveal.hidden = false;
  reveal.addEventListener('click', () => {
    const show = $('password').type === 'password';
    $('password').type = show ? 'text' : 'password';
    $('reveal-text').textContent = show ? 'Hide' : 'Show';
  });

  let sending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    formError.textContent = '';

    const invalid = fields.filter((field) => !check(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    // aria-disabled keeps focus on the button; disabled would drop it.
    sending = true;
    submit.setAttribute('aria-disabled', 'true');
    status.textContent = 'Creating your account…';
    try {
      await createAccount(new FormData(form));
      showDone();
    } catch (error) {
      if (error.message === 'email-taken') {
        showError($('email'), 'This email already has an account. Use a different one.');
        $('email').focus();
      } else if (error.message === 'offline') {
        formError.textContent = 'You are offline. Your details are still here: reconnect, then create your account again.';
      } else {
        formError.textContent = 'Your account was not created because our server did not answer. Your details are still here: try again in a minute.';
      }
    } finally {
      sending = false;
      submit.removeAttribute('aria-disabled');
      status.textContent = '';
    }
  });

  function showDone() {
    const plan = form.querySelector('[name=plan]:checked').closest('.plan');
    $('done-email').textContent = $('email').value.trim();
    $('done-plan').textContent = plan.querySelector('.plan-name').textContent;
    form.hidden = true;
    done.hidden = false;
    document.title = 'Account created | Kopi Senja';
    $('done-title').focus();
    done.scrollIntoView({ block: 'nearest' });
  }

  $('change-email').addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    document.title = 'Sign up | Kopi Senja';
    $('email').focus();
    $('email').select();
  });
})();
