"use client";

import React, { useState, useEffect } from "react";

export default function BarTakeoverCoupon() {
  const [couponCount, setCouponCount] = useState<number>(1);
  const [date, setDate] = useState<string>("");
  
  // Bar Takeover Items
  const [appetizer, setAppetizer] = useState<string>("1 APPETIZER");
  const [drink1, setDrink1] = useState<string>("1 DRINK");
  const [drink2, setDrink2] = useState<string>("1 DRINK");
  const [drink3, setDrink3] = useState<string>("1 DRINK");
  const [addOne, setAddOne] = useState<string>(""); // Optional Add One item

  // Automatically set today's date
  useEffect(() => {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, "0");
    const month = d.toLocaleString("en-US", { month: "short" });
    const year = d.getFullYear();
    const weekday = d.toLocaleString("en-US", { weekday: "short" });
    setDate(`${day}/${month}/ ${year}-${weekday}`);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 print:p-0 print:bg-white flex flex-col items-center">
      {/* ---------------- CONTROL PANEL (Hides on Print) ---------------- */}
      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-lg mb-8 print:hidden border-t-4 border-amber-800">
        <div className="flex justify-between items-center border-b pb-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            🍸 Bar Takeover Coupon Generator
          </h2>
          <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
            72mm | Compact & No-Split Fix
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              Number of Full Coupons (Clones)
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
              Date (Auto / Manual Edit)
            </label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-amber-800 focus:outline-none"
            />
          </div>
          
          {/* Editable Items for Bar Takeover */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3 mt-2 bg-gray-50 p-4 rounded-lg border">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Top Item (Appetizer)</label>
              <input type="text" value={appetizer} onChange={(e) => setAppetizer(e.target.value)} className="w-full border border-gray-300 p-2 rounded uppercase text-sm font-semibold" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Drink Box 1</label>
              <input type="text" value={drink1} onChange={(e) => setDrink1(e.target.value)} className="w-full border border-gray-300 p-2 rounded uppercase text-sm font-semibold" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Drink Box 2</label>
              <input type="text" value={drink2} onChange={(e) => setDrink2(e.target.value)} className="w-full border border-gray-300 p-2 rounded uppercase text-sm font-semibold" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Drink Box 3</label>
              <input type="text" value={drink3} onChange={(e) => setDrink3(e.target.value)} className="w-full border border-gray-300 p-2 rounded uppercase text-sm font-semibold" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1">Add One Box (Optional - Leave blank to hide)</label>
              <input type="text" placeholder="e.g. 1 EXTRA SHOT (Optional)" value={addOne} onChange={(e) => setAddOne(e.target.value)} className="w-full border border-gray-300 p-2 rounded uppercase text-sm font-semibold" />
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
          Print Bar Takeover Coupons
        </button>
      </div>

      {/* ---------------- PRINT AREA (Thermal 72mm Compact Design) ---------------- */}
      <div id="print-container" className="flex flex-col items-center print:block print:w-[72mm] print:ml-0 print:mr-auto print:p-0">
        
        {Array.from({ length: couponCount }).map((_, index) => {
          const serialNo = String(index + 1).padStart(3, "0");
          
          // Construct active items list based on whether "Add One" has text
          const activeItems = [appetizer, drink1, drink2, drink3];
          if (addOne.trim() !== "") {
            activeItems.push(addOne);
          }

          return (
            <div 
              key={index} 
              className="bg-white print:shadow-none shadow-xl mb-6 coupon-page-break mx-auto w-[310px] print:w-[72mm] print:max-w-[72mm] print:mx-0 print:px-0"
            >
              
              {activeItems.map((item, idx) => (
                <React.Fragment key={idx}>
                  
                  {/* Individual Curved Compact Box */}
                  <div className="border-[2px] border-black rounded-xl p-1.5 bg-white w-full box-border my-1 print:mx-0">
                    
                    {/* Logo inside the box */}
                    <div className="flex justify-center items-center pb-1 pt-0.5 border-b-[1px] border-gray-300 mb-1">
                      <img 
                        src="/JUU JUU.png" 
                        alt="JUU JUU" 
                        className="h-9 max-w-full object-contain filter contrast-200" 
                      />
                    </div>

                    {/* Date & Serial Row */}
                    <div className="flex justify-between items-center text-[10px] font-extrabold pb-0.5 mb-1 text-black">
                      <span>DATE: {date}</span>
                      <span>SN: #{serialNo}</span>
                    </div>

                    {/* Solid Black Box with White Text */}
                    <div className="bg-black text-white text-center py-1 rounded-lg mb-1.5">
                      <span className="text-[11px] font-black tracking-widest uppercase">
                        ★ COMPLIMENTARY ★
                      </span>
                    </div>

                    {/* Dashed Item Box with Compact Bahnschrift 20px */}
                    <div className="text-center py-2 bg-gray-50 border-[1.5px] border-dashed border-gray-500 rounded-lg">
                      <span className="text-[9.5px] tracking-widest text-gray-700 block uppercase font-bold mb-0.5">
                        VALID FOR
                      </span>
                      <h1 
                        className="uppercase text-black tracking-wide"
                        style={{ 
                          fontFamily: "'Bahnschrift SemiBold Condensed', 'Bahnschrift', sans-serif", 
                          fontSize: "20px", 
                          fontWeight: "600",
                          lineHeight: "1.1"
                        }}
                      >
                        {item}
                      </h1>
                    </div>

                  </div>

                  {/* Dotted Tear Line with Scissors between individual boxes */}
                  {idx < activeItems.length - 1 && (
                    <div className="w-full flex items-center justify-center my-1.5 relative px-2">
                      <div className="w-full border-t-[1.5px] border-dashed border-black"></div>
                      <span className="absolute bg-white px-1 text-black text-[11px]">✂</span>
                    </div>
                  )}

                </React.Fragment>
              ))}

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