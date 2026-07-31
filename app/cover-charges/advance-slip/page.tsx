"use client";

import React, { useState } from "react";

export default function AdvanceSlipGenerator() {
  const [amount, setAmount] = useState<string>("");
  const [guestName, setGuestName] = useState<string>("");
  const [mobile, setMobile] = useState<string>("");
  const [advanceDate, setAdvanceDate] = useState<string>("");
  const [dateFor, setDateFor] = useState<string>("");
  const [reff, setReff] = useState<string>("");

  const handlePrint = (e: React.FormEvent) => {
    e.preventDefault();
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 print:p-0 print:bg-white flex flex-col items-center">
      {/* ---------------- CONTROL PANEL (Hides on Print) ---------------- */}
      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-lg mb-8 print:hidden border-t-4 border-amber-800">
        <div className="flex justify-between items-center border-b pb-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            🧾 Advance Slip Generator
          </h2>
          <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
            JUU JUU Gurgaon
          </span>
        </div>

        <form onSubmit={handlePrint} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Amount (RS)</label>
            <input 
              type="text" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="e.g. 10,000/-"
              className="w-full border border-gray-300 p-2.5 rounded-lg text-sm font-semibold focus:ring-2 focus:ring-amber-800 focus:outline-none" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Guest Name</label>
            <input 
              type="text" 
              value={guestName} 
              onChange={(e) => setGuestName(e.target.value.toUpperCase())} 
              placeholder="Enter guest full name"
              className="w-full border border-gray-300 p-2.5 rounded-lg uppercase text-sm font-semibold focus:ring-2 focus:ring-amber-800 focus:outline-none" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Mobile Number</label>
            <input 
              type="text" 
              value={mobile} 
              onChange={(e) => setMobile(e.target.value)} 
              placeholder="Enter mobile number"
              className="w-full border border-gray-300 p-2.5 rounded-lg text-sm font-semibold focus:ring-2 focus:ring-amber-800 focus:outline-none" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Advance Date</label>
            <input 
              type="text" 
              value={advanceDate} 
              onChange={(e) => setAdvanceDate(e.target.value)} 
              placeholder="e.g. 20-Jul-2026"
              className="w-full border border-gray-300 p-2.5 rounded-lg text-sm font-semibold focus:ring-2 focus:ring-amber-800 focus:outline-none" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Date For (Reservation)</label>
            <input 
              type="text" 
              value={dateFor} 
              onChange={(e) => setDateFor(e.target.value)} 
              placeholder="e.g. 20-Jul-2026 - Mon"
              className="w-full border border-gray-300 p-2.5 rounded-lg text-sm font-semibold focus:ring-2 focus:ring-amber-800 focus:outline-none" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Reference (Reff)</label>
            <input 
              type="text" 
              value={reff} 
              onChange={(e) => setReff(e.target.value.toUpperCase())} 
              placeholder="Enter reference name"
              className="w-full border border-gray-300 p-2.5 rounded-lg uppercase text-sm font-semibold focus:ring-2 focus:ring-amber-800 focus:outline-none" 
            />
          </div>

          <div className="md:col-span-2 mt-2">
            <button
              type="submit"
              className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3.5 rounded-lg shadow transition flex justify-center items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print Advance Slip
            </button>
          </div>
        </form>
      </div>

      {/* ---------------- PRINT AREA (Thermal 72mm Professional Receipt) ---------------- */}
      <div id="print-container" className="flex flex-col items-center print:block print:w-[72mm] print:ml-0 print:mr-auto print:p-0">
        
        <div className="bg-white print:shadow-none shadow-2xl mb-6 coupon-page-break mx-auto w-[320px] print:w-[72mm] print:mx-0 print:px-2 border border-gray-200 rounded-2xl overflow-hidden">
          
          {/* Header Logo */}
          <div className="flex justify-center items-center pt-5 pb-3 bg-white">
            <img 
              src="/JUU JUU.png" 
              alt="JUU JUU" 
              className="h-14 max-w-full object-contain filter contrast-200" 
            />
          </div>

          {/* Black Banner Title */}
          <div className="bg-black text-center py-2 my-2 -mx-2 print:-mx-2">
            <h1 className="text-white tracking-widest text-lg font-extrabold uppercase" style={{ fontFamily: "'Bahnschrift', sans-serif" }}>
              ADVANCE SLIP
            </h1>
          </div>

          {/* Amount Display Box */}
          <div className="text-center my-4 py-3 bg-amber-50 border border-amber-200 rounded-xl mx-2">
            <span className="text-[10px] uppercase font-bold text-amber-900 tracking-wider block">Advance Amount Received</span>
            <span className="text-2xl font-black text-amber-950">
              {amount ? `RS ${amount}` : "---"}
            </span>
          </div>

          {/* Details Section */}
          <div className="px-3 py-2 space-y-3 text-xs text-gray-800">
            <div className="flex justify-between border-b border-dashed border-gray-300 pb-2">
              <span className="font-bold text-gray-500">Guest Name:</span>
              <span className="font-extrabold text-right text-black uppercase max-w-[180px] break-words">{guestName || "---"}</span>
            </div>

            <div className="flex justify-between border-b border-dashed border-gray-300 pb-2">
              <span className="font-bold text-gray-500">Mobile:</span>
              <span className="font-semibold text-right text-black">{mobile || "---"}</span>
            </div>

            <div className="flex justify-between border-b border-dashed border-gray-300 pb-2">
              <span className="font-bold text-gray-500">Advance Date:</span>
              <span className="font-semibold text-right text-black">{advanceDate || "---"}</span>
            </div>

            <div className="flex justify-between border-b border-dashed border-gray-300 pb-2">
              <span className="font-bold text-gray-500">Date For:</span>
              <span className="font-semibold text-right text-black">{dateFor || "---"}</span>
            </div>

            <div className="flex justify-between pb-2">
              <span className="font-bold text-gray-500">Reff:</span>
              <span className="font-bold text-right text-black uppercase">{reff || "---"}</span>
            </div>
          </div>

          {/* Stamp Section */}
          <div className="flex flex-col items-center justify-center my-6 pb-4">
            <div className="relative border-4 border-dashed border-red-600 rounded-full w-28 h-28 flex flex-col items-center justify-center rotate-[-10deg] bg-red-50/50 shadow-inner">
              <span className="text-[8px] font-bold text-red-600 tracking-tighter uppercase">★ THANK YOU ★</span>
              <span className="text-xl font-black text-red-600 tracking-wider my-0.5">PAID</span>
              <span className="text-[8px] font-bold text-red-600 tracking-tighter uppercase">JUU JUU GURGAON</span>
            </div>
            <p className="text-[10px] text-gray-400 mt-2 font-medium">Authorised Signature / Stamp</p>
          </div>

        </div>

      </div>

      {/* ---------------- PRINT CSS ---------------- */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            box-sizing: border-box !important;
          }
          body * {
            visibility: hidden;
          }
          #print-container, #print-container * {
            visibility: visible;
          }
          body, html {
            margin: 0 !important;
            padding: 0 !important;
            width: 72mm !important;
          }
          #print-container {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 72mm !important;
            margin: 0 !important;
            padding: 0 !important;
            display: block !important;
          }
          .coupon-page-break {
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            position: relative !important;
            display: block !important;
            width: 72mm !important;
            max-width: 72mm !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
          }
          @page {
            size: 72mm auto; 
            margin: 0mm;
          }
        }
      `}} />
    </div>
  );
}