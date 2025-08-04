// src/dashboard/Settings.jsx
import React, { useState } from 'react';
import { FileText, FileSpreadsheet, LogOut, Trash2, Eye, EyeOff, X } from 'lucide-react';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';

const Settings = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const passwordStrength = (pass) => {
    if (pass.length >= 8 && /[A-Z]/.test(pass) && /\d/.test(pass)) return 'Strong';
    if (pass.length >= 6) return 'Medium';
    return 'Weak';
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (passwordStrength(newPassword) === 'Weak') {
      toast.error('Password is too weak');
      return;
    }
    toast.success('Password updated');
  };

  const handleExport = (format) => {
    const logs = [
      { date: '01-Jul', symptoms: ['Headache', 'Fatigue'] },
      { date: '02-Jul', symptoms: ['Cough', 'Sore throat'] },
      { date: '03-Jul', symptoms: ['Nausea'] },
    ];

    if (format === 'PDF') {
      const doc = new jsPDF();
      doc.setFontSize(16);
      doc.text('SympTrack AI Export', 10, 15);
      doc.setFontSize(12);
      doc.text('User: demo.user@example.com', 10, 25);
      doc.text('Date: ' + new Date().toLocaleString(), 10, 35);

      let y = 50;
      logs.forEach((entry) => {
        doc.text(`${entry.date}: ${entry.symptoms.join(', ')}`, 10, y);
        y += 10;
      });

      doc.save('symptrack_export.pdf');
    } else if (format === 'CSV') {
      const rows = [['Date', 'Symptoms']];
      logs.forEach(entry => {
        rows.push([entry.date, entry.symptoms.join('; ')]);
      });
      const csvContent = rows.map(e => e.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'symptrack_export.csv';
      link.click();
    }

    toast.success(`Data exported as ${format}`);
  };

  const handleLogoutSession = (device) => {
    toast.success(`Logged out from ${device}`);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen relative">
      <h2 className="text-4xl font-bold text-teal-700 mb-6">Settings</h2>

      {/* Deactivate Modal */}
      {showDeactivateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
<div className="bg-white shadow-md rounded-lg p-4 text-sm max-w-md">            <button className="absolute top-2 right-2 text-gray-400 hover:text-black" onClick={() => setShowDeactivateModal(false)}><X /></button>
            <h3 className="text-lg font-semibold mb-3">Deactivate Account?</h3>
            <p className="text-sm text-gray-600 mb-4">You can reactivate later by logging in again.</p>
            <div className="flex justify-end space-x-2">
              <button onClick={() => setShowDeactivateModal(false)} className="px-4 py-2 rounded-md border">Cancel</button>
              <button onClick={() => { setShowDeactivateModal(false); toast.success('Account deactivated'); }} className="px-4 py-2 bg-teal-600 text-white rounded-md">Confirm</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
<div className="bg-white shadow-md rounded-lg p-4 text-sm max-w-md">            <button className="absolute top-2 right-2 text-gray-400 hover:text-black" onClick={() => setShowDeleteModal(false)}><X /></button>
            <h3 className="text-lg font-semibold mb-3 text-red-600">Delete Account Permanently?</h3>
            <p className="text-sm text-gray-600 mb-4">This will erase all your data. This action is irreversible.</p>
            <div className="flex justify-end space-x-2">
              <button onClick={() => setShowDeleteModal(false)} className="px-4 py-2 rounded-md border">Cancel</button>
              <button onClick={() => { setShowDeleteModal(false); toast.success('Account deleted'); }} className="px-4 py-2 bg-red-600 text-white rounded-md">Delete</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Password Update */}
<div className="bg-white shadow-md rounded-lg p-4 text-sm max-w-md">          <h3 className="text-lg font-semibold text-teal-600 mb-4">Password Update</h3>
          <form className="space-y-4" onSubmit={handlePasswordUpdate}>
<input
  type={showPassword ? 'text' : 'password'}
  placeholder="Enter Current Password"
  value={currentPassword}
  onChange={(e) => setCurrentPassword(e.target.value)}
  autoComplete="new-password"
  name="currentPassword"
  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
/>
            <input type={showPassword ? 'text' : 'password'} placeholder="Enter New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full p-2 border rounded-md" />
            <div className="flex justify-between text-sm text-gray-600">
              <span>Password Strength: {passwordStrength(newPassword)}</span>
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-teal-600">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <input type={showPassword ? 'text' : 'password'} placeholder="Confirm New Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full p-2 border rounded-md" />
            <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded-md w-full">Update</button>
          </form>
        </div>

        {/* Data Export */}
<div className="bg-white shadow-md rounded-lg p-4 text-sm max-w-md">          <h3 className="text-lg font-semibold text-teal-600 mb-4">Data Export</h3>
          <div className="space-y-4">
            <button onClick={() => handleExport('PDF')} className="flex items-center justify-between w-full px-4 py-2 border rounded-md hover:bg-gray-50">
              <span>As PDF</span>
              <FileText className="text-black" size={20} />
            </button>
            <button onClick={() => handleExport('CSV')} className="flex items-center justify-between w-full px-4 py-2 border rounded-md hover:bg-gray-50">
              <span>As CSV</span>
              <FileSpreadsheet className="text-black" size={20} />
            </button>
          </div>
        </div>

        {/* Account Deletion */}
<div className="bg-white shadow-md rounded-lg p-4 text-sm max-w-md">          <h3 className="text-lg font-semibold text-teal-600 mb-4">Account Deletion</h3>
          <div className="space-y-4">
            <button onClick={() => setShowDeactivateModal(true)} className="w-full px-4 py-2 border border-teal-600 text-teal-600 rounded-md hover:bg-teal-50">
              Deactivate Account
            </button>
            <button onClick={() => setShowDeleteModal(true)} className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center justify-center">
              <Trash2 size={18} className="mr-2" /> Delete Account
            </button>
          </div>
        </div>

        {/* Active Sessions */}
<div className="bg-white shadow-md rounded-lg p-4 text-sm max-w-md">          <h3 className="text-lg font-semibold text-teal-600 mb-4">Active Sessions</h3>
          <div className="space-y-3">
            {['Chrome - Lenovo 8000', 'Firefox - Windows 11'].map(device => (
              <div key={device} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{device.split(' - ')[0]}</p>
                  <p className="text-sm text-gray-500">{device.split(' - ')[1]}</p>
                </div>
                <button onClick={() => handleLogoutSession(device)} className="text-red-600 flex items-center hover:underline">
                  <LogOut size={16} className="mr-1" /> Logout
                </button>
              </div>
            ))}
            <button onClick={() => handleLogoutSession('All Devices')} className="w-full mt-4 px-4 py-2 border border-teal-600 text-teal-600 rounded-md hover:bg-teal-50">
              End All Sessions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
