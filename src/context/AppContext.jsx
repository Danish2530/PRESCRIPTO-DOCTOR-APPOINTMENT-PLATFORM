import { createContext, useEffect, useState } from "react";
import { doctors } from "../assets/assets"; // your existing doctors data

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  // 1. Doctors data & currency (already existed in your project)
  const currencySymbol = "$"; // change if needed

  // 2. User Profile stored in Context
  const [userProfile, setUserProfile] = useState({
    name: "Sam",
    phone: "987654321",
    email: "sam@gmail.com",
    gender: "Male",
    dob: "2000-01-01",
    address: {
      line1: "Wall Street",
      line2: "Washington",
    },
    image:{}
  });

  // 3. Load user profile from localStorage when App loads
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
  }, []);

  // 4. Save profile to localStorage whenever updated
  useEffect(() => {
    if (userProfile && userProfile.name) {
      localStorage.setItem("userProfile", JSON.stringify(userProfile));
    }
  }, [userProfile]);

  // 5. Function to update user profile from anywhere
  const updateUserProfile = (newData) => {
    setUserProfile((prev) => ({ ...prev, ...newData }));
  };

  // Context value
  const value = {
    doctors,
    currencySymbol,
    userProfile,
    setUserProfile,
    updateUserProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;


