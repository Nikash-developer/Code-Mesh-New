import React, { useEffect, useState } from 'react'
import { usePharmacy } from '../context/PharmacyContext'
import { useNavigate } from 'react-router-dom'

export default function Dashboard(){
  const { pharmacies, setPharmacies, showToast } = usePharmacy()
  const [data, setData] = useState(null)
  const [newMed, setNewMed] = useState({ name:'', quantity:'', price:'' })
  const navigate = useNavigate()

  useEffect(()=> {
    const id = localStorage.getItem('medconnect_pharmacy')
    if(!id){ navigate('/login'); return }
    const ph = pharmacies.find(p => p.id === id)
    setData(ph ? {...ph} : null)
  }, [pharmacies, navigate])

  if(!data) return <div className="p-8">Loading...</div>

  const handleAdd = () => {
    if(!newMed.name || !newMed.quantity || !newMed.price){ showToast('Fill all fields','error'); return }
    const updated = {...data}
    updated.medicines[newMed.name] = { quantity: parseInt(newMed.quantity), price: parseInt(newMed.price) }
    setData(updated)
    setPharmacies(prev => prev.map(p => p.id === data.id ? updated : p))
    setNewMed({ name:'', quantity:'', price:'' })
    showToast('Medicine added','success')
  }

  const handleRemove = (name) => {
    const updated = {...data}
    delete updated.medicines[name]
    setData(updated)
    setPharmacies(prev => prev.map(p => p.id === data.id ? updated : p))
    showToast('Medicine removed','success')
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white p-6 rounded-3xl shadow mb-6">
        <h1 className="text-2xl font-bold">{data.name}</h1>
        <p className="text-gray-600">{data.phone}</p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow mb-6">
        <h2 className="font-bold mb-4">Add Medicine</h2>
        <div className="grid md:grid-cols-4 gap-3">
          <input value={newMed.name} onChange={(e)=> setNewMed({...newMed, name: e.target.value})} placeholder="Name" className="p-2 border rounded"/>
          <input value={newMed.quantity} onChange={(e)=> setNewMed({...newMed, quantity: e.target.value})} placeholder="Quantity" className="p-2 border rounded"/>
          <input value={newMed.price} onChange={(e)=> setNewMed({...newMed, price: e.target.value})} placeholder="Price" className="p-2 border rounded"/>
          <button onClick={handleAdd} className="bg-green-500 text-white p-2 rounded">Add</button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow">
        <h2 className="font-bold mb-4">Inventory</h2>
        <table className="w-full">
          <thead><tr className="text-left"><th>Medicine</th><th>Qty</th><th>Price</th><th>Action</th></tr></thead>
          <tbody>
            {Object.entries(data.medicines).map(([name, d]) => (
              <tr key={name} className="border-t">
                <td className="py-3">{name}</td>
                <td>{d.quantity}</td>
                <td>₹{d.price}</td>
                <td><button onClick={()=> handleRemove(name)} className="bg-red-500 text-white px-3 py-1 rounded">Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
