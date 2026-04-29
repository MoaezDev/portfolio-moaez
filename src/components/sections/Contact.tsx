import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiSend, FiCheckCircle, FiPhone, FiMapPin } from 'react-icons/fi';
import SectionHeading from '@components/ui/SectionHeading';
import Button from '@components/ui/Button';
import { PERSONAL } from '@constants/personal';
import { fadeUp, stagger } from '@styles/animations';
import { cn } from '@utils/cn';

type Status = 'idle' | 'sending' | 'sent';

interface ContactItem {
  Icon: typeof FiMail;
  label: string;
  value: string;
  href: string;
}

const CONTACT_ITEMS: ContactItem[] = [
  {
    Icon: FiMail,
    label: 'Email',
    value: PERSONAL.email,
    href: `mailto:${PERSONAL.email}`,
  },
  {
    Icon: FiPhone,
    label: 'Phone',
    value: PERSONAL.phone,
    href: `tel:${PERSONAL.phone.replace(/\s/g, '')}`,
  },
  {
    Icon: FiMapPin,
    label: 'Location',
    value: PERSONAL.location,
    href: '#',
  },
];

const Contact = () => {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    await new Promise((resolve) => {
      setTimeout(resolve, 900);
    });
    setStatus('sent');
    (event.target as HTMLFormElement).reset();
    setTimeout(() => setStatus('idle'), 3500);
  };

  return (
    <section id="contact" className="section">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together."
        description="Have a role, a project, or just want to say hi? My inbox is open."
      />

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <motion.aside
          variants={fadeUp}
          className="card card-hover gradient-border flex flex-col gap-6 p-6 lg:col-span-5"
        >
          <div className="flex flex-col gap-2">
            <h3 className="font-display text-xl font-semibold text-white">
              Reach out directly
            </h3>
            <p className="text-sm text-night-300">
              I usually respond within a day. Feel free to use any of these.
            </p>
          </div>

          <ul className="flex flex-col divide-y divide-white/5">
            {CONTACT_ITEMS.map(({ Icon, label, value, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="group flex items-center gap-4 py-3 transition-colors hover:text-brand-300"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-night-100 transition-colors group-hover:border-brand-400/40 group-hover:bg-brand-500/15 group-hover:text-white">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-medium uppercase tracking-wider text-night-300">
                      {label}
                    </span>
                    <span className="text-sm font-medium text-white transition-colors group-hover:text-brand-300">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.aside>

        <motion.form
          variants={fadeUp}
          onSubmit={handleSubmit}
          className="card gradient-border flex flex-col gap-4 p-6 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field name="name" label="Your name" placeholder="Jane Doe" required />
            <Field
              name="email"
              type="email"
              label="Email"
              placeholder="jane@example.com"
              required
            />
          </div>
          <Field name="subject" label="Subject" placeholder="What's this about?" required />
          <Field
            name="message"
            label="Message"
            placeholder="Tell me a bit about it…"
            as="textarea"
            rows={5}
            required
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-night-300">
              By sending, you agree to be contacted at the email you provide.
            </p>
            <Button
              type="submit"
              size="md"
              disabled={status !== 'idle'}
              rightIcon={
                status === 'sent' ? (
                  <FiCheckCircle className="h-4 w-4" />
                ) : (
                  <FiSend className="h-4 w-4" />
                )
              }
            >
              {status === 'idle' && 'Send message'}
              {status === 'sending' && 'Sending…'}
              {status === 'sent' && 'Sent — thanks!'}
            </Button>
          </div>
        </motion.form>
      </motion.div>
    </section>
  );
};

interface FieldProps {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  as?: 'input' | 'textarea';
  rows?: number;
}

const Field = ({
  name,
  label,
  placeholder,
  type = 'text',
  required,
  as = 'input',
  rows,
}: FieldProps) => {
  const baseInput = cn(
    'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white shadow-soft backdrop-blur transition-all duration-200',
    'placeholder:text-night-400 focus:border-brand-400/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-brand-400/30',
  );

  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-night-300">
        {label}
      </span>
      {as === 'textarea' ? (
        <textarea
          name={name}
          rows={rows}
          placeholder={placeholder}
          required={required}
          className={cn(baseInput, 'resize-none')}
        />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          className={baseInput}
        />
      )}
    </label>
  );
};

export default Contact;
