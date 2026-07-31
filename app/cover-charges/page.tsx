"use client";

import React, { useState, useEffect } from "react";

export default function CoverChargesCoupon() {
  const [couponCount, setCouponCount] = useState<number>(1);
  const [date, setDate] = useState<string>("");
  const [amount, setAmount] = useState<string>("5000");

  // Automatically set a professional date format
  useEffect(() => {
    const d = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    };
    setDate(d.toLocaleDateString('en-US', options));
  }, []);

  // Handle amount change to allow ONLY numbers
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.target.value.replace(/\D/g, "");
    setAmount(numericValue);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 print:p-0 print:bg-white flex flex-col items-center">
      {/* ---------------- CONTROL PANEL (Hides on Print) ---------------- */}
      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-lg mb-8 print:hidden border-t-4 border-amber-800">
        <div className="flex justify-between items-center border-b pb-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            💵 Cover Charges Coupon Generator
          </h2>
          <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
            72mm | Professional Mode
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              Number of Coupons (Clones)
            </label>
            <input
              type="number"
              min="1"
              value={couponCount}
              onChange={(e) => setCouponCount(Number(e.target.value))}
              className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-amber-800 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              Date (Professional Format)
            </label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-amber-800 focus:outline-none"
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-600 mb-1">
              Cover Charge Amount (Numbers Only)
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 font-bold text-gray-700">₹</span>
              <input 
                type="text" 
                value={amount} 
                onChange={handleAmountChange} 
                placeholder="5000"
                className="w-full border border-gray-300 pl-8 p-2.5 rounded-lg uppercase text-sm font-semibold focus:ring-2 focus:ring-amber-800 focus:outline-none" 
              />
            </div>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3.5 rounded-lg shadow transition flex justify-center items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print Cover Charges Coupons
        </button>
      </div>

      {/* ---------------- PRINT AREA (Thermal 72mm Cover Charge Design) ---------------- */}
      <div id="print-container" className="flex flex-col items-center print:block print:w-[72mm] print:ml-0 print:mr-auto print:p-0">
        
        {Array.from({ length: couponCount }).map((_, index) => {
          const serialNo = String(index + 1).padStart(3, "0");

          return (
            <div 
              key={index} 
              className="bg-white print:shadow-none shadow-xl mb-6 coupon-page-break mx-auto w-[310px] print:w-[72mm] print:max-w-[72mm] print:mx-0 print:px-0"
            >
              {/* Single Clean Curved Box */}
              <div className="border-[2.5px] border-black rounded-2xl p-3 bg-white w-full box-border my-2 print:mx-0">
                
                {/* 1. Logo Section (Alik Thulo Parieko) */}
                <div className="flex justify-center items-center pb-2 pt-1 border-b-[1.5px] border-gray-300 mb-2">
                  <img 
                    src="/JUU JUU.png" 
                    alt="JUU JUU" 
                    className="h-16 max-w-full object-contain filter contrast-200" 
                  />
                </div>

                {/* 2. Professional Date & Serial Row */}
                <div className="flex justify-between items-center text-[10px] font-extrabold pb-1.5 mb-2.5 text-black border-b border-gray-200">
                  <span>{date}</span>
                  <span>SN: #{serialNo}</span>
                </div>

                {/* 3. Solid Black Rounded Box with Stars */}
                <div className="bg-black text-white text-center py-2 rounded-xl mb-3">
                  <span className="text-[13px] font-black tracking-widest uppercase">
                    ★ COVER CHARGES ★
                  </span>
                </div>

                {/* 4. Amount Section */}
                <div className="text-center py-4 bg-gray-50 border-[2px] border-dashed border-gray-500 rounded-xl mb-3">
                  <span className="text-[10px] tracking-widest text-gray-700 block uppercase font-bold mb-1">
                    REDEEMABLE AMOUNT
                  </span>
                  <h2 
                    className="text-black tracking-wide"
                    style={{ 
                      fontFamily: "'Bahnschrift SemiBold Condensed', 'Bahnschrift', sans-serif", 
                      fontSize: "32px", 
                      fontWeight: "700",
                      lineHeight: "1"
                    }}
                  >
                    ₹ {amount ? Number(amount).toLocaleString() : "0"}
                  </h2>
                </div>

                {/* 5. Terms & Conditions Section */}
                <div className="p-2 bg-gray-50 text-[9.5px] text-black font-semibold leading-tight rounded-lg">
                  <p className="font-bold underline mb-1">Terms & Conditions :-</p>
                  <ul className="list-disc pl-3.5 space-y-0.5">
                    <li>It’s a 100% redeemable non-refundable cover charge.</li>
                    <li>Restaurant not responsible if lost or damage of slip.</li>
                    <li>This coupon validates tonight only.</li>
                    <li>This coupon does not guarantee a table reservation at the venue.</li>
                  </ul>
                </div>

              </div>
            </div>
          );
        })}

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