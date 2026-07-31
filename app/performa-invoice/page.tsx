'use client';
import { useState, useEffect } from 'react';

// Number to Indian Words Converter Function
function numberToWordsIndian(num: number): string {
  if (!num || num === 0) return '';
  
  const a = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function inWords(n: number): string {
    if (n < 20) return a[n];
    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? ' ' + a[n % 10] : '');
    if (n < 1000) return a[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + inWords(n % 100) : '');
    if (n < 100000) return inWords(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + inWords(n % 1000) : '');
    if (n < 10000000) return inWords(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 ? ' ' + inWords(n % 100000) : '');
    return inWords(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 ? ' ' + inWords(n % 10000000) : '');
  }

  return `Rs ${inWords(num)} Rupees Only`;
}

export default function PerformaInvoice() {
  // Retained: Invoice No (Updated Series), Date, and Description
  const [invoiceNo, setInvoiceNo] = useState('PER200');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('FIXED MEAL');
  
  // Cleared Fields
  const [eventDate, setEventDate] = useState('');
  const [billTo, setBillTo] = useState('');
  const [shipTo, setShipTo] = useState('');
  const [pax, setPax] = useState<number | ''>('');
  const [rate, setRate] = useState<number | ''>('');

  // Addons State
  const [addonName, setAddonName] = useState('Add-ons');
  const [addonAmount, setAddonAmount] = useState<number | ''>('');

  // Set Automatic Current Date
  useEffect(() => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    setDate(`${dd}/${mm}/${yyyy}`);
  }, []);

  // Auto Calculations
  const calculatedPax = Number(pax) || 0;
  const calculatedRate = Number(rate) || 0;
  
  const amount = calculatedPax * calculatedRate;
  const cgst = amount * 0.025; // 2.5%
  const sgst = amount * 0.025; // 2.5%
  const finalAddon = Number(addonAmount) || 0;
  const total = Math.round(amount + cgst + sgst + finalAddon);
  
  const amountInWords = total > 0 ? numberToWordsIndian(total) : '';

  // ----------------------------------------------------
  // SAVE TO ADMIN PANEL FUNCTION (LocalStorage Integration)
  // ----------------------------------------------------
  const handleSaveToAdmin = () => {
    // Local storage बाट पुरानो डाटा तान्ने
    const existingInvoices = JSON.parse(localStorage.getItem("juujuu_invoices") || "[]");

    // नयाँ डाटा बनाउने (बिलको गेस्टको नाम र टोटल अमाउन्ट सहित)
    const newInvoice = {
      id: Date.now(), // युनिक आइडीको लागि समय प्रयोग गरिएको
      title: `Proforma Invoice #${invoiceNo}`,
      date: date,
      guestName: billTo ? billTo.split('\n')[0] : "Unknown Guest", // Bill To को पहिलो लाइनलाई नाम मान्ने
      total: `₹${total}`
    };

    // पुरानो डाटामा नयाँ थपेर फेरि Local Storage मा सेभ गर्ने
    localStorage.setItem("juujuu_invoices", JSON.stringify([...existingInvoices, newInvoice]));
    alert("Proforma Invoice successfully saved to Admin Panel!");
  };

  // ----------------------------------------------------
  // SAVE AS DRAFT FUNCTION (LocalStorage Integration)
  // ----------------------------------------------------
  const handleSaveAsDraft = () => {
    const existingDrafts = JSON.parse(localStorage.getItem("juujuu_drafts") || "[]");

    const newDraft = {
      id: Date.now(),
      title: `Draft: Proforma Invoice #${invoiceNo}`,
      updated: new Date().toLocaleString(), // अहिलेको समय
      type: "invoice" // डाटा म्यानेज पेजमा 'Invoice Drafts' खण्डमा देखाउनको लागि
    };

    localStorage.setItem("juujuu_drafts", JSON.stringify([...existingDrafts, newDraft]));
    alert("Proforma Invoice saved as Draft!");
  };

  return (
    <>
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0.5cm;
          }
          body {
            -webkit-print-color-adjust: exact;
          }
          input[value=""]:not(:focus) {
            display: none;
          }
          .print-red-text {
            color: #dc2626 !important;
          }
        }
      `}</style>

      <div className="min-h-screen bg-gray-200 p-4 print:p-0 print:bg-white text-black text-sm">
        
        {/* FORM SECTION (Hidden on Print) */}
        <div className="max-w-[21cm] mx-auto bg-white p-6 rounded-lg shadow-md mb-6 print:hidden">
          <div className="flex justify-between items-center border-b pb-4 mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Proforma Invoice Generator</h2>
            <div className="flex gap-3">
              {/* थपिएका बटनहरू */}
              <button 
                onClick={handleSaveAsDraft}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 font-bold transition"
              >
                SAVE AS DRAFT
              </button>
              <button 
                onClick={handleSaveToAdmin}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-bold transition"
              >
                SAVE TO ADMIN PANEL
              </button>
              {/* पुरानो प्रिन्ट बटन */}
              <button 
                onClick={() => window.print()}
                className="bg-amber-800 text-white px-6 py-2 rounded-md hover:bg-amber-900 font-bold transition"
              >
                PRINT INVOICE
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="font-bold">Invoice No:</label>
              <input type="text" value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} className="w-full border p-1" placeholder="e.g. PER200" />
            </div>
            <div>
              <label className="font-bold">Date:</label>
              <input type="text" value={date} onChange={(e) => setDate(e.target.value)} className="w-full border p-1 bg-gray-100" />
            </div>
            <div>
              <label className="font-bold">Event Date:</label>
              <input type="text" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full border p-1" placeholder="e.g. 04 Jun 2026, Thu" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="font-bold">Bill To:</label>
              <textarea value={billTo} onChange={(e) => setBillTo(e.target.value)} className="w-full border p-1 h-20" placeholder="Enter billing details here..." />
            </div>
            <div>
              <label className="font-bold">Ship To:</label>
              <textarea value={shipTo} onChange={(e) => setShipTo(e.target.value)} className="w-full border p-1 h-20" placeholder="Enter shipping details here..." />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="font-bold">Description:</label>
              <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border p-1" />
            </div>
            <div>
              <label className="font-bold">No. of Pax:</label>
              <input type="number" value={pax} onChange={(e) => setPax(e.target.value === '' ? '' : Number(e.target.value))} className="w-full border p-1" placeholder="0" />
            </div>
            <div>
              <label className="font-bold">Rate/Person:</label>
              <input type="number" step="0.01" value={rate} onChange={(e) => setRate(e.target.value === '' ? '' : Number(e.target.value))} className="w-full border p-1" placeholder="0.00" />
            </div>
          </div>
        </div>

        {/* A4 INVOICE PRINTABLE AREA */}
        <div className="w-[21cm] min-h-[285mm] mx-auto bg-white shadow-lg print:shadow-none flex flex-col font-sans text-[11px] leading-snug text-black relative pb-4">
          
          <div className="flex-grow p-6 pb-2">
            
            {/* Header */}
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <img src="/JUU JUU.png" alt="Juu Juu" className="h-[78px] object-contain" />
                <div>
                  <h2 className="font-bold text-[13px] mb-0.5">AONE CAFE PRIVATE LTD.</h2>
                  <p>2ND FLOOR, UNIT NO.21B, IREO CITY,</p>
                  <p>SECTOR 59, GURUGRAM, HARYANA-122001</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <h2 className="text-lg font-bold underline mb-1">PROFORMA INVOICE</h2>
                <div className="grid grid-cols-[auto_auto] gap-x-2 text-left">
                  <span className="font-bold">Invoice No.:</span> <span>{invoiceNo}</span>
                  <span className="font-bold">Date:</span> <span>{date}</span>
                  <span className="font-bold">Event Date:</span> <span>{eventDate}</span>
                </div>
              </div>
            </div>

            <hr className="border-t-2 border-[#5c3a21] my-3" />

            {/* Company Details Box */}
            <div className="border border-black p-2 mb-3 grid grid-cols-2 gap-2">
              <div>
                <p className="font-bold underline mb-1">COMPANY DETAILS:</p>
                <p className="font-bold">JUU JUU (A UNIT OF AONE CAFÉ PRIVATE LIMITED)</p>
                <p>2ND FLOOR, UNIT NO.21B, GRAND HYATT VIEW, IREO CITY,</p>
                <p>SECTOR 59, GURUGRAM (HARYANA) PIN CODE:-122001</p>
                <p><span className="font-bold">GSTIN:</span> 06AAWCA9810D1ZI</p>
                <p><span className="font-bold">CONTACT NO:</span> 9870133477, 9870133977</p>
              </div>

              <div className="grid grid-cols-[110px_auto] content-end border border-black rounded-[8px] overflow-hidden">
                <span className="font-bold border-b border-r border-black p-1 bg-gray-50">PAN NO.:</span>
                <span className="border-b border-black p-1 bg-gray-50">AAWCA9810D</span>
                
                <span className="font-bold border-b border-r border-black p-1">GSTIN NO.</span>
                <span className="border-b border-black p-1">06AAWCA9810D1ZI</span>
                
                <span className="font-bold border-b border-r border-black p-1">Place of Supply</span>
                <span className="border-b border-black p-1">Haryana</span>
                
                <span className="font-bold border-r border-black p-1">Mode of Payment</span>
                <span className="p-1">Immediate</span>
              </div>
            </div>

            {/* Bill To & Ship To */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="border border-black p-2 min-h-[90px]">
                <p className="font-bold underline mb-1">BILL TO:</p>
                <p className="whitespace-pre-wrap">{billTo}</p>
              </div>
              <div className="border border-black p-2 min-h-[90px]">
                <p className="font-bold underline mb-1">SHIP TO:</p>
                <p className="whitespace-pre-wrap">{shipTo}</p>
              </div>
            </div>

            {/* Main Table */}
            <table className="w-full border-collapse border border-black mb-0">
              <colgroup>
                <col style={{ width: '8%' }} />
                <col style={{ width: '44%' }} />
                <col style={{ width: '15%' }} />
                <col style={{ width: '16%' }} />
                <col style={{ width: '17%' }} />
              </colgroup>
              <thead>
                <tr className="border-b border-black">
                  <th className="border-r border-black p-1 text-left">S.N.</th>
                  <th className="border-r border-black p-1 text-left">Description</th>
                  <th className="border-r border-black p-1 text-center">No. of Pax</th>
                  <th className="border-r border-black p-1 text-center">Rate/Person</th>
                  <th className="p-1 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="h-[120px] align-top">
                  <td className="border-r border-black p-1">1</td>
                  <td className="border-r border-black p-1">{description}</td>
                  <td className="border-r border-black p-1 text-center">{pax}</td>
                  <td className="border-r border-black p-1 text-center">{rate !== '' ? calculatedRate.toFixed(2) : ''}</td>
                  <td className="p-1 text-right">{amount > 0 ? amount.toFixed(2) : ''}</td>
                </tr>
              </tbody>
            </table>

            {/* Summary Section */}
            <table className="w-full border-collapse border-t-0 border border-black mb-2">
              <colgroup>
                <col style={{ width: '52%' }} />
                <col style={{ width: '48%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <td className="border-r border-black p-2 align-top">
                    <p className="font-bold underline mb-1">Amounts in words:</p>
                    <p className="mb-4">{amountInWords}</p>
                    
                    <div className="font-bold text-[11px] pt-2">
                      <p>AONE CAFE PRIVATE LIMITED</p>
                      <p>Bank A/c No.- 50200067329933</p>
                      <p>IFSC Code :- HDFC0000026</p>
                      <p>Bank Name:- HDFC BANK</p>
                    </div>
                  </td>

                  <td className="p-0 align-top">
                    <table className="w-full border-collapse">
                      <tbody>
                        <tr className="border-b border-black">
                          <td className="p-1.5 font-bold">Sub Total</td>
                          <td className="p-1.5 text-right">{amount > 0 ? amount.toFixed(2) : '0.00'}</td>
                        </tr>
                        <tr className="border-b border-black">
                          <td className="p-1.5 font-bold">CGST 2.5%</td>
                          <td className="p-1.5 text-right">{amount > 0 ? cgst.toFixed(2) : '0.00'}</td>
                        </tr>
                        <tr className="border-b border-black">
                          <td className="p-1.5 font-bold">SGST 2.5%</td>
                          <td className="p-1.5 text-right">{amount > 0 ? sgst.toFixed(2) : '0.00'}</td>
                        </tr>
                        
                        <tr className={`border-b border-black bg-yellow-50/50 print:bg-white ${!addonAmount && 'print:hidden'}`}>
                          <td className="p-1.5">
                            <input 
                              type="text" 
                              value={addonName} 
                              onChange={(e) => setAddonName(e.target.value)}
                              className="font-bold bg-transparent outline-none w-full print:border-none"
                              placeholder="Add-ons Name"
                            />
                          </td>
                          <td className="p-1.5 text-right">
                            <input 
                              type="number" 
                              value={addonAmount} 
                              onChange={(e) => setAddonAmount(e.target.value === '' ? '' : Number(e.target.value))}
                              className="bg-transparent outline-none w-full text-right print:border-none"
                              placeholder="0.00"
                            />
                          </td>
                        </tr>

                        <tr className="border-b border-black bg-[#e5e7eb] font-bold text-[12px]">
                          <td className="p-1.5">Total</td>
                          <td className="p-1.5 text-right">{total > 0 ? total : '0'}</td>
                        </tr>

                        <tr>
                          <td colSpan={2} className="p-2 text-center">
                            <div className="flex flex-col items-center relative my-1">
                              <p className="font-bold z-10 relative">For AONE CAFE PRIVATE LIMITED</p>
                              <img 
                                src="/STAMP SIGNATURE.png" 
                                alt="Authorised Stamp" 
                                className="w-[235px] object-contain -my-5 mix-blend-multiply opacity-95 relative z-0" 
                              />
                              <p className="font-bold z-10 relative bg-white/70 px-1 rounded">Authorised Signatory</p>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Disclaimer Note for Proforma Invoice */}
            <div className="text-center font-bold text-red-600 print-red-text text-[11px] border border-red-600 bg-red-50 p-1.5 rounded mb-1">
              * Note: This document is a Proforma Invoice and NOT a final Tax Invoice. It is issued for estimation and informational purposes only. *
            </div>

          </div>

          {/* Footer */}
          <div className="w-full bg-[#5c3a21] text-white text-center py-2.5 text-[11px] tracking-wide print:bg-[#5c3a21]">
            <p>For any queries regarding this invoice, please contact: +91 9870133477 or email us at juujuugurgaon@gmail.com</p>
          </div>
          
        </div>
      </div>
    </>
  );
}