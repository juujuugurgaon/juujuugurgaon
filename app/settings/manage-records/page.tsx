"use client";

import React, { useState, useEffect } from "react";

// डाटाको प्रकार (Types)
type SavedRecord = { id: number | string; title: string; date: string; guestName: string; total: string };
type DraftRecord = { id: number | string; title: string; updated: string; type: "invoice" | "fp" };

export default function DataManagePage() {
  const [activeBoxTab, setActiveBoxTab] = useState<"invoice" | "fp" | "drafts">("invoice");

  // --- STATES (अब खाली छन्, useEffect ले डाटा भर्नेछ) ---
  const [invoiceAdminData, setInvoiceAdminData] = useState<SavedRecord[]>([]);
  const [fpAdminData, setFpAdminData] = useState<SavedRecord[]>([]);
  const [draftData, setDraftData] = useState<DraftRecord[]>([]); // दुवै ड्राफ्ट एउटै स्टेटमा राख्न सजिलो

  // --- LOCAL STORAGE बाट डाटा तान्ने (Component Load हुँदा) ---
  useEffect(() => {
    const savedInvoices = JSON.parse(localStorage.getItem("juujuu_invoices") || "[]");
    const savedFPs = JSON.parse(localStorage.getItem("juujuu_fps") || "[]");
    const savedDrafts = JSON.parse(localStorage.getItem("juujuu_drafts") || "[]");

    setInvoiceAdminData(savedInvoices);
    setFpAdminData(savedFPs);
    setDraftData(savedDrafts);
  }, []);

  // --- HANDLERS (अप्डेट र डिलिट गर्दा LocalStorage पनि अपडेट गर्ने) ---
  
  // Guest Name Update Handler
  const handleGuestChange = (type: "invoice" | "fp", id: number | string, name: string) => {
    if (type === "invoice") {
      const updated = invoiceAdminData.map(item => item.id === id ? { ...item, guestName: name } : item);
      setInvoiceAdminData(updated);
      localStorage.setItem("juujuu_invoices", JSON.stringify(updated));
    } else {
      const updated = fpAdminData.map(item => item.id === id ? { ...item, guestName: name } : item);
      setFpAdminData(updated);
      localStorage.setItem("juujuu_fps", JSON.stringify(updated));
    }
  };

  // Delete Admin Record
  const handleDeleteAdmin = (type: "invoice" | "fp", id: number | string) => {
    if (confirm("Are you sure you want to delete this record permanently?")) {
      if (type === "invoice") {
        const filtered = invoiceAdminData.filter(item => item.id !== id);
        setInvoiceAdminData(filtered);
        localStorage.setItem("juujuu_invoices", JSON.stringify(filtered));
      } else {
        const filtered = fpAdminData.filter(item => item.id !== id);
        setFpAdminData(filtered);
        localStorage.setItem("juujuu_fps", JSON.stringify(filtered));
      }
    }
  };

  // Delete Draft Record
  const handleDeleteDraft = (id: number | string) => {
    if (confirm("Delete this draft?")) {
      const filtered = draftData.filter(d => d.id !== id);
      setDraftData(filtered);
      localStorage.setItem("juujuu_drafts", JSON.stringify(filtered));
    }
  };

  // Filter drafts for display
  const invoiceDrafts = draftData.filter(d => d.type === "invoice");
  const fpDrafts = draftData.filter(d => d.type === "fp");

  return (
    <div className="min-h-screen bg-[#f4f4f5] p-6 md:p-10 font-sans">
      <div className="max-w-[1400px] mx-auto bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100">
        
        {/* PREMIUM HEADER */}
        <div className="bg-[#120f0d] px-8 py-10 md:px-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-black text-white tracking-tight mb-2">
              Data Management
            </h2>
            <p className="text-[#a89f91] text-sm font-medium tracking-wide">
              Manage saved records and drafts for Invoices & Party FP easily.
            </p>
          </div>
        </div>

        {/* CONTENT AREA */}
        <div className="p-8 md:p-12 min-h-[500px]">
          
          {/* HORIZONTAL TABS (3 Boxes) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            
            {/* Box 1: Invoice Records */}
            <button 
              onClick={() => setActiveBoxTab("invoice")}
              className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 text-left focus:outline-none ${
                activeBoxTab === "invoice" 
                  ? "border-amber-500 bg-amber-50/40 shadow-[0_8px_30px_rgb(217,119,6,0.12)] transform -translate-y-1" 
                  : "border-gray-200 bg-white hover:border-amber-200 hover:shadow-md"
              }`}
            >
              <div className={`p-4 rounded-xl flex items-center justify-center transition-colors ${activeBoxTab === "invoice" ? "bg-amber-500 text-white shadow-lg" : "bg-gray-100 text-gray-400"}`}>
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              </div>
              <div>
                <h3 className={`text-lg font-black tracking-tight ${activeBoxTab === "invoice" ? "text-gray-900" : "text-gray-600"}`}>Invoice Records</h3>
                <p className={`text-sm font-medium mt-0.5 ${activeBoxTab === "invoice" ? "text-amber-700" : "text-gray-400"}`}>{invoiceAdminData.length} Saved</p>
              </div>
            </button>

            {/* Box 2: Party FP Records */}
            <button 
              onClick={() => setActiveBoxTab("fp")}
              className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 text-left focus:outline-none ${
                activeBoxTab === "fp" 
                  ? "border-amber-500 bg-amber-50/40 shadow-[0_8px_30px_rgb(217,119,6,0.12)] transform -translate-y-1" 
                  : "border-gray-200 bg-white hover:border-amber-200 hover:shadow-md"
              }`}
            >
              <div className={`p-4 rounded-xl flex items-center justify-center transition-colors ${activeBoxTab === "fp" ? "bg-amber-500 text-white shadow-lg" : "bg-gray-100 text-gray-400"}`}>
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
              </div>
              <div>
                <h3 className={`text-lg font-black tracking-tight ${activeBoxTab === "fp" ? "text-gray-900" : "text-gray-600"}`}>Party FP Records</h3>
                <p className={`text-sm font-medium mt-0.5 ${activeBoxTab === "fp" ? "text-amber-700" : "text-gray-400"}`}>{fpAdminData.length} Saved</p>
              </div>
            </button>

            {/* Box 3: Drafts */}
            <button 
              onClick={() => setActiveBoxTab("drafts")}
              className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 text-left focus:outline-none ${
                activeBoxTab === "drafts" 
                  ? "border-amber-500 bg-amber-50/40 shadow-[0_8px_30px_rgb(217,119,6,0.12)] transform -translate-y-1" 
                  : "border-gray-200 bg-white hover:border-amber-200 hover:shadow-md"
              }`}
            >
              <div className={`p-4 rounded-xl flex items-center justify-center transition-colors ${activeBoxTab === "drafts" ? "bg-amber-500 text-white shadow-lg" : "bg-gray-100 text-gray-400"}`}>
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </div>
              <div>
                <h3 className={`text-lg font-black tracking-tight ${activeBoxTab === "drafts" ? "text-gray-900" : "text-gray-600"}`}>Saved Drafts</h3>
                <p className={`text-sm font-medium mt-0.5 ${activeBoxTab === "drafts" ? "text-amber-700" : "text-gray-400"}`}>{draftData.length} Drafts</p>
              </div>
            </button>

          </div>

          {/* BOTTOM DATA AREA */}
          <div className="bg-gray-50/50 p-6 md:p-8 rounded-[2rem] border border-gray-100 min-h-[400px]">
            
            {/* INVOICE DATA LIST */}
            {activeBoxTab === "invoice" && (
              <div className="animate-fade-in grid grid-cols-1 gap-6">
                {invoiceAdminData.length === 0 && (
                  <div className="text-center py-16">
                    <p className="text-gray-400 font-semibold text-lg">No Invoice records found.</p>
                    <p className="text-gray-400 text-sm mt-2">Generate and save an invoice to see it here.</p>
                  </div>
                )}
                {invoiceAdminData.map((item) => (
                  <div key={item.id} className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all flex flex-col lg:flex-row items-center gap-8">
                    <div className="flex-1 w-full">
                      <span className="inline-block text-[10px] font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full uppercase tracking-widest mb-3 border border-amber-100">{item.date}</span>
                      <h4 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 font-medium">Total: <span className="font-bold text-gray-800 text-base">{item.total}</span></p>
                    </div>
                    <div className="w-full lg:w-80">
                      <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest ml-1">Guest Name</label>
                      <input
                        type="text"
                        value={item.guestName || ""}
                        onChange={(e) => handleGuestChange("invoice", item.id, e.target.value)}
                        placeholder="Enter guest name"
                        className="w-full bg-[#f8f9fa] border border-gray-200 px-5 py-3.5 rounded-xl text-sm font-semibold text-gray-800 focus:bg-white focus:ring-2 focus:ring-amber-500 outline-none transition-all shadow-inner"
                      />
                    </div>
                    <div className="flex gap-3 justify-end">
                      <button className="px-5 py-3 rounded-xl text-sm font-bold bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors">Download</button>
                      <button onClick={() => handleDeleteAdmin("invoice", item.id)} className="px-5 py-3 rounded-xl text-sm font-bold bg-red-50 text-red-600 hover:bg-red-100 transition-colors">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* PARTY FP DATA LIST */}
            {activeBoxTab === "fp" && (
              <div className="animate-fade-in grid grid-cols-1 gap-6">
                {fpAdminData.length === 0 && (
                  <div className="text-center py-16">
                    <p className="text-gray-400 font-semibold text-lg">No Party FP records found.</p>
                    <p className="text-gray-400 text-sm mt-2">Create and save a Party FP to see it here.</p>
                  </div>
                )}
                {fpAdminData.map((item) => (
                  <div key={item.id} className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all flex flex-col lg:flex-row items-center gap-8">
                    <div className="flex-1 w-full">
                      <span className="inline-block text-[10px] font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full uppercase tracking-widest mb-3 border border-amber-100">{item.date}</span>
                      <h4 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 font-medium">Total: <span className="font-bold text-gray-800 text-base">{item.total}</span></p>
                    </div>
                    <div className="w-full lg:w-80">
                      <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest ml-1">Guest Name</label>
                      <input
                        type="text"
                        value={item.guestName || ""}
                        onChange={(e) => handleGuestChange("fp", item.id, e.target.value)}
                        placeholder="Enter guest name"
                        className="w-full bg-[#f8f9fa] border border-gray-200 px-5 py-3.5 rounded-xl text-sm font-semibold text-gray-800 focus:bg-white focus:ring-2 focus:ring-amber-500 outline-none transition-all shadow-inner"
                      />
                    </div>
                    <div className="flex gap-3 justify-end">
                      <button className="px-5 py-3 rounded-xl text-sm font-bold bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors">Download</button>
                      <button onClick={() => handleDeleteAdmin("fp", item.id)} className="px-5 py-3 rounded-xl text-sm font-bold bg-red-50 text-red-600 hover:bg-red-100 transition-colors">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* DRAFTS DATA LIST */}
            {activeBoxTab === "drafts" && (
              <div className="animate-fade-in w-full space-y-12">
                
                {draftData.length === 0 && (
                  <div className="text-center py-16">
                    <p className="text-gray-400 font-semibold text-lg">No saved drafts.</p>
                    <p className="text-gray-400 text-sm mt-2">Work saved as draft will appear here.</p>
                  </div>
                )}

                {/* INVOICE DRAFTS */}
                {invoiceDrafts.length > 0 && (
                  <div>
                    <div className="flex justify-between items-end border-b-2 border-gray-200 pb-3 mb-6">
                      <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">Invoice Drafts</h3>
                      <span className="text-xs font-bold bg-gray-200 text-gray-600 px-3 py-1 rounded-full">{invoiceDrafts.length}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-5">
                      {invoiceDrafts.map((draft) => (
                        <div key={draft.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-center gap-6">
                          <div className="flex-1 w-full">
                            <span className="inline-block text-[10px] font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-full uppercase tracking-widest mb-3">Invoice Draft</span>
                            <h4 className="text-lg font-bold text-gray-900 mb-1">{draft.title}</h4>
                            <p className="text-sm text-gray-500 font-medium">Last updated: <span className="font-semibold text-gray-700">{draft.updated}</span></p>
                          </div>
                          <div className="flex gap-3">
                            <button className="px-6 py-3 rounded-xl text-sm font-bold bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-md">Continue</button>
                            <button onClick={() => handleDeleteDraft(draft.id)} className="px-5 py-3 rounded-xl text-sm font-bold bg-red-50 text-red-600 hover:bg-red-100 transition-colors">Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* PARTY FP DRAFTS */}
                {fpDrafts.length > 0 && (
                  <div>
                    <div className="flex justify-between items-end border-b-2 border-gray-200 pb-3 mb-6">
                      <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">Party FP Drafts</h3>
                      <span className="text-xs font-bold bg-gray-200 text-gray-600 px-3 py-1 rounded-full">{fpDrafts.length}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-5">
                      {fpDrafts.map((draft) => (
                        <div key={draft.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-center gap-6">
                          <div className="flex-1 w-full">
                            <span className="inline-block text-[10px] font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-full uppercase tracking-widest mb-3">Party FP Draft</span>
                            <h4 className="text-lg font-bold text-gray-900 mb-1">{draft.title}</h4>
                            <p className="text-sm text-gray-500 font-medium">Last updated: <span className="font-semibold text-gray-700">{draft.updated}</span></p>
                          </div>
                          <div className="flex gap-3">
                            <button className="px-6 py-3 rounded-xl text-sm font-bold bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-md">Continue</button>
                            <button onClick={() => handleDeleteDraft(draft.id)} className="px-5 py-3 rounded-xl text-sm font-bold bg-red-50 text-red-600 hover:bg-red-100 transition-colors">Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}