import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

const MyProfile = () => {

  const { userProfile, updateUserProfile } = useContext(AppContext);

  // local editable copy
  const [userData, setUserData] = useState(userProfile);

  const [isEdit, setIsEdit] = useState(false);

  // Keep local state in sync if context changes
  useEffect(() => {
    setUserData(userProfile);
  }, [userProfile]);

  // Save profile changes
  const handleSave = () => {
    updateUserProfile(userData);  // update global context
    setIsEdit(false);
  };

  return (
    <div className='flex flex-col gap-2 max-w-lg text-sm'>
      
      <img className='w-36 rounded' src={userData.image || assets.profile_pic} alt="" />

      {/* NAME */}
      {isEdit ? (
        <input
          className='bg-gray-300 text-3xl font-medium mt-4 max-w-60'
          type="text"
          value={userData.name}
          onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
        />
      ) : (
        <p className='font-medium text-3xl mt-4 text-neutral-800'>{userData.name || "Your Name"}</p>
      )}

      <hr className='bg-zinc-400 h-[1px] border-none' />

      {/* CONTACT INFO */}
      <div>
        <p className='text-neutral-500 mt-3 underline'>CONTACT INFORMATION</p>

        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          
          {/* EMAIL */}
          <p className='font-medium'>Email id:</p>
          <p className='text-blue-500'>{userData.email || "not provided"}</p>

          {/* PHONE */}
          <p className='font-medium'>Phone:</p>
          {isEdit ? (
            <input
              className='bg-gray-300 max-w-52'
              type="text"
              value={userData.phone}
              onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
            />
          ) : (
            <p className='text-blue-400'>{userData.phone || "not provided"}</p>
          )}

          {/* ADDRESS */}
          <p className='font-medium'>Address:</p>
          {isEdit ? (
            <div>
              <input
                className='bg-gray-200 w-full mb-1'
                type="text"
                placeholder="Address line 1"
                value={userData.address.line1}
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value }
                  }))
                }
              />
              <input
                className='bg-gray-200 w-full'
                type="text"
                placeholder="Address line 2"
                value={userData.address.line2}
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value }
                  }))
                }
              />
            </div>
          ) : (
            <p className='text-gray-500'>
              {userData.address.line1 || "—"} <br />
              {userData.address.line2 || ""}
            </p>
          )}

        </div>
      </div>

      {/* BASIC INFO */}
      <div>
        <p className='text-neutral-500 mt-3 underline'>BASIC INFORMATION</p>

        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          
          {/* GENDER */}
          <p className='font-medium'>Gender:</p>
          {isEdit ? (
            <select
              className='max-w-20 bg-gray-300'
              value={userData.gender}
              onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
            >
              <option value="">--</option>
              <option value="Male">male</option>
              <option value="Female">female</option>
            </select>
          ) : (
            <p className='text-gray-400'>{userData.gender || "not set"}</p>
          )}

          {/* DOB */}
          <p className='font-medium'>Birthday:</p>
          {isEdit ? (
            <input
              className='max-w-28 bg-gray-300'
              type="date"
              value={userData.dob}
              onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))}
            />
          ) : (
            <p className='text-gray-400'>{userData.dob || "not set"}</p>
          )}

        </div>
      </div>

      {/* SAVE / EDIT BUTTON */}
      <div className='mt-10'>
        {isEdit ? (
          <button
            className='border border-primary px-8 py-2 rounded-full cursor-pointer hover:bg-primary hover:text-white transition-all'
            onClick={handleSave}
          >
            Save information
          </button>
        ) : (
          <button
            className='border border-primary px-8 py-2 rounded-full cursor-pointer hover:bg-primary hover:text-white transition-all'
            onClick={() => setIsEdit(true)}
          >
            Edit
          </button>
        )}
      </div>

    </div>
  );
};

export default MyProfile;
