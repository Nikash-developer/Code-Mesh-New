import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePharmacy } from '../context/PharmacyContext'

export default function Login(){
  const [id, setId] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const { pharmacies, setPharmacies } = usePharmacy()
  const navigate = useNavigate()

  const handleLogin = () => {
    const ph = pharmacies.find(p=> p.id === id)
    if(!ph || pin !== '1234'){
      setError('Invalid ID or PIN')
      setTimeout(()=> setError(''), 3000)
      return
    }
    // store selected pharmacy id in localStorage for demo
    localStorage.setItem('medconnect_pharmacy', id)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Pharmacy Login</h2>
        {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-3">{error}</div>}
        <input value={id} onChange={(e)=> setId(e.target.value)} placeholder="pharmacy1" className="w-full p-3 border rounded mb-3"/>
        <input value={pin} onChange={(e)=> setPin(e.target.value)} placeholder="PIN (1234)" className="w-full p-3 border rounded mb-3"/>
        <button onClick={handleLogin} className="w-full bg-green-500 text-white p-3 rounded">Login</button>
      </div>
    </div>
  )
}
