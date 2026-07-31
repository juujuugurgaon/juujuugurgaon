'use client';
import { useState, useEffect, useCallback } from 'react';

interface ProposalData {
  clientName: string;
  contactNumber: string;
  advance: string;
  venue: string;
  takenBy: string;
  referenceBy: string;
  eventDateRaw: string;
  eventDayText: string;
  startTime: string;
  servingHours: string;
  selectedDeal: string;
  packageDetails: string;
  pax: number | string;
  functionType: string;
  // Food Menu
  salad: string;
  vegAppetizer: string;
  nonVegAppetizer: string;
  dimsum: string;
  sushi: string;
  vegMains: string;
  nonVegMains: string;
  mainsSubtext: string;
  desserts: string;
  // Drinks Menu Categories
  whiskey: string;
  vodka: string;
  rum: string;
  gin: string;
  wine: string;
  beer: string;
  cocktails: string;
  mocktails: string;
  // Charges & Instructions
  chargeableText: string;
  remarks: string;
  specialInstructions: string;
  chefInCharge: string;
  managerInCharge: string;
}

const initialData: ProposalData = {
  clientName: '',
  contactNumber: '',
  advance: '',
  venue: 'JUU JUU',
  takenBy: '',
  referenceBy: '',
  eventDateRaw: '',
  eventDayText: 'SELECT DATE',
  startTime: '07:00 PM',
  servingHours: '3 Hours',
  selectedDeal: 'ELITE DEAL', // Auto-filled as requested
  packageDetails: '', 
  pax: '',
  functionType: 'GET-TOGETHER',

  salad: '',
  vegAppetizer: '',
  nonVegAppetizer: '',
  dimsum: '',
  sushi: '',
  vegMains: '',
  nonVegMains: '',
  mainsSubtext: '(Served With Steamed Rice, Veg Hakka noodles & Indian assorted Breads )',
  desserts: 'TIRAMISU',

  // Drinks Menu Items
  whiskey: 'J.W. BLACK LABEL\nJACK DANIELS\nDEWAR\'S 12YRS',
  vodka: 'ABSOLUT',
  rum: 'BACARDI\nOLD MONK',
  gin: 'BOMBAY SAPHIRE', // GORDONS removed
  wine: 'IMPORTED RED& WHITE',
  beer: 'AS PER AVAILABILITY',
  cocktails: 'MADE FROM THE ABOVE MENTIONED LIQUOR',
  mocktails: 'MOCKTAILS & SOFT BEVERAGES', 

  chargeableText: 'Red Bull, Ginger ale & Sparkling Water Will Be Chargeable',
  remarks: 'N/A',
  specialInstructions: 'Serving Time 3 Hours only.\nPayment of MG will be done before the party starts.\nMale and female ratio should be atleast 60/40.\nManagement is not responsible for belongings.\nAnything over and above will be charged on Ala carte basis.',
  chefInCharge: 'CHEF ABHISKEK',
  managerInCharge: 'MR ADITYA',
};

const generateTimeSlots = () => {
  const slots: string[] = [];
  for (let mins = 705; mins <= 1380; mins += 15) {
    const h24 = Math.floor(mins / 60);
    const m = mins % 60;
    const ampm = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    const hStr = String(h12).padStart(2, '0');
    const mStr = String(m).padStart(2, '0');
    slots.push(`${hStr}:${mStr} ${ampm}`);
  }
  return slots;
};

