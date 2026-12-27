/** @format */

import { useState } from "react";
import { Summon3D } from "../components/Summon3D";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className='min-h-[75vh] bg-[#4a4644] text-white py-20 px-6 md:px-14'>
      <div className='mx-auto max-w-xl'>
        <Summon3D>
          <h1 className='text-4xl font-black uppercase tracking-tight'>
            Book a Free Growth Call
          </h1>
          <p className='mt-3 text-sm text-stone-300'>
            Tell us about your brand and goals—we&apos;ll get back to you
            shortly.
          </p>

          {submitted ?
            <div className='mt-8 rounded-sm bg-white/10 p-6 text-sm'>
              Thanks! Your request has been received.
            </div>
          : <form onSubmit={handleSubmit} className='mt-8 space-y-4'>
              <input
                required
                type='text'
                placeholder='Your name'
                className='w-full rounded-sm bg-white text-[#1c1917] px-4 py-3 text-sm'
              />
              <input
                required
                type='email'
                placeholder='Email address'
                className='w-full rounded-sm bg-white text-[#1c1917] px-4 py-3 text-sm'
              />
              <textarea
                rows={4}
                placeholder='Tell us about your brand or Instagram handle'
                className='w-full rounded-sm bg-white text-[#1c1917] px-4 py-3 text-sm'
              />
              <button
                type='submit'
                className='rounded-full bg-[#f5f3ef] text-[#1c1917] px-8 py-3 text-xs font-semibold tracking-[0.16em] hover:bg-white transition'>
                SUBMIT
              </button>
            </form>
          }
        </Summon3D>
      </div>
    </main>
  );
}
