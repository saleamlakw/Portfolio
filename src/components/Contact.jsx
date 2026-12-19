import { useState } from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { slideIn } from '../utils/motion';
import { personal } from '../constants';
import { Icon } from '../assets';

const inputClass = `bg-eerieBlack py-4 px-6 placeholder:text-taupe text-timberWolf
  rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-battleGray`;

const links = [
  { label: personal.email, href: `mailto:${personal.email}`, icon: 'mail' },
  { label: 'github.com/saleamlakw', href: personal.github, icon: 'github' },
  { label: 'LeetCode', href: personal.leetcode, icon: 'leetcode' },
];

// Web3Forms access key. It only lets people send messages *to* the inbox it was
// created for, so it is safe to ship in the browser bundle.
const WEB3FORMS_KEY = 'c5bdbdfa-7187-47b5-a37b-b3b7f864b181';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '', botcheck: false });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Sends the message straight to my inbox through Web3Forms; replying to the
  // email goes to the visitor's address.
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio message from ${form.name}`,
          from_name: 'saleamlak.com',
          name: form.name,
          email: form.email,
          replyto: form.email,
          message: form.message,
          botcheck: form.botcheck,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Send failed');
      setStatus('sent');
      setForm({ name: '', email: '', message: '', botcheck: false });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="-mt-[8rem] xl:flex-row flex-col flex gap-10 overflow-hidden">
      <motion.div
        variants={slideIn('left', 'tween', 0.2, 1)}
        className="flex-[0.75] bg-jet p-8 rounded-2xl">
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadTextLight}>Contact.</h3>

        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-6 font-poppins">
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className={inputClass}
            />
          </label>
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email?"
              className={inputClass}
            />
          </label>
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-4">Your Message</span>
            <textarea
              rows="6"
              name="message"
              required
              value={form.message}
              onChange={handleChange}
              placeholder="What would you like to talk about?"
              className={`${inputClass} resize-none`}
            />
          </label>

          {/* honeypot: hidden from people, bots fill it in and get rejected */}
          <input
            type="checkbox"
            name="botcheck"
            checked={form.botcheck}
            onChange={(e) => setForm({ ...form, botcheck: e.target.checked })}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex justify-center gap-3 sm:text-[20px] text-[16px] text-timberWolf
              font-bold font-beckman items-center py-4 px-6 min-w-[130px] sm:min-w-[150px] rounded-[10px]
              bg-night hover:bg-battleGray hover:text-eerieBlack transition duration-200
              disabled:opacity-60 disabled:cursor-wait">
              {status === 'sending' ? 'Sending…' : 'Send'}
              {status !== 'sending' && <Icon name="send" className="w-6 h-6" />}
            </button>
            <p aria-live="polite" className="text-[15px]">
              {status === 'sent' && (
                <span className="text-timberWolf">Message sent! I&apos;ll get back to you soon.</span>
              )}
              {status === 'error' && (
                <span className="text-taupe">
                  Something went wrong. Please email me at{' '}
                  <a href={`mailto:${personal.email}`} className="underline text-timberWolf">
                    {personal.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </div>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn('right', 'tween', 0.2, 1)}
        className="flex-[0.6] flex flex-col justify-center gap-6 xl:pl-6">
        <p className="text-timberWolf font-poppins text-[22px] leading-[34px] max-w-md">
          Open to software engineering roles, internships and AI training and evaluation work.
          Let&apos;s build something together.
        </p>
        <ul className="flex flex-col gap-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target={l.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                className="flex items-center gap-4 text-taupe hover:text-timberWolf
                font-poppins text-[16px] break-all transition">
                <span className="w-11 h-11 shrink-0 rounded-full bg-jet flex items-center justify-center text-timberWolf">
                  <Icon name={l.icon} className="w-5 h-5" />
                </span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, 'contact');
