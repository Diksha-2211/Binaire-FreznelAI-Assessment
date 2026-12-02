import { Component } from '../components/Component';
import { AuthService } from '../auth/AuthService';
import { store } from '../models/state';
import { html } from '../utils/dom';
import { announce } from '../utils/feedback';
import type { Route } from '../types';

type Mode = Extract<Route, 'login' | 'signup'>;

const COPY = {
  signup: {
    title: 'Create account',
    submit: 'Sign up',
    swap: 'Already have an account?',
    swapLink: 'Log in',
    swapHref: '#/login',
  },
  login: {
    title: 'Welcome back',
    submit: 'Log in',
    swap: 'New to JIVE?',
    swapLink: 'Create an account',
    swapHref: '#/signup',
  },
} as const;

export class AuthPage extends Component {
  private form: HTMLFormElement;
  private error: HTMLElement;
  private submitBtn: HTMLElement & { pending?: boolean; disabled?: boolean };

  constructor(private mode: Mode, private auth: AuthService) {
    const c = COPY[mode];
    super(
      html(`
      <main id="main" class="auth-page grid h-full place-items-center overflow-y-auto bg-ink-800 p-6">
        <section class="auth-card flex w-full max-w-[860px] overflow-hidden rounded-[10px] bg-ink-600 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] ring-1 ring-white/5 max-md:flex-col"
          aria-labelledby="auth-title">
          <div class="auth-art relative m-2.5 min-h-[220px] flex-[1_1_46%] overflow-hidden rounded-[18px] max-md:min-h-[160px]">
            <img src="/backdrop.jpg" alt="" class="absolute inset-0 size-full object-cover" draggable="false" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>

          <div class="auth-body flex flex-[1_1_54%] flex-col px-8 pt-7 pb-5">
            <div class="flex items-center gap-2 text-[14px] text-ink-200">
              <img src="/logo.png" alt="" class="size-6 rounded-[5px]" />
              <span>JIVE Video Tool</span>
            </div>

            <h1 id="auth-title" class="mt-7 font-display text-[28px] leading-none font-bold tracking-[0.02em] text-white uppercase">${c.title}</h1>

            <form class="mt-6 flex flex-col gap-3" novalidate>
              ${
                mode === 'signup'
                  ? `<div>
                      <sp-field-label for="name" size="s">Name</sp-field-label>
                      <sp-textfield id="name" name="name" autocomplete="name" placeholder="Your name" class="w-full"></sp-textfield>
                    </div>`
                  : ''
              }
              <div>
                <sp-field-label for="email" size="s" required>Email</sp-field-label>
                <sp-textfield id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" class="w-full"></sp-textfield>
              </div>
              <div>
                <sp-field-label for="password" size="s" required>Password</sp-field-label>
                <sp-textfield id="password" name="password" type="password"
                  autocomplete="${mode === 'signup' ? 'new-password' : 'current-password'}"
                  placeholder="${mode === 'signup' ? 'At least 6 characters' : ''}" class="w-full"></sp-textfield>
              </div>

              <p class="auth-error hidden rounded-md bg-danger/10 px-3 py-2 text-[12px] text-[#ff8f83]" role="alert"></p>

              <div class="mt-2 flex flex-col gap-2.5">
                <sp-button type="submit" variant="accent" class="auth-submit w-full uppercase" pending-label="Please wait">${c.submit}</sp-button>
                <sp-button type="button" variant="secondary" treatment="fill" class="auth-google w-full">Continue with Google</sp-button>
              </div>
            </form>

            <p class="mt-6 mb-8 text-[13px] text-ink-300">
              ${c.swap}
              <a class="text-link ml-1" href="${c.swapHref}">${c.swapLink}</a>
            </p>

            <div class="auth-offline mt-3 hidden items-center gap-2 rounded-md border border-white/8 px-3 py-2 text-[12px] text-ink-200">
              <span class="size-1.5 rounded-full bg-danger"></span>
              You’re offline - signing in needs a connection.
            </div>

            <footer class="mt-auto flex items-center justify-between border-t border-white/6 pt-4 text-[11px] text-ink-300">
              <span>© ${new Date().getFullYear()} JIVE. All rights reserved.</span>
              <span class="auth-status"></span>
            </footer>
          </div>
        </section>
      </main>
    `),
    );

    this.form = this.el.querySelector('form')!;
    this.error = this.el.querySelector('.auth-error')!;
    this.submitBtn = this.el.querySelector('.auth-submit')!;

    this.on(this.form, 'submit', (e) => {
      e.preventDefault();
      this.submit();
    });
    // sp-button doesn't submit forms on its own (it lives in shadow DOM), so wire it up.
    this.on(this.submitBtn, 'click', () => this.submit());
    this.on(this.form, 'keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Enter') {
        e.preventDefault();
        this.submit();
      }
    });
    this.on(this.el.querySelector('.auth-google')!, 'click', () => this.run(() => this.auth.withGoogle()));

    const offlineNote = this.el.querySelector<HTMLElement>('.auth-offline')!;
    this.own(
      store.select((s) => s.connection, (c) => {
        offlineNote.classList.toggle('hidden', c !== 'offline');
        offlineNote.classList.toggle('flex', c === 'offline');
      }),
    );
  }

  focusFirst(): void {
    const first = this.el.querySelector<HTMLElement>('sp-textfield');
    requestAnimationFrame(() => first?.focus());
  }

  private value(name: string): string {
    const el = this.form.querySelector<HTMLElement & { value: string }>(`[name="${name}"]`);
    return el?.value.trim() ?? '';
  }

  private validate(): string | null {
    const email = this.value('email');
    const password = this.value('password');
    const fields = this.form.querySelectorAll<HTMLElement & { invalid: boolean }>('sp-textfield');
    fields.forEach((f) => (f.invalid = false));

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.markInvalid('email');
      return 'Enter a valid email address.';
    }
    if (password.length < 6) {
      this.markInvalid('password');
      return 'Password needs at least 6 characters.';
    }
    return null;
  }

  private markInvalid(name: string) {
    const el = this.form.querySelector<HTMLElement & { invalid: boolean }>(`[name="${name}"]`);
    if (el) {
      el.invalid = true;
      el.focus();
    }
  }

  private submit() {
    if (this.submitBtn.pending) return;
    const problem = this.validate();
    if (problem) return this.showError(problem);

    const email = this.value('email');
    const password = this.value('password');
    this.run(() =>
      this.mode === 'signup'
        ? this.auth.signUp(this.value('name'), email, password)
        : this.auth.logIn(email, password),
    );
  }

  private async run(action: () => Promise<void>) {
    this.showError('');
    this.submitBtn.pending = true;
    try {
      await action();
    } catch (err) {
      this.showError(AuthService.message(err));
    } finally {
      this.submitBtn.pending = false;
    }
  }

  private showError(message: string) {
    this.error.textContent = message;
    this.error.classList.toggle('hidden', !message);
    if (message) announce(message);
  }
}
