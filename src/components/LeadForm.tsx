'use client';

import { useId, useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import { useSite, useText } from '@/lib/site';

type FieldProps = {
  label: string;
  name: string;
  as?: 'input' | 'select' | 'textarea';
  children?: ReactNode;
  autoComplete?: string;
  maxLength?: number;
  required?: boolean;
  type?: string;
  className?: string;
  rows?: number;
  placeholder?: string;
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLSelectElement>) => void;
};

function Field({ label, name, as = 'input', children, ...rest }: FieldProps) {
  const id = useId();
  const field = as === 'select'
    ? <select id={id} name={name} className={rest.className} defaultValue={rest.defaultValue} onChange={rest.onChange} required={rest.required}>{children}</select>
    : as === 'textarea'
      ? <textarea id={id} name={name} rows={rest.rows} maxLength={rest.maxLength} placeholder={rest.placeholder} required={rest.required} />
      : <input id={id} name={name} autoComplete={rest.autoComplete} maxLength={rest.maxLength} required={rest.required} type={rest.type} />;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {field}
    </div>
  );
}

export default function LeadForm({ service }: { service: string }) {
  const t = useText();
  const { services } = useSite();
  const [opened, setOpened] = useState(false);
  const [hasChosenService, setHasChosenService] = useState(false);
  const options = [t('nav.consultation'), ...services.map((s) => s.title), t('form.service_general')];
  const email = t('settings.email');

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => {
      const entry = data.get(name);
      return typeof entry === 'string' ? entry : '';
    };
    const message = value('message');
    const name = value('name');
    const emailAddress = value('email');
    const phone = value('phone');
    const selectedService = value('service');
    const lines = [message, '', `Name: ${name}`, `Email: ${emailAddress}`];
    if (phone) lines.push(`Phone: ${phone}`);
    const body = lines.join('\n').replace(/\r?\n/g, '\r\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`${selectedService}: ${name}`)}&body=${encodeURIComponent(body)}`;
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
