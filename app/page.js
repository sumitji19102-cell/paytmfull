
import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#292929]">
      <div className="mx-auto w-full max-w-[1000px]">

        {/* Header */}
        <header className="flex items-center justify-between px-[38px] pt-[38px] pb-[75px]">
          <div className="flex items-center gap-[30px]">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path d="M30 8L14 24L30 40M14 24H44"
                stroke="#222" strokeWidth="3.5"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h1 className="text-[40px] font-extrabold tracking-[-1.5px]">
              Sent Successfully
            </h1>
          </div>

          <div className="flex gap-[38px] text-[32px] font-bold text-[#08477f]">
            <span>Share</span>
            <span>Help</span>
          </div>
        </header>

        {/* Main Card */}
        <main className="mx-[37px] rounded-[38px] border-[2px] border-[#e8e8e8] px-[36px] py-[43px]">

          {/* Amount */}
          <section>
            <h2 className="text-[32px] font-bold">Amount</h2>

            <div className="mt-[20px] flex items-center gap-[17px]">
              <span className="text-[76px] leading-none font-extrabold tracking-[-4px]">
                ₹15
              </span>

              <svg width="72" height="72" viewBox="0 0 72 72">
                <path d="M36 2L45 7L56 6L61 17L69 25L66 37L69 48L59 57L55 67L43 65L32 71L23 63L12 62L10 50L3 41L7 30L5 19L16 12L24 3Z"
                  fill="#25B981"/>
                <path d="M23 36L32 45L49 27"
                  fill="none" stroke="white" strokeWidth="5"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            <p className="mt-[24px] text-[34px] font-medium">
              Rupees Fifteen Only
            </p>

            <div className="mt-[37px] inline-flex items-center gap-3 rounded-full border-[3px] border-[#c9e5d5] bg-[#e0f1e8] px-[36px] py-[14px] text-[34px] font-bold">
              <span>💵</span>
              <span>Money Transfer</span>
            </div>
          </section>

          <div className="my-[56px] h-[2px] w-full bg-[#e8e8e8]" />

          {/* Receiver */}
          <section>
            <h2 className="text-[32px] font-bold">To</h2>

            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-[12px]">
                  <h2 className="text-[48px] font-extrabold tracking-[-1.5px]">
                    Tinku Meena
                  </h2>

                  <svg width="48" height="48" viewBox="0 0 48 48">
                    <path d="M24 1L31 5L39 5L42 13L47 20L43 28L44 36L35 40L30 47L22 43L14 45L10 37L3 33L6 24L3 16L11 11L15 3Z"
                      fill="#12A9DB"/>
                    <path d="M14 24L21 31L34 17"
                      fill="none" stroke="white" strokeWidth="4"
                      strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                <p className="mt-[12px] text-[34px] font-medium">
                  UPI ID: 9460207882-6@mbkns
                </p>
              </div>

              <div className="flex h-[110px] w-[110px] shrink-0 items-center justify-center rounded-full bg-[#b5ffb9] text-[34px] font-bold text-[#008b58]">
                TM
              </div>
            </div>

            <div className="mt-[50px] flex flex-wrap gap-[36px]">
              <button className="rounded-full border-[2.5px] border-[#08477f] px-[26px] py-[15px] text-[34px] font-medium text-[#08477f]">
                Pay Again
              </button>

              <button className="rounded-full border-[2.5px] border-[#08477f] px-[26px] py-[15px] text-[34px] font-medium text-[#08477f]">
                View History
              </button>
            </div>
          </section>

          <div className="my-[56px] h-[2px] w-full bg-[#e8e8e8]" />

          {/* Sender */}
          <section>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[32px] font-bold">From</h2>

                <h2 className="mt-[8px] text-[46px] font-extrabold tracking-[-1.5px]">
                  Aneesh Kumar Maury
                </h2>
              </div>

              <div className="h-[110px] w-[110px] shrink-0 overflow-hidden rounded-full border-[3px] border-[#e5e5e5]">
                <img
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200"
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <p className="mt-[22px] text-[34px] font-medium">
              UPI ID: maurya.aneesh@ptyes
            </p>

            <div className="mt-[10px] flex items-center gap-3">
              <p className="text-[34px] font-medium">
                Airtel Payments Bank - 6759
              </p>
              <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-gray-200 text-[15px] text-red-600">
                airtel
              </span>
            </div>

            <div className="mt-[62px] space-y-[12px] text-[34px] font-medium">
              <p>Paid at 08:54 AM, 28 Mar 2026</p>

              <p className="flex flex-wrap items-center gap-[10px]">
                UPI Ref No: 399704736047
                <span className="font-bold text-[#08477f]">Copy</span>
              </p>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
