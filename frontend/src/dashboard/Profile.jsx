import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaMapMarkerAlt, FaUserEdit } from 'react-icons/fa';

export default function Profile() {
  const { user } = useAuth(); // Firebase UID, displayName, etc.

  // Dummy data for now
  const [profile, setProfile] = useState({
    fullName: 'Riya Tiwari',
    username: 'riya21geeta',
    dob: '2000-02-27',
    gender: 'Female',
    email: 'riya@example.com',
    location: 'China',
    bio: '',
    photoURL: '', // You can show user.photoURL here if available
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // TODO: Upload to Firebase Storage or backend
      console.log('Uploading file:', file);
    }
  };

  return (
    <div className="min-h-screen bg-teal-100 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-teal-700 mb-6">Account Details</h2>

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile Image */}
          <div className="flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
              {profile.photoURL ? (
                <img src={profile.photoURL} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-400 text-5xl">👤</span>
              )}
            </div>
            <label className="mt-3 text-sm font-semibold text-teal-700 cursor-pointer">
              Upload New Pic
              <input type="file" className="hidden" onChange={handleImageUpload} />
            </label>
            <p className="text-sm mt-1 text-gray-600">{profile.fullName}</p>
          </div>

          {/* Details */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">First Name:</label>
              <p className="font-medium text-gray-800">Riya</p>
            </div>
            <div>
              <label className="text-sm text-gray-600">Last Name:</label>
              <p className="font-medium text-gray-800">Tiwari</p>
            </div>
            <div>
              <label className="text-sm text-gray-600">Username:</label>
              <p className="font-medium text-gray-800">{profile.username}</p>
            </div>
            <div>
              <label className="text-sm text-gray-600">Date of Birth:</label>
              <p className="font-medium text-gray-800">{profile.dob}</p>
            </div>
            <div>
              <label className="text-sm text-gray-600">Gender:</label>
              <p className="font-medium text-gray-800">{profile.gender}</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-6 border-t border-gray-200" />

        {/* Email & Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-600">Email:</label>
            <p className="font-medium text-gray-800">{profile.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-teal-600" />
            <span className="text-sm text-gray-800">{profile.location}</span>
          </div>
        </div>

        {/* Bio Section */}
        <div className="mt-6">
          <label className="flex items-center gap-2 text-sm font-semibold text-teal-700 mb-1">
            <FaUserEdit /> Bio:
          </label>
          <textarea
            rows="3"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Enter something about yourself..."
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
