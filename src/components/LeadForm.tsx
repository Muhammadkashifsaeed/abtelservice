'use client';

import { useId, useState } from 'react';
import { useSite, useText } from '@/lib/site';

function Field({ label, name, as: Tag = 'input', children, ...rest }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={name} {...rest}>{children}</Tag>
    </div>
  );
}

export default function LeadForm({ service }) {
  const t = useText();
  const { services } = useSite();
  const [opened, setOpened] = useState(false);
  const [hasChosenService, setHasChosenService] = useState(false);
  const options = [t('nav.consultation'), ...services.map((s) => s.title), t('form.service_general')];
  const email = t('settings.email');

  function submit(e) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget));
    const lines = [v.message, '', `Name: ${v.name}`, `Email: ${v.email}`];
    if (v.phone) lines.push(`Phone: ${v.phone}`);
    const body = lines.join('\n').replace(/\r?\n/g, '\r\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`${v.service}: ${v.name}`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className="form" onSubmit={submit}>
      <Field label={t('form.name')} name="name" autoComplete="name" maxLength={255} required />
      <Field label={t('form.email')} name="email" type="email" autoComplete="email" maxLength={255} required />
      <Field label={t('form.phone')} name="phone" type="tel" autoComplete="tel" maxLength={60} />
      <Field label={t('form.service')} name="service" as="select" defaultValue={service} className={hasChosenService ? 'service-select--chosen' : ''} onChange={() => setHasChosenService(true)}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </Field>
      <Field label={t('form.message')} name="message" as="textarea" rows={5} maxLength={1200} placeholder={t('form.message_hint')} required />
      <button className="button">{t('form.button')}</button>
      <p className="form-status" role="status">
        {opened && <>Press Send in your email app to finish. If it did not open, write to <a href={`mailto:${email}`}>{email}</a>.</>}
      </p>
    </form>
  );
}
