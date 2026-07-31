"use client";

import React, { useState } from "react";

export default function FoodTagsGenerator() {
  const [itemText, setItemText] = useState<string>("");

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
            🏷️ Food Tags Generator (Auto Text Wrap)
          </h2>
          <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
            Type & Press Enter to Print
          </span>
        </div>

        <form onSubmit={handlePrint} className="mb-6">
          <label className="block text-xs font-bold text-gray-600 mb-1">
            Food Item Text (Type and press Enter)
          </label>
          <div className="flex gap-3">
            <input 
              type="text" 
              value={itemText} 
              onChange={(e) => setItemText(e.target.value.toUpperCase())} 
              placeholder="e.g. TRUFFLE FRIES WITH EXTRA CHEESE (Type here...)"
              className="w-full border border-gray-300 p-3 rounded-lg uppercase text-sm font-semibold focus:ring-2 focus:ring-amber-800 focus:outline-none placeholder:normal-case placeholder:font-normal placeholder:text-gray-400" 
              autoFocus
            />
            <button
              type="submit"
              className="bg-amber-800 hover:bg-amber-900 text-white font-bold px-6 py-3 rounded-lg shadow transition flex items-center gap-2 whitespace-nowrap"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print
            </button>
          </div>
        </form>
      </div>

      {/* ---------------- PRINT AREA (Thermal 72mm x 6cm Portrait Fixed Box) ---------------- */}
      <div id="print-container" className="flex flex-col items-center print:block print:w-[72mm] print:ml-0 print:mr-auto print:p-0">
        
        <div className="bg-white print:shadow-none shadow-xl mb-6 coupon-page-break mx-auto w-[310px] print:w-[72mm] print:h-[6cm] print:max-h-[6cm] print:mx-0 print:px-0 flex flex-col justify-start">
          
          {/* Main Box with adjusted padding & multi-line text support */}
          <div 
            className="border-[2px] border-black rounded-xl bg-white w-full box-border print:mx-0 print:max-h-[4.7cm] flex flex-col justify-between"
            style={{ paddingTop: '6px', paddingBottom: '10px', paddingLeft: '10px', paddingRight: '10px', marginTop: '2px' }}
          >
            
            {/* Logo inside the box */}
            <div className="flex justify-center items-center pb-1 pt-0 border-b-[1px] border-gray-300 mb-2">
              <img 
                src="/JUU JUU.png" 
                alt="JUU JUU" 
                className="h-11 max-w-full object-contain filter contrast-200" 
              />
            </div>

            {/* Dashed Item Box with Auto-Wrap */}
            <div className="text-center py-3 bg-gray-50 border-[1.5px] border-dashed border-gray-500 rounded-lg flex items-center justify-center px-2">
              <h1 
                className="uppercase text-black tracking-wide w-full"
                style={{ 
                  fontFamily: "'Bahnschrift SemiBold Condensed', 'Bahnschrift', sans-serif", 
                  fontSize: "22px", 
                  fontWeight: "600",
                  lineHeight: "1.15",
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                  whiteSpace: "normal"
                }}
              >
                {itemText || "---"}
              </h1>
            </div>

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
            height: 6cm !important;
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
            height: 6cm !important;
            max-height: 6cm !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden !important;
          }
          @page {
            size: 72mm 6cm portrait; 
            margin: 0mm;
          }
        }
      `}} />
    </div>
  );
}