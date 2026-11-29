
"use client";

import React, { useState, useEffect } from "react";

export default function App() {
  // Generate a random 12-digit demo reference
  const generateReference = () => {
    const digits = new Uint32Array(12);
    window.crypto.getRandomValues(digits);

    return (
      String((digits[0] % 9) + 1) +
      Array.from(digits.slice(1), (n) => n % 10).join("")
    );
  };

  const [receiverName, setReceiverName] = useState("Tinku Meena");
  const [receiverUPI, setReceiverUPI] = useState("9460207882-6@mbkns");

  // Do not generate browser randomness during rendering
  const [referenceNumber, setReferenceNumber] = useState("000000000000");

  // Generate a new reference after the page loads
  useEffect(() => {
    setReferenceNumber(generateReference());
  }, []);

  // Automatically generate initials from receiver name
  const initials =
    receiverName
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "TM";

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white font-sans text-[#292929]">

      {/* Demo Notice */}
      <div className="bg-amber-100 px-3 py-2 text-center text-xs font-bold text-amber-900">
        DEMO ONLY — NOT A REAL PAYMENT
      </div>

      {/* Top Header */}
      <header className="flex h-[55px] items-center justify-between px-[13px]">
        <div className="flex items-center gap-[10px]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18L9 12L15 6M9 12H22"
              stroke="#222"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <h1 className="whitespace-nowrap text-[14px] font-extrabold tracking-[-0.4px]">
            Demo Receipt
          </h1>
        </div>

        <div className="flex items-center gap-[13px] text-[12px] font-bold text-[#08477f]">
          <span>Share</span>
          <span>Help</span>
        </div>
      </header>

      {/* Main Receipt */}
      <main className="mx-[12px] rounded-[13px] border border-[#e8e8e8] px-[12px] pb-[16px] pt-[17px]">

        {/* Amount */}
        <section>
          <h2 className="text-[11px] font-bold">Amount</h2>

          <div className="mt-[8px] flex items-center gap-[7px]">
            <span className="text-[25px] font-extrabold leading-none tracking-[-1.2px]">
              ₹15
            </span>

            <svg width="25" height="25" viewBox="0 0 40 40">
              <path
                d="M20 1L26 5L33 4L35 11L40 17L36 24L38 32L30 35L25 40L18 36L11 38L8 31L1 27L4 19L2 12L10 9L14 2Z"
                fill="#25B981"
              />
              <path
                d="M12 20L18 26L29 14"
                fill="none"
                stroke="white"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="mt-[10px] text-[12px] font-medium">
            Rupees Fifteen Only
          </p>

          <div className="mt-[14px] inline-flex items-center gap-[5px] rounded-full border border-[#c9e5d5] bg-[#e0f1e8] px-[12px] py-[6px] text-[12px] font-bold">
            <span>💵</span>
            Money Transfer
          </div>
        </section>

        <div className="my-[19px] h-[1px] bg-[#e8e8e8]" />

        {/* Receiver */}
        <section>
          <h2 className="text-[11px] font-bold">To</h2>

          <div className="mt-[7px] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-[4px]">
                <h2 className="break-words text-[17px] font-extrabold tracking-[-0.6px]">
                  {receiverName || "Receiver Name"}
                </h2>

                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 40 40"
                  className="shrink-0"
                >
                  <path
                    d="M20 1L26 5L33 4L35 11L40 17L36 24L38 32L30 35L25 40L18 36L11 38L8 31L1 27L4 19L2 12L10 9L14 2Z"
                    fill="#12A9DB"
                  />
                  <path
                    d="M12 20L18 26L29 14"
                    fill="none"
                    stroke="white"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="mt-[5px] break-all text-[12px] font-medium">
                UPI ID: {receiverUPI || "Enter UPI ID"}
              </p>
            </div>

            <div className="flex h-[37px] w-[37px] shrink-0 items-center justify-center rounded-full bg-[#b5ffb9] text-[12px] font-bold text-[#008b58]">
              {initials}
            </div>
          </div>

          <div className="mt-[17px] flex items-center gap-[12px]">
            <button
              type="button"
              className="rounded-full border border-[#08477f] px-[9px] py-[6px] text-[12px] font-medium text-[#08477f]"
            >
              Pay Again
            </button>

            <button
              type="button"
              className="rounded-full border border-[#08477f] px-[9px] py-[6px] text-[12px] font-medium text-[#08477f]"
            >
              View History
            </button>
          </div>
        </section>

        <div className="my-[19px] h-[1px] bg-[#e8e8e8]" />

        {/* Sender */}
        <section>
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="text-[11px] font-bold">From</h2>

              <h2 className="mt-[4px] whitespace-nowrap text-[16px] font-extrabold tracking-[-0.5px]">
                Aneesh Kumar Maury
              </h2>
            </div>

            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=150"
              alt="Demo profile"
              className="h-[37px] w-[37px] shrink-0 rounded-full border border-[#e5e5e5] object-cover"
            />
          </div>

          <p className="mt-[8px] text-[12px] font-medium">
            UPI ID: maurya.aneesh@ptyes
          </p>

          <p className="mt-[5px] text-[12px] font-medium">
            Airtel Payments Bank - 6759
            <span className="text-[9px] text-red-600"> ◉</span>
          </p>

          <div className="mt-[19px] space-y-[5px] text-[12px] font-medium">
            <p>Demo transaction — not paid</p>

            <p className="flex flex-wrap items-center gap-[4px]">
              Demo Reference No: {referenceNumber}
            </p>
          </div>
        </section>
      </main>

      {/* Customization Inputs */}
      <div className="mx-4 mb-4 mt-[204px] space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
        <h2 className="text-base font-bold">
          Customize Demo Receipt
        </h2>

        {/* Receiver Name */}
        <div>
          <label className="mb-1 block text-sm font-semibold">
            Receiver Name
          </label>

          <input
            type="text"
            value={receiverName}
            onChange={(e) => setReceiverName(e.target.value)}
            placeholder="Enter receiver name"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-base outline-none focus:border-blue-700"
          />
        </div>

        {/* Receiver UPI */}
        <div>
          <label className="mb-1 block text-sm font-semibold">
            Receiver UPI ID
          </label>

          <input
            type="text"
            value={receiverUPI}
            onChange={(e) => setReceiverUPI(e.target.value)}
            placeholder="Enter UPI ID"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-base outline-none focus:border-blue-700"
          />
        </div>

        {/* Generate New Reference */}
        <button
          type="button"
          onClick={() => setReferenceNumber(generateReference())}
          className="w-full rounded-lg bg-[#08477f] py-3 text-sm font-bold text-white"
        >
          Generate New Demo Reference
        </button>
      </div>
    </div>
  );
}
