import React, { createContext, useContext, useState, useEffect } from 'react'
import mockPharmacies from '../data/pharmacies'
export const PharmacyContext = createContext()

export const usePharmacy = () => useContext(PharmacyContext)

export const PharmacyProvider = ({ children }) => {
  const [pharmacies, setPharmacies] = useState([])
  const [userLocation, setUserLocation] = useState(null)
  const [toast, setToast] = useState({ show:false, message:'', type:'' })

  useEffect(()=> {
    setPharmacies(mockPharmacies)
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition((pos)=>{
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude })
      }, ()=> {
        setUserLocation({ lat: 19.0760, lng: 72.8777 })
      })
    } else {
      setUserLocation({ lat: 19.0760, lng: 72.8777 })
    }
  },[])

  const showToast = (message, type='info') => {
    setToast({ show:true, message, type })
    setTimeout(()=> setToast({ show:false, message:'', type:'' }), 3000)
  }

  return (
    <PharmacyContext.Provider value={{ pharmacies, setPharmacies, userLocation, toast, showToast }}>
      {children}
    </PharmacyContext.Provider>
  )
}
