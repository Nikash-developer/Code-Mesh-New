import React, { useState } from 'react'
import { usePharmacy } from '../context/PharmacyContext'
import { calculateDistance } from '../utils/distance'
import MapSection from '../components/MapSection'
import Toast from '../components/Toast'
import { Search, Package, Phone, Navigation } from 'lucide-react'

export default function Home(){
  const { pharmacies, userLocation, toast, showToast } = usePharmacy()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSearch = () => {
    if(!query.trim()) return
    setLoading(true)
    setTimeout(()=>{
      const res = []
      pharmacies.forEach(p => {
        const med = Object.keys(p.medicines).find(m => m.toLowerCase().includes(query.toLowerCase()))
        if(med && p.medicines[med].quantity > 0){
          const dist = userLocation ? parseFloat(calculateDistance(userLocation.lat, userLocation.lng, p.lat, p.lng)) : 0
          res.push({...p, medicine: med, quantity: p.medicines[med].quantity, price: p.medicines[med].price, distance: dist})
        }
      })
      res.sort((a,b)=> a.distance - b.distance)
      setResults(res)
      setLoading(false)
      if(res.length===0) showToast('No pharmacies found with that medicine','error')
    }, 700)
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Toast toast={toast} />
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">Find Medicines <span className="text-green-600">Instantly</span></h1>
        <p className="text-gray-600 mt-2">Search pharmacy stock near you</p>
        <div className="max-w-2xl mx-auto mt-6 relative">
          <input value={query} onChange={(e)=> setQuery(e.target.value)} onKeyDown={(e)=> e.key==='Enter' && handleSearch()} placeholder="Search medicine..." className="w-full px-6 py-3 rounded-full border-2 border-green-200"/>
          <button onClick={handleSearch} className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-green-500 text-white rounded-full">
            <Search size={16}/> Search
          </button>
        </div>
      </div>

      {loading && <div className="text-center py-12">Searching...</div>}

      {!loading && results.length>0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Found {results.length} pharmacies</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {results.map(r => (
              <div key={r.id} className="bg-white p-6 rounded-2xl shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">{r.name}</h3>
                    <p className="text-green-600 font-semibold mt-1">{r.medicine}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-600 font-bold">₹{r.price}</p>
                    <p className="text-sm text-gray-500">per unit</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center gap-2"><Package size={16}/> Stock: <strong>{r.quantity}</strong></div>
                  <div className="flex items-center gap-2"><Navigation size={16}/> {r.distance} km</div>
                </div>
                <div className="flex gap-3 mt-4">
                  <a className="flex-1 px-4 py-2 bg-blue-500 text-white text-center rounded-xl" href={'https://www.google.com/maps/dir/?api=1&destination='+r.lat+','+r.lng} target="_blank">Directions</a>
                  <a className="flex-1 px-4 py-2 bg-green-500 text-white text-center rounded-xl" href={'tel:'+r.phone}>Call</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold mb-4">Map</h2>
        <MapSection userLocation={userLocation} pharmacies={pharmacies} />
      </section>
    </main>
  )
}
