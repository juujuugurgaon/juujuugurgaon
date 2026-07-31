"use client";

import React, { useState } from "react";

export default function Dashboard() {
  const [activeUrl, setActiveUrl] = useState<string>(""); 
  const [showSettings, setShowSettings] = useState<boolean>(false);

  const openDocument = (url: string) => {
    setActiveUrl(url);
    setShowSettings(false); 
  };

  return (
    <div className="h-screen w-full bg-[#f8f5f2] flex flex-col font-sans overflow-hidden">
      
      {/* ---------------- 1. TOP HEADER (JUU JUU Premium Theme with Logo) ---------------- */}
      <header className="bg-[#120f0d] text-white h-20 px-8 flex justify-between items-center shadow-md border-b border-[#2d241c] shrink-0 z-20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            {/* TEXT को सट्टा JUU JUU को लोगो राखिएको */}
            <img 
              src="/JUU JUU.png" 
              alt="JUU JUU Logo" 
              className="h-12 object-contain brightness-0 invert opacity-90" 
            />
            <span className="text-xs bg-[#231b14] text-amber-500 px-3 py-1.5 rounded-md font-bold tracking-widest border border-[#3e3024]">
              ADMIN PANEL
            </span>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <span className="text-base text-gray-400 font-medium hidden sm:inline">Admin Logged In</span>
          <div className="flex items-center gap-2 bg-[#1a1410] border border-[#3e3024] px-4 py-2 rounded-xl shadow-inner">
            <span className="text-sm font-bold text-[#e6d5c3]">GURGAON</span>
          </div>
          <button 
            onClick={() => { setActiveUrl(""); alert("Logged out"); }}
            className="bg-red-700 hover:bg-red-800 text-white px-5 py-2 rounded-lg text-sm font-bold transition shadow-lg"
          >
            Logout
          </button>
        </div>
      </header>

      {/* ---------------- 2. MAIN LAYOUT (Sidebar & Right Content) ---------------- */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* LEFT SIDEBAR (Warm Dark Theme & Larger Text) */}
        <aside className="w-[320px] bg-[#120f0d] text-[#d4c3b3] flex flex-col justify-between border-r border-[#2d241c] select-none z-10 shrink-0">
          
          {/* Scrollable Navigation */}
          <div className="overflow-y-auto py-6 space-y-8 flex-1 custom-scrollbar">
            
            {/* 1. PARTY FP MAKER (MOVED TO TOP) */}
            <div className="px-5">
              <h3 className="text-xs font-black text-[#8b735e] uppercase tracking-widest mb-3 px-2">🎉 PARTY FP MAKER</h3>
              <div className="space-y-1.5">
                <button onClick={() => openDocument("/party/food-package")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/party/food-package" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Food Package</button>
                <button onClick={() => openDocument("/party/elite-deal")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/party/elite-deal" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>ELITE DEAL</button>
                <button onClick={() => openDocument("/party/luxe-deal")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/party/luxe-deal" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>LUXE DEAL</button>
                <button onClick={() => openDocument("/party/oppulent-deal")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/party/oppulent-deal" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>OPPULENT DEAL</button>
              </div>
            </div>

            {/* 2. Invoice Generator */}
            <div className="px-5">
              <h3 className="text-xs font-black text-[#8b735e] uppercase tracking-widest mb-3 px-2">🧾 Invoice Generator</h3>
              <div className="space-y-1.5">
                <button onClick={() => openDocument("/tax-invoice")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/tax-invoice" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Tax Invoice</button>
                <button onClick={() => openDocument("/malboro-bill")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/malboro-bill" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Marlboro Bill Generator</button>
                <button onClick={() => openDocument("/performa-invoice")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/performa-invoice" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Performa Invoice</button>
              </div>
            </div>

            {/* 3. Coupon */}
            <div className="px-5">
              <h3 className="text-xs font-black text-[#8b735e] uppercase tracking-widest mb-3 px-2">🎟️ Coupon</h3>
              <div className="space-y-1.5">
                <button onClick={() => openDocument("/coupons/models")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/coupons/models" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Models Coupon</button>
                <button onClick={() => openDocument("/coupons/bar-takeover")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/coupons/bar-takeover" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Bar Takeover Coupon</button>
                <button onClick={() => openDocument("/coupons/food")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/coupons/food" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Food Coupon</button>
              </div>
            </div>

            {/* 4. Cover Charges */}
            <div className="px-5 pb-6">
              <h3 className="text-xs font-black text-[#8b735e] uppercase tracking-widest mb-3 px-2">🚪 Cover Charges</h3>
              <div className="space-y-1.5">
                <button onClick={() => openDocument("/cover-charges")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/cover-charges" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Manage Cover Charges</button>
                <button onClick={() => openDocument("/cover-charges/food-tags")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/cover-charges/food-tags" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Food Tags</button>
                <button onClick={() => openDocument("/cover-charges/advance-slip")} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition ${activeUrl === "/cover-charges/advance-slip" ? "bg-amber-900/60 text-amber-400 border border-amber-800/50" : "hover:bg-[#231b14] hover:text-white"}`}>Advance Slip</button>
              </div>
            </div>

          </div>

          {/* BOTTOM SETTING GEAR (3 Dots Menu at Bottom Left) */}
          <div className="relative border-t border-[#2d241c] bg-[#120f0d] p-4">
            {showSettings && (
              <div className="absolute bottom-20 left-4 w-72 bg-[#1a1410] border border-[#3e3024] rounded-2xl p-3 shadow-2xl z-50 animate-fade-in">
                <div className="text-xs font-bold text-[#8b735e] px-3 py-2 uppercase border-b border-[#2d241c] mb-2 tracking-widest">Admin Settings</div>
                <button onClick={() => openDocument("/settings/permissions")} className="w-full text-left px-4 py-3.5 rounded-xl text-sm text-[#d4c3b3] hover:bg-[#2d241c] hover:text-white font-medium transition mb-1 flex items-center gap-2">
                  <span>🔒</span> Give User Permission
                </button>
                <button onClick={() => openDocument("/settings/manage-records")} className="w-full text-left px-4 py-3.5 rounded-xl text-sm text-red-400 hover:bg-red-950/40 hover:text-red-300 font-medium transition flex items-center gap-2">
                  <span>🗑️</span>DATA MANAGE
                </button>
              </div>
            )}

            <button 
              onClick={() => setShowSettings(!showSettings)}
              className="w-full flex items-center justify-between bg-[#1a1410] hover:bg-[#231b14] text-[#d4c3b3] px-5 py-4 rounded-2xl border border-[#2d241c] transition"
              title="Settings"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#2d241c] p-2 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-sm font-bold tracking-wider">Settings</span>
              </div>

              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#8b735e]" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>

        </aside>

        {/* ---------------- RIGHT CONTENT AREA ---------------- */}
        <main className="flex-1 bg-[#f8f5f2] flex flex-col relative overflow-hidden">
          
          {activeUrl ? (
            <div className="w-full h-full flex flex-col bg-white">
              <div className="bg-[#eae4dc] border-b border-[#d4c3b3] px-6 py-3 flex justify-between items-center shadow-sm z-10 shrink-0">
                <span className="text-sm font-bold text-gray-700 flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                  Currently viewing: <span className="text-amber-800 bg-white px-2 py-0.5 rounded border border-gray-300">{activeUrl}</span>
                </span>
                <button onClick={() => setActiveUrl("")} className="text-sm bg-white border border-gray-400 px-4 py-1.5 rounded-lg hover:bg-gray-100 font-bold text-gray-800 shadow-sm transition">
                  Close ✕
                </button>
              </div>
              
              <iframe 
                src={activeUrl} 
                className="flex-1 w-full h-full border-none"
                title="Document Viewer"
              />
            </div>
          ) : (
            <div className="p-10 overflow-y-auto w-full h-full">
              <div className="max-w-6xl mx-auto space-y-10">
                
                <div className="bg-white p-10 rounded-3xl shadow-sm border-l-[8px] border-amber-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-3">Welcome to JUU JUU Admin Dashboard</h1>
                    <p className="text-base text-gray-600 font-medium">Select any module from the left sidebar to open the respective document generator here.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {/* Quick Access Cards */}
                  <div onClick={() => openDocument("/party/food-package")} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 hover:border-amber-600 hover:shadow-lg cursor-pointer transition group">
                    <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">🎉 Food Package</h2>
                    <p className="text-sm text-gray-600">Create beautiful party food packages and menus.</p>
                  </div>

                  <div onClick={() => openDocument("/tax-invoice")} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 hover:border-amber-600 hover:shadow-lg cursor-pointer transition group">
                    <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">🧾 Tax Invoice</h2>
                    <p className="text-sm text-gray-600">Generate standard tax invoices instantly.</p>
                  </div>

                  <div onClick={() => openDocument("/cover-charges/advance-slip")} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 hover:border-amber-600 hover:shadow-lg cursor-pointer transition group">
                    <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">🧾 Advance Slip</h2>
                    <p className="text-sm text-gray-600">Create advance payment receipts for reservations.</p>
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #120f0d;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #2d241c;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3e3024;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
      `}} />
    </div>
  );
}