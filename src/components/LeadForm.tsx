import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { contact } from '../content';

type Props = { subject: string; submitLabel: string; withSize?: boolean };
type State = 'idle' | 'sending' | 'sent' | 'mail' | 'error';

/**
 * Formulário honesto: se contact.formEndpoint estiver definido, envia JSON para ele;
 * se não, abre o e-mail do visitante já preenchido para o e-mail da empresa.
 */
export function LeadForm({ subject, submitLabel, withSize = true }: Props) {
  const [state, setState] = useState<State>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (data.website) return; // honeypot
    delete data.website;

    if (contact.formEndpoint) {
      setState('sending');
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ assunto: subject, ...data }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setState('sent');
      } catch {
        setState('error');
      }
      return;
    }
    const body = Object.entries(data)
      .filter(([k]) => k !== 'consentimento')
      .map(([k, v]) => `${k[0].toUpperCase()}${k.slice(1)}: ${v}`)
      .join('\n');
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setState('mail');
  }

  if (state === 'sent') {
    return (
      <div className="form__done" role="status">
        <span className="form__check" aria-hidden="true" />
        <h3>Recebemos sua mensagem.</h3>
        <p>Em breve entramos em contato pelo e-mail ou WhatsApp informado.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="form__row">
        <label className="field">
          <span>Nome</span>
          <input name="nome" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Empresa</span>
          <input name="empresa" autoComplete="organization" required />
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>E-mail</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className="field">
          <span>WhatsApp</span>
          <input name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" required />
        </label>
      </div>
      {withSize && (
        <div className="form__row">
          <label className="field">
            <span>Cargo</span>
            <input name="cargo" autoComplete="organization-title" />
          </label>
          <label className="field">
            <span>Nº de colaboradores</span>
            <select name="colaboradores" defaultValue="">
              <option value="" disabled>Selecione</option>
              <option>Até 20</option>
              <option>21 a 50</option>
              <option>51 a 100</option>
              <option>101 a 250</option>
              <option>Mais de 250</option>
            </select>
          </label>
        </div>
      )}
      <label className="field">
        <span>{withSize ? 'Qual o principal desafio hoje?' : 'Mensagem'}</span>
        <textarea name="mensagem" rows={4} />
      </label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="consent">
        <input type="checkbox" name="consentimento" value="sim" required />
        <span>
          Concordo com o uso dos meus dados para retorno do contato, conforme a{' '}
          <Link to="/privacidade">Política de Privacidade</Link>.
        </span>
      </label>
      <button className="btn btn--red btn--lg" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Enviando…' : submitLabel}
        <Arrow />
      </button>
      <p className="form__status" role="status">
        {state === 'mail' && 'Abrimos seu aplicativo de e-mail com a mensagem pronta. É só enviar.'}
        {state === 'error' && 'Não foi possível enviar agora. Tente pelo WhatsApp ou por e-mail.'}
      </p>
    </form>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
