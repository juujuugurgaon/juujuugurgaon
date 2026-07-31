"use client";

import React, { useState } from "react";

export default function GivePermissionPage() {
  const [email, setEmail] = useState("");
  const [accessLevel, setAccessLevel] = useState("admin");
  
  // Specific छान्दा खुल्ने चेकबक्सहरूको State
  const [permissions, setPermissions] = useState({
    invoice: false,
    coupon: false,
    coverCharges: false,
    partyFpMaker: false,
  });

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPermissions({
      ...permissions,
      [e.target.name]: e.target.checked,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter an email address.");
      return;
    }
    
    console.log({
      email,
      accessLevel,
      permissions: accessLevel === "specific" ? permissions : "All Allowed (Based on Level)",
    });

    alert(`Permission granted successfully to ${email} as ${accessLevel.toUpperCase()}`);
    
    // Reset Form
    setEmail("");
    setAccessLevel("admin");
    setPermissions({ invoice: false, coupon: false, coverCharges: false, partyFpMaker: false });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#120f0d] p-6 border-b-4 border-amber-600">
          <h2 className="text-2xl font-black text-white flex items-center gap-3">
            <span>🔒</span> User Access Management
          </h2>
          <p className="text-[#d4c3b3] text-sm mt-1">Assign roles and specific permissions to staff members.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          
          {/* 1. Email ID */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">User Email ID</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. manager@juujuu.com"
              className="w-full border border-gray-300 p-3 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-amber-600 focus:outline-none bg-gray-50"
              required
            />
          </div>

          {/* 2. Access Level Options */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-4">Select Access Level</label>
            <div className="space-y-3">
              
              {/* Admin Option */}
              <label className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition ${accessLevel === 'admin' ? 'border-amber-600 bg-amber-50' : 'border-gray-200 hover:border-amber-300'}`}>
                <input 
                  type="radio" 
                  name="accessLevel" 
                  value="admin" 
                  checked={accessLevel === 'admin'} 
                  onChange={(e) => setAccessLevel(e.target.value)}
                  className="mt-1 w-4 h-4 text-amber-600 focus:ring-amber-600"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-base">Admin</h4>
                  <p className="text-xs text-gray-500 font-medium mt-1">Full access to all modules, settings, permissions, and delete/modify capabilities.</p>
                </div>
              </label>

              {/* Manager Option (Updated rule) */}
              <label className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition ${accessLevel === 'manager' ? 'border-amber-600 bg-amber-50' : 'border-gray-200 hover:border-amber-300'}`}>
                <input 
                  type="radio" 
                  name="accessLevel" 
                  value="manager" 
                  checked={accessLevel === 'manager'} 
                  onChange={(e) => setAccessLevel(e.target.value)}
                  className="mt-1 w-4 h-4 text-amber-600 focus:ring-amber-600"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-base">Manager</h4>
                  <p className="text-xs text-gray-500 font-medium mt-1">Can create and draft all modules, but cannot delete or modify records.</p>
                </div>
              </label>

              {/* Specific Option */}
              <label className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition ${accessLevel === 'specific' ? 'border-amber-600 bg-amber-50' : 'border-gray-200 hover:border-amber-300'}`}>
                <input 
                  type="radio" 
                  name="accessLevel" 
                  value="specific" 
                  checked={accessLevel === 'specific'} 
                  onChange={(e) => setAccessLevel(e.target.value)}
                  className="mt-1 w-4 h-4 text-amber-600 focus:ring-amber-600"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-base">Specific Permission</h4>
                  <p className="text-xs text-gray-500 font-medium mt-1">Manually select which sections this user can access (no delete/modify access).</p>
                </div>
              </label>

            </div>
          </div>

          {/* 3. Specific Permissions Checkboxes */}
          {accessLevel === "specific" && (
            <div className="bg-gray-100 p-5 rounded-xl border border-gray-200 animate-fade-in">
              <label className="block text-sm font-bold text-gray-700 mb-3 border-b border-gray-300 pb-2">Select Modules</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="partyFpMaker" checked={permissions.partyFpMaker} onChange={handleCheckboxChange} className="w-4 h-4 text-amber-600 rounded" />
                  <span className="text-sm font-semibold text-gray-700">🎉 Party FP Maker</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="invoice" checked={permissions.invoice} onChange={handleCheckboxChange} className="w-4 h-4 text-amber-600 rounded" />
                  <span className="text-sm font-semibold text-gray-700">🧾 Invoice Generator</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="coupon" checked={permissions.coupon} onChange={handleCheckboxChange} className="w-4 h-4 text-amber-600 rounded" />
                  <span className="text-sm font-semibold text-gray-700">🎟️ Coupons</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="coverCharges" checked={permissions.coverCharges} onChange={handleCheckboxChange} className="w-4 h-4 text-amber-600 rounded" />
                  <span className="text-sm font-semibold text-gray-700">🚪 Cover Charges</span>
                </label>

              </div>
            </div>
          )}

          {/* Action Button */}
          <div className="pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="w-full bg-[#120f0d] hover:bg-amber-700 text-white font-bold py-3.5 rounded-xl shadow transition flex justify-center items-center gap-2 text-lg"
            >
              Grant Permission
            </button>
          </div>

        </form>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}} />
    </div>
  );
}