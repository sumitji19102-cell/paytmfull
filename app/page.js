
"use client";

import React, { useState, useEffect } from "react";

export default function App() {
  const generateReference = () => {
    const digits = new Uint32Array(12);
    window.crypto.getRandomValues(digits);

    return (
      String((digits[0] % 9) + 1) +
      Array.from(digits.slice(1), n => n % 10).join("")
    );
  };

  const [referenceNumber, setReferenceNumber] = useState("000000000000");
  const [receiverName, setReceiverName] = useState("Tinku Meena");
  const [receiverUPI, setReceiverUPI] = useState("9460207882-6@mbkns");
  const [paidAt, setPaidAt] = useState("");

  useEffect(() => {
    setReferenceNumber(generateReference());

    const updateDateTime = () => {
      const now = new Date();

      const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });

      const date = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      setPaidAt(`${time}, ${date}`);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const initials = receiverName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(word => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "TM";

  return (
    <div className="min-h-screen w-full bg-white font-sans text-[#292929] overflow-x-hidden">

   
      {/* Top Header */}
      <header className="flex h-[55px] items-center justify-between px-[13px]">
        <div className="flex items-center gap-[10px]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6M9 12H22"
              stroke="#222" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <h1 className="text-[14px] font-extrabold tracking-[-0.4px] whitespace-nowrap">
            Demo Receipt
          </h1>
        </div>

        <div className="flex items-center gap-[13px] text-[12px] font-bold text-[#08477f]">
          <span>Share</span>
          <span>Help</span>
        </div>
      </header>

      {/* Main Receipt */}
      <main className="mx-[12px] rounded-[13px] border border-[#e8e8e8] px-[12px] pt-[17px] pb-[16px]">

        {/* Amount */}
        <section>
          <h2 className="text-[11px] font-bold">
            Amount
          </h2>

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
          <h2 className="text-[11px] font-bold">
            To
          </h2>

          <div className="mt-[7px] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-[4px]">
                <h2 className="whitespace-nowrap text-[17px] font-extrabold tracking-[-0.6px]">
                  {receiverName || "Receiver Name"}
                </h2>

                <svg width="17" height="17" viewBox="0 0 40 40" className="shrink-0">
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

              <div className="mt-[-5px] flex items-center gap-[5px]">
  <p className="whitespace-nowrap text-[12px] font-medium">
    UPI ID: {receiverUPI || "Enter UPI ID"}
  </p>

  <img
    src="https://i.ibb.co/6c1HywhW/Paytm-logo.png"
    alt="UPI Logo"
    className="h-[40px] w-[40px] object-contain"
  />
</div>
            </div>

            <div className="flex h-[37px] w-[37px] shrink-0 items-center justify-center rounded-full bg-[#b5ffb9] text-[12px] font-bold text-[#008b58]">
              {initials}
            </div>
          </div>

          <div className="mt-[17px] flex items-center gap-[12px]">
            <button className="rounded-full border border-[#08477f] px-[9px] py-[6px] text-[12px] font-medium text-[#08477f]">
              Pay Again
            </button>

            <button className="rounded-full border border-[#08477f] px-[9px] py-[6px] text-[12px] font-medium text-[#08477f]">
              View History
            </button>
          </div>
        </section>

        <div className="my-[19px] h-[1px] bg-[#e8e8e8]" />

        {/* Sender */}
        <section>
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="text-[11px] font-bold">
                From
              </h2>

              <h2 className="mt-[4px] whitespace-nowrap text-[16px] font-extrabold tracking-[-0.5px]">
                Aneesh Kumar Maury
              </h2>
            </div>

            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=150"
              alt="Profile"
              className="h-[37px] w-[37px] shrink-0 rounded-full border border-[#e5e5e5] object-cover"
            />
          </div>

          <p className="mt-[8px] text-[12px] font-medium">
            UPI ID: maurya.aneesh@ptyes
          </p>

          <div className="mt-[5px] flex items-center gap-[6px]">


  <p className="text-[12px] font-medium">
    Airtel Payments Bank - 6759
  </p>
    <img
    src="https://i.ibb.co/MySwSHnt/Airtel-SUi-R2r4b.jpg"
    alt="Bank Logo"
    className="h-[12px] w-[12px] rounded-full object-contain"
  />
</div>

          <div className="mt-[19px] space-y-[5px] text-[12px] font-medium">
          

            <p>
              Paid at {paidAt || "Loading date and time..."}
            </p>

            <p className="flex flex-wrap items-center gap-[4px]">
              UPI Ref No: {referenceNumber}
              <span className="text-[12px] text-blue-800 font-bold">Copy</span>
            </p>
          </div>
        </section>

      </main>

      {/* Two Input Boxes */}
      <div className="mx-4 mb-4 mt-52 rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-3">

        <h2 className="text-base font-bold">
          Customize Demo Receipt
        </h2>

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

      </div>
    </div>
  );
}
