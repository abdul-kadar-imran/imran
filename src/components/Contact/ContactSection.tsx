import {
  ArrowUpRight,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/profile';

interface ContactSectionProps {
  reducedMotion: boolean;
}

interface ContactChannel {
  id: string;
  label: string;
  value: string;
  actionText: string;
  href: string;
  external: boolean;
  icon: typeof Phone;
}

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'phone',
    label: 'Phone',
    value: PROFILE.phoneDisplay,
    actionText: 'Call directly',
    href: PROFILE.phoneHref,
    external: false,
    icon: Phone,
  },
  {
    id: 'mail',
    label: 'Mail',
    value: PROFILE.email,
    actionText: 'Open email app',
    href: PROFILE.emailHref,
    external: false,
    icon: Mail,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: PROFILE.phoneDisplay,
    actionText: 'Chat on WhatsApp',
    href: PROFILE.whatsappUrl,
    external: true,
    icon: MessageCircle,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/abdulkadarimran',
    actionText: 'Open LinkedIn profile',
    href: PROFILE.linkedinUrl,
    external: true,
    icon: Linkedin,
  },
  {
    id: 'location',
    label: 'Location',
    value: PROFILE.location,
    actionText: 'View in Maps',
    href: PROFILE.locationMapUrl,
    external: true,
    icon: MapPin,
  },
];

export function ContactSection({ reducedMotion }: ContactSectionProps) {
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div {...reveal} className="max-w-3xl mb-12">
          <p className="font-ui text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[var(--copper)] mb-3">
            Let&apos;s Connect
          </p>
          <h2
            id="contact-heading"
            className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.01em] heading-highlight text-balance"
          >
            Have an Opportunity in Mind?
          </h2>
          <p className="font-body text-base sm:text-[17px] leading-relaxed text-[var(--text-secondary)] mt-4">
            I am open to opportunities in business development, client relations, IT sales and digital solutions. Choose any channel below to reach out directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CONTACT_CHANNELS.map((channel) => {
            const Icon = channel.icon;
            return (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-translucent)] p-6 sm:p-7 theme-transition hover:border-[var(--copper)] flex flex-col justify-between gap-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--copper)] group-hover:border-[var(--copper)] transition-colors shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--copper)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <p className="font-ui text-xs font-semibold uppercase tracking-[0.14em] text-[var(--copper)]">
                    {channel.label}
                  </p>
                  <p className="font-display text-2xl font-semibold heading-highlight mt-1 break-words">
                    {channel.value}
                  </p>
                  <p className="font-ui text-xs text-[var(--text-secondary)] mt-2">
                    {channel.actionText}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