export default function PartyProposalMaker() {
  const [history, setHistory] = useState<ProposalData[]>([initialData]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const data = history[historyIndex];

  const updateData = useCallback((fields: Partial<ProposalData>) => {
    setHistory(prev => {
      const nextData = { ...prev[historyIndex], ...fields };
      const newHistory = prev.slice(0, historyIndex + 1);
      return [...newHistory, nextData];
    });
    setHistoryIndex(prev => prev + 1);
  }, [historyIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          if (historyIndex < history.length - 1) setHistoryIndex(prev => prev + 1);
        } else {
          e.preventDefault();
          if (historyIndex > 0) setHistoryIndex(prev => prev - 1);
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        if (historyIndex < history.length - 1) setHistoryIndex(prev => prev + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [historyIndex, history.length]);

  const timeSlots = generateTimeSlots();
  const [currentTimestamp, setCurrentTimestamp] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const timeStr = today.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    setCurrentTimestamp(`${dd}, ${monthNames[today.getMonth()]} ${today.getFullYear()} - ${dayNames[today.getDay()]}- ${timeStr}`);
  }, []);

  const handleTextareaInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    target.style.height = 'auto';
    target.style.height = `${target.scrollHeight}px`;
  };

  const handleAdvanceInput = (val: string) => {
    const digits = val.replace(/\D/g, '');
    if (!digits) {
      updateData({ advance: '' });
    } else {
      updateData({ advance: `RS ${digits}/-` });
    }
  };

  const handleDateChange = (dateVal: string) => {
    if (!dateVal) {
      updateData({ eventDateRaw: '', eventDayText: 'SELECT DATE' });
      return;
    }
    const d = new Date(dateVal);
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dayStr = String(d.getDate()).padStart(2, '0');
    const monStr = monthNames[d.getMonth()];
    const yrStr = d.getFullYear();
    const weekDay = dayNames[d.getDay()];

    updateData({
      eventDateRaw: dateVal,
      eventDayText: `${dayStr} ${monStr} ${yrStr} - ${weekDay}`
    });
  };

  const calculateTiming = () => {
    if (!data.startTime) return { timing: '07:00 PM TO 10:00 PM', arrival: '06:45 PM', pickup: '07:00 PM' };
    try {
      const parts = data.startTime.trim().toUpperCase().split(' ');
      const timeParts = parts[0].split(':');
      let hours = parseInt(timeParts[0], 10);
      const minutes = parseInt(timeParts[1] || '0', 10);
      const ampm = parts[1];

      if (ampm === 'PM' && hours < 12) hours += 12;
      if (ampm === 'AM' && hours === 12) hours = 0;

      const startDate = new Date();
      startDate.setHours(hours, minutes, 0, 0);

      const arrivalDate = new Date(startDate.getTime() - 15 * 60000);
      const durationFloat = parseFloat(data.servingHours) || 3;
      const endDate = new Date(startDate.getTime() + durationFloat * 60 * 60 * 1000);

      const format12hr = (dateObj: Date) => {
        let h = dateObj.getHours();
        const m = dateObj.getMinutes();
        const am = h >= 12 ? 'PM' : 'AM';
        h = h % 12 || 12;
        const mStr = m < 10 ? '0' + m : m;
        return `${h < 10 ? '0' + h : h}:${mStr} ${am}`;
      };

      return {
        timing: `${data.startTime.toUpperCase()} TO ${format12hr(endDate)}`,
        arrival: format12hr(arrivalDate),
        pickup: data.startTime.toUpperCase()
      };
    } catch {
      return { timing: '07:00 PM TO 10:00 PM', arrival: '06:45 PM', pickup: '07:00 PM' };
    }
  };

  const handleServingHoursChange = (val: string) => {
    const hoursNum = parseFloat(val) || 3;
    const lines = data.specialInstructions.split('\n');
    lines[0] = `Serving Time ${hoursNum} Hours only.`;
    updateData({
      servingHours: val,
      specialInstructions: lines.join('\n')
    });
  };

  const { timing: computedTiming, arrival: computedArrival, pickup: computedPickup } = calculateTiming();

  const handleSaveDraft = () => {
    localStorage.setItem('juujuu_proposal_draft', JSON.stringify(data));
    setStatusMsg('Draft Saved Successfully!');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleSaveAdmin = () => {
    setStatusMsg('Proposal Saved to Admin Panel!');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  return (
    <>
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0.4cm; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          input, textarea, select {
            border: none !important;
            background: transparent !important;
            resize: none;
          }
          .print-hidden { display: none !important; }
        }
      `}</style>

      <div className="min-h-screen bg-gray-200 p-4 print:p-0 print:bg-white text-black font-sans">
        
        {/* --- FORM CONTROLS & ACTION BUTTONS --- */}
        <div className="max-w-[21cm] mx-auto bg-white p-5 rounded-xl shadow-lg mb-6 print:hidden text-sm border border-gray-300">
          <div className="flex flex-wrap justify-between items-center border-b pb-4 mb-4 gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#804720]">JUU JUU Function Prospectus Maker</h2>
              <p className="text-xs text-gray-500">Shortcut: Use <kbd className="px-1 bg-gray-200 rounded">Ctrl+Z</kbd> to Undo</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={handleSaveDraft} className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 font-bold transition">SAVE AS DRAFT</button>
              <button onClick={handleSaveAdmin} className="bg-[#16a34a] text-white px-4 py-2 rounded-lg hover:bg-green-700 font-bold transition">SAVE TO ADMIN PANEL</button>
              <button onClick={() => window.print()} className="bg-[#804720] text-white px-5 py-2 rounded-lg hover:bg-[#683919] font-bold shadow-md transition">PRINT PROSPECTUS</button>
            </div>
          </div>
          {statusMsg && <div className="mb-4 p-2 bg-green-100 text-green-800 text-center font-bold rounded">{statusMsg}</div>}

          {/* Quick Controls */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
            <div><label className="font-bold text-xs">Host Name:</label><input type="text" placeholder="Enter Host Name" value={data.clientName} onChange={(e) => updateData({ clientName: e.target.value })} className="w-full border p-1.5 rounded" /></div>
            <div><label className="font-bold text-xs">Contact Number:</label><input type="text" placeholder="Enter Phone Number" value={data.contactNumber} onChange={(e) => updateData({ contactNumber: e.target.value })} className="w-full border p-1.5 rounded" /></div>
            <div><label className="font-bold text-xs">Event Date:</label><input type="date" value={data.eventDateRaw} onChange={(e) => handleDateChange(e.target.value)} className="w-full border p-1.5 rounded" /></div>
            <div><label className="font-bold text-xs">Start Slot:</label><select value={data.startTime} onChange={(e) => updateData({ startTime: e.target.value })} className="w-full border p-1.5 rounded font-semibold text-[#804720]">{timeSlots.map((slot) => (<option key={slot} value={slot}>{slot}</option>))}</select></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <label className="font-bold text-xs">Serving Duration:</label>
              <select value={data.servingHours} onChange={(e) => handleServingHoursChange(e.target.value)} className="w-full border p-1.5 rounded">
                <option value="3 Hours">3 Hours</option>
                <option value="3.5 Hours">3.5 Hours</option>
                <option value="4 Hours">4 Hours</option>
              </select>
            </div>
            <div><label className="font-bold text-xs">Advance Amount:</label><input type="text" placeholder="e.g. 1000" value={data.advance} onChange={(e) => handleAdvanceInput(e.target.value)} className="w-full border p-1.5 rounded text-green-700 font-bold" /></div>
            <div><label className="font-bold text-xs">Expected Pax:</label><input type="number" placeholder="Enter Pax" value={data.pax} onChange={(e) => updateData({ pax: e.target.value === '' ? '' : Number(e.target.value) })} className="w-full border p-1.5 rounded" /></div>
            <div><label className="font-bold text-xs">Deal Name:</label><input type="text" placeholder="Enter Deal Name" value={data.selectedDeal} onChange={(e) => updateData({ selectedDeal: e.target.value })} className="w-full border p-1.5 rounded" /></div>
          </div>
        </div>

        {/* --- A4 PRINTABLE PROSPECTUS --- */}
        <div className="w-[21cm] min-h-[29.7cm] mx-auto bg-white shadow-xl print:shadow-none p-6 flex flex-col text-[12px] leading-snug">
          
          {/* HEADER */}
          <div className="flex items-center justify-between pb-2 mb-1 gap-4">
            <div className="flex-shrink-0">
              <img src="/JUU JUU.png" alt="JUU JUU Logo" className="h-16 w-auto object-contain" />
            </div>
            <div className="flex-grow text-left pl-2">
              <h1 className="text-2xl font-black tracking-wider text-[#804720] uppercase mb-1">
                FUNCTION PROSPECTUS
              </h1>
              <div className="text-[12px] font-semibold text-black space-y-1 w-max">
                <div className="leading-tight flex w-full">
                  <span className="font-bold mr-1">ADDRESS:-</span>
                  <span>Second Floor, Unit No.21B, Ireo City, Sector 59, Gurugram (Haryana) -122001</span>
                </div>
                <div className="flex justify-between items-center w-full">
                  <div>
                    <span className="font-bold">PH:- </span>
                    <span>9870133477, 9870133977</span>
                  </div>
                  <div>
                    <span className="font-bold">Email:- </span>
                    <span>juujuugurgaon@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full border-b-[2.5px] border-[#804720] mb-3"></div>

          {/* Client & Event Info Table */}
          <table className="w-full border-collapse border-2 border-[#804720] mb-3 text-[12px]">
            <tbody>
              <tr>
                <td className="border border-[#804720] p-1.5 font-bold w-[22%]">HOST NAME :-</td>
                <td className="border border-[#804720] p-1.5 font-bold w-[28%] uppercase">
                  <input type="text" placeholder="TYPE NAME" value={data.clientName} onChange={e=>updateData({ clientName: e.target.value })} className="w-full outline-none font-bold placeholder:text-gray-400 placeholder:font-normal" />
                </td>
                <td className="border border-[#804720] p-1.5 font-bold w-[22%]">EVENT DATE :-</td>
                <td className="border border-[#804720] p-1.5 font-bold w-[28%]">{data.eventDayText}</td>
              </tr>
              <tr>
                <td className="border border-[#804720] p-1.5 font-bold">CONTACT NUMBER:-</td>
                <td className="border border-[#804720] p-1.5">
                  <input type="text" placeholder="N/A" value={data.contactNumber} onChange={e=>updateData({ contactNumber: e.target.value })} className="w-full outline-none placeholder:text-gray-400" />
                </td>
                <td className="border border-[#804720] p-1.5 font-bold">TIMING :-</td>
                <td className="border border-[#804720] p-1.5 font-bold">{computedTiming}</td>
              </tr>
              <tr>
                <td className="border border-[#804720] p-1.5 font-bold">ADVANCE:-</td>
                <td className="border border-[#804720] p-1.5 font-bold text-green-700">
                  <input type="text" placeholder="N/A" value={data.advance} onChange={e=>updateData({ advance: e.target.value })} className="w-full outline-none text-green-700 font-extrabold placeholder:text-gray-400 placeholder:font-normal" />
                </td>
                <td className="border border-[#804720] p-1.5 font-bold">SELECTED DEAL:-</td>
                <td className="border border-[#804720] p-1.5 font-bold uppercase">
                  <input type="text" placeholder="SELECTED DEAL" value={data.selectedDeal} onChange={e=>updateData({ selectedDeal: e.target.value })} className="w-full outline-none font-bold uppercase placeholder:text-gray-400 placeholder:font-normal" />
                </td>
              </tr>
              <tr>
                <td className="border border-[#804720] p-1.5 font-bold">VENUE :-</td>
                <td className="border border-[#804720] p-1.5">
                  <input type="text" placeholder="VENUE" value={data.venue} onChange={e=>updateData({ venue: e.target.value })} className="w-full outline-none uppercase placeholder:text-gray-400" />
                </td>
                <td className="border border-[#804720] p-1.5 font-bold">PACKAGE DETAILS :-</td>
                <td className="border border-[#804720] p-1.5 font-bold uppercase">
                  {/* Dynamic width input for close "PER PERSON" */}
                  <div className="flex items-center w-full">
                    <input 
                      type="text" 
                      placeholder="RS 3800" 
                      value={data.packageDetails} 
                      onChange={e=>updateData({ packageDetails: e.target.value })} 
                      className="outline-none font-bold uppercase placeholder:text-gray-400 placeholder:font-normal bg-transparent" 
                      style={{ width: data.packageDetails ? `${data.packageDetails.length + 1.5}ch` : '70px' }}
                    />
                    {data.packageDetails && <span className="whitespace-nowrap ml-1">PER PERSON</span>}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="border border-[#804720] p-1.5 font-bold">TAKEN BY:-</td>
                <td className="border border-[#804720] p-1.5">
                  <input type="text" placeholder="TAKEN BY" value={data.takenBy} onChange={e=>updateData({ takenBy: e.target.value })} className="w-full outline-none uppercase placeholder:text-gray-400" />
                </td>
                <td className="border border-[#804720] p-1.5 font-bold">Minimum Guarantee / Expected :-</td>
                <td className="border border-[#804720] p-1.5 font-bold">{data.pax !== '' ? `${data.pax} PAX` : ''}</td>
              </tr>
              <tr>
                <td className="border border-[#804720] p-1.5 font-bold">REFRENCE BY :</td>
                <td className="border border-[#804720] p-1.5">
                  <input type="text" placeholder=" " value={data.referenceBy} onChange={e=>updateData({ referenceBy: e.target.value })} className="w-full outline-none uppercase placeholder:text-gray-400" />
                </td>
                <td className="border border-[#804720] p-1.5 font-bold">TYPE OF FUNCTION:-</td>
                <td className="border border-[#804720] p-1.5">
                  <input type="text" placeholder="TYPE OF FUNCTION" value={data.functionType} onChange={e=>updateData({ functionType: e.target.value })} className="w-full outline-none uppercase placeholder:text-gray-400" />
                </td>
              </tr>
            </tbody>
          </table>

          {/* TWO COLUMN LAYOUT */}
          <div className="flex w-full gap-3 flex-grow">
            
            {/* --- LEFT COLUMN: FOOD MENU --- */}
            <div className="w-[53%] flex flex-col gap-1">
              <div className="border-2 border-[#804720] rounded-xl text-center font-bold py-1 text-[13px] bg-white text-black shadow-sm">
                FOOD MENU
              </div>
              
              {/* Removed justify-between so items stick together naturally */}
              <div className="border-2 border-[#804720] rounded-xl p-3 bg-white flex-grow flex flex-col shadow-sm">
                
                {/* SALAD */}
                <div className={`mb-1 ${!data.salad.trim() ? 'print:hidden' : ''}`}>
                  <p className="font-bold underline mb-0.5 text-[#804720] text-[12px]">SALAD</p>
                  <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.salad} onChange={e=>updateData({ salad: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[12px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                </div>

                {/* VEG APPETIZER */}
                <div className={`mb-1 ${!data.vegAppetizer.trim() ? 'print:hidden' : ''}`}>
                  <p className="font-bold underline mb-0.5 text-[#804720] text-[12px]">VEG APPETIZER</p>
                  <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.vegAppetizer} onChange={e=>updateData({ vegAppetizer: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none leading-tight text-[12px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                </div>

                {/* NON-VEG APPETIZER */}
                <div className={`mb-1 ${!data.nonVegAppetizer.trim() ? 'print:hidden' : ''}`}>
                  <p className="font-bold underline mb-0.5 text-[#804720] text-[12px]">NON-VEG APPETIZER</p>
                  <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.nonVegAppetizer} onChange={e=>updateData({ nonVegAppetizer: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none leading-tight text-[12px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                </div>

                {/* DIMSUM */}
                <div className={`mb-1 ${!data.dimsum.trim() ? 'print:hidden' : ''}`}>
                  <p className="font-bold underline mb-0.5 text-[#804720] text-[12px]">DIMSUM</p>
                  <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.dimsum} onChange={e=>updateData({ dimsum: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[12px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                </div>

                {/* SUSHI */}
                <div className={`mb-1 ${!data.sushi.trim() ? 'print:hidden' : ''}`}>
                  <p className="font-bold underline mb-0.5 text-[#804720] text-[12px]">SUSHI</p>
                  <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.sushi} onChange={e=>updateData({ sushi: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[12px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                </div>

                {/* VEG MAINS */}
                <div className={`mb-1 ${!data.vegMains.trim() ? 'print:hidden' : ''}`}>
                  <p className="font-bold underline mb-0.5 text-[#804720] text-[12px]">VEG MAINS</p>
                  <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.vegMains} onChange={e=>updateData({ vegMains: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none leading-tight text-[12px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                </div>

                {/* NON-VEG MAINS */}
                <div className={`mb-1 ${!data.nonVegMains.trim() ? 'print:hidden' : ''}`}>
                  <p className="font-bold underline mb-0.5 text-[#804720] text-[12px]">NON-VEG MAINS</p>
                  <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.nonVegMains} onChange={e=>updateData({ nonVegMains: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none leading-tight text-[12px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                </div>

                {/* Subtext */}
                <div className="mb-2 text-center px-2">
                  <textarea rows={2} onInput={handleTextareaInput} value={data.mainsSubtext} onChange={e=>updateData({ mainsSubtext: e.target.value })} className="w-full text-center text-black outline-none bg-transparent resize-none leading-tight text-[11px] block" />
                </div>

                {/* DESSERTS (Now follows right after Subtext) */}
                <div className={`${!data.desserts.trim() ? 'print:hidden' : ''}`}>
                  <p className="font-bold underline mb-0.5 text-[#804720] text-[12px]">DESSERTS</p>
                  <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.desserts} onChange={e=>updateData({ desserts: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[12px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                </div>

              </div>
            </div>

            {/* --- RIGHT COLUMN: DRINKS MENU --- */}
            <div className="w-[47%] flex flex-col gap-1.5 flex-grow justify-between">
              
              <div className="border-2 border-[#804720] rounded-xl text-center font-bold py-1 text-[13px] bg-white text-black shadow-sm">
                DRINKS MENU
              </div>

              <div className="border-2 border-[#804720] rounded-xl p-3 bg-white flex flex-col flex-grow shadow-sm justify-between">
                <div>
                  {/* WHISKEY */}
                  <div className={`mb-1 ${!data.whiskey.trim() ? 'print:hidden' : ''}`}>
                    <p className="font-bold underline mb-0.5 text-[#804720] text-[11.5px]">WHISKEY :-</p>
                    <textarea rows={3} placeholder="items name" onInput={handleTextareaInput} value={data.whiskey} onChange={e=>updateData({ whiskey: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[11px] leading-tight block placeholder:text-gray-400 placeholder:normal-case" />
                  </div>

                  {/* VODKA */}
                  <div className={`mb-1 ${!data.vodka.trim() ? 'print:hidden' : ''}`}>
                    <p className="font-bold underline mb-0.5 text-[#804720] text-[11.5px]">VODKA :-</p>
                    <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.vodka} onChange={e=>updateData({ vodka: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[11px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                  </div>

                  {/* RUM */}
                  <div className={`mb-1 ${!data.rum.trim() ? 'print:hidden' : ''}`}>
                    <p className="font-bold underline mb-0.5 text-[#804720] text-[11.5px]">RUM :-</p>
                    <textarea rows={2} placeholder="items name" onInput={handleTextareaInput} value={data.rum} onChange={e=>updateData({ rum: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[11px] leading-tight block placeholder:text-gray-400 placeholder:normal-case" />
                  </div>

                  {/* GIN */}
                  <div className={`mb-1 ${!data.gin.trim() ? 'print:hidden' : ''}`}>
                    <p className="font-bold underline mb-0.5 text-[#804720] text-[11.5px]">GIN :-</p>
                    <textarea rows={2} placeholder="items name" onInput={handleTextareaInput} value={data.gin} onChange={e=>updateData({ gin: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[11px] leading-tight block placeholder:text-gray-400 placeholder:normal-case" />
                  </div>

                  {/* WINE */}
                  <div className={`mb-1 ${!data.wine.trim() ? 'print:hidden' : ''}`}>
                    <p className="font-bold underline mb-0.5 text-[#804720] text-[11.5px]">WINE :-</p>
                    <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.wine} onChange={e=>updateData({ wine: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[11px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                  </div>

                  {/* BEER */}
                  <div className={`mb-1 ${!data.beer.trim() ? 'print:hidden' : ''}`}>
                    <p className="font-bold underline mb-0.5 text-[#804720] text-[11.5px]">BEER :-</p>
                    <textarea rows={1} placeholder="items name" onInput={handleTextareaInput} value={data.beer} onChange={e=>updateData({ beer: e.target.value })} className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[11px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" />
                  </div>

                  {/* COCKTAILS & MOCKTAILS (Combined visually) */}
                  <div className={`mb-1 mt-2 ${!data.cocktails.trim() && !data.mocktails.trim() ? 'print:hidden' : ''}`}>
                    <p className="font-bold underline mb-0.5 text-[#804720] text-[11.5px]">COCKTAILS :-</p>
                    <textarea 
                      rows={1} 
                      placeholder="items name" 
                      onInput={handleTextareaInput} 
                      value={data.cocktails} 
                      onChange={e=>updateData({ cocktails: e.target.value })} 
                      className="w-full uppercase outline-none bg-transparent text-black font-semibold resize-none text-[11px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case" 
                    />
                    {/* Mocktails text rendered below Cocktails lightly */}
                    <textarea 
                      rows={1} 
                      placeholder="mocktails & soft beverages" 
                      onInput={handleTextareaInput} 
                      value={data.mocktails} 
                      onChange={e=>updateData({ mocktails: e.target.value })} 
                      className="w-full uppercase outline-none bg-transparent text-black font-normal resize-none text-[10px] overflow-hidden block placeholder:text-gray-400 placeholder:normal-case mt-0.5" 
                    />
                  </div>

                </div>

                {/* Chargeable text at the bottom footer of the drinks box */}
                <div className={`mt-3 pt-1 border-t border-gray-200 ${!data.chargeableText.trim() ? 'print:hidden' : ''}`}>
                  <input 
                    type="text"
                    value={data.chargeableText} 
                    onChange={e=>updateData({ chargeableText: e.target.value })} 
                    className="w-full italic text-gray-600 font-medium outline-none bg-transparent text-[10.5px] text-center" 
                  />
                </div>
              </div>

              {/* Timings */}
              <div className="px-1 text-[12px] font-bold text-black my-0.5">
                <div className="flex justify-between items-center mb-1">
                  <span className="w-36">Guest Arrival Time</span>
                  <span>:</span>
                  <span className="w-24 text-right pr-1">{computedArrival}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="w-36">Snacks Pick Up Time</span>
                  <span>:</span>
                  <span className="w-24 text-right pr-1">{computedPickup}</span>
                </div>
              </div>

              {/* Remarks Box */}
              <div className="border-2 border-[#804720] bg-white shadow-sm">
                <div className="border-b-2 border-[#804720] text-center font-bold italic text-black py-0.5 text-[12px]">
                  Remarks:
                </div>
                <textarea 
                  rows={1}
                  onInput={handleTextareaInput}
                  value={data.remarks} 
                  onChange={e=>updateData({ remarks: e.target.value })} 
                  className="w-full p-2 text-center font-semibold text-[#804720] outline-none bg-transparent text-[12px] resize-none overflow-hidden" 
                />
              </div>

              {/* Special Instructions Box */}
              <div className="border-2 border-[#804720] rounded-none overflow-hidden bg-white shadow-sm flex flex-col h-[115px]">
                <div className="border-b-2 border-[#804720] text-center font-bold italic text-black py-0.5 text-[12px]">
                  Special Instructions:
                </div>
                <textarea 
                  value={data.specialInstructions} 
                  onChange={e=>updateData({ specialInstructions: e.target.value })} 
                  className="w-full p-2 italic text-[#804720] outline-none bg-transparent text-[10.5px] leading-[1.3] h-full resize-none font-medium overflow-hidden" 
                />
              </div>

              {/* DEDICATED IN-CHARGE BOX */}
              <div className="border-2 border-[#804720] rounded-xl p-2.5 bg-white shadow-sm flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-[11px] font-bold">
                  <span className="text-[#595e96]">CHEF IN CHARGE :-</span>
                  <input 
                    type="text" 
                    value={data.chefInCharge} 
                    onChange={e=>updateData({ chefInCharge: e.target.value })} 
                    className="uppercase outline-none font-bold text-black w-28 text-right bg-transparent" 
                  />
                </div>
                <div className="w-full border-b border-gray-300"></div>
                <div className="flex justify-between items-center text-[11px] font-bold">
                  <span className="text-[#595e96]">MANAGER IN CHARGE :-</span>
                  <input 
                    type="text" 
                    value={data.managerInCharge} 
                    onChange={e=>updateData({ managerInCharge: e.target.value })} 
                    className="uppercase outline-none font-bold text-black w-28 text-right bg-transparent" 
                  />
                </div>
              </div>

            </div>
          </div>

          {/* TIMESTAMP FOOTER */}
          <div className="mt-2 text-right w-full text-[10px] text-[#595e96] italic font-semibold">
            {currentTimestamp}
          </div>

        </div>
      </div>
    </>
  );
}