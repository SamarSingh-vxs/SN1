/** @format */

import { useState } from "react";
import { Link } from "react-router-dom";
import { BRAND, FOOTER_LINKS, HOME_CONTENT } from "../data/siteData";

export function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <footer className='text-[#1c1917]'>
      <div className='bg-[#4a4644] py-10 px-6 text-center text-white'>
        <h2 className='text-3xl sm:text-4xl font-black uppercase tracking-tight'>
          {HOME_CONTENT.footerBanner}
        </h2>
      </div>

      <div className='bg-[#e6e2dc] px-6 md:px-14 py-16'>
        <div className='mx-auto max-w-6xl grid gap-10 md:grid-cols-3'>
          <div>
            <h3 className='text-sm font-black uppercase tracking-wider mb-3'>
              Get in touch
            </h3>
            <p className='text-sm text-stone-700 leading-relaxed'>
              Want to talk? We are always here to assist. Drop us an email or
              visit contact us.
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className='mt-4 inline-block text-sm font-medium underline underline-offset-4 hover:opacity-75'>
              {BRAND.email}
            </a>
          </div>

          <div>
            <h3 className='text-sm font-black uppercase tracking-wider mb-3'>
              Quick links
            </h3>
            <ul className='space-y-2 text-sm'>
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className='underline underline-offset-4 text-stone-800 hover:text-black'>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className='mt-5 flex gap-3'>
              <a
                href='https://linkedin.com'
                target='_blank'
                rel='noreferrer'
                className='h-9 w-9 rounded-full bg-[#4a4644] text-white flex items-center justify-center text-xs font-bold hover:bg-[#1c1917] transition'>
                in
              </a>
              <a
                href='https://instagram.com'
                target='_blank'
                rel='noreferrer'
                className='h-9 w-9 rounded-full bg-[#4a4644] text-white flex items-center justify-center text-xs font-bold hover:bg-[#1c1917] transition'>
                ig
              </a>
            </div>
          </div>

          <div className='glass-light rounded-md p-6 shadow-sm'>
            <h3 className='text-sm font-black uppercase tracking-wider mb-2'>
              Follow
            </h3>
            <p className='text-sm text-stone-700 mb-4'>
              Sign up to get the latest news and special discounts.
            </p>
            {joined ?
              <p className='text-sm font-semibold text-stone-900'>
                Thanks for joining!
              </p>
            : <form onSubmit={handleJoin} className='space-y-3'>
                <input
                  type='email'
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Email'
                  className='w-full rounded-sm border border-stone-400/70 bg-white/80 px-3 py-2.5 text-sm outline-none focus:border-[#1c1917]'
                />
                <button
                  type='submit'
                  className='rounded-sm bg-[#4a4644] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white hover:bg-[#1c1917] transition'>
                  JOIN IN
                </button>
              </form>
            }
          </div>
        </div>
      </div>

      <div className='bg-[#4a4644] py-4 text-center text-xs text-stone-200'>
        ©{BRAND.year} {BRAND.legalName}. All Rights Reserved.
      </div>
    </footer>
  );
}
