import React from 'react'
import { CheckCircle, AlertCircle } from 'lucide-react'
export default function Toast({ toast }){
  if(!toast || !toast.show) return null
  return (
    <div className={'fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 ' + (toast.type==='success' ? 'bg-green-500' : 'bg-red-500') + ' text-white'}>
      {toast.type==='success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
      <div>{toast.message}</div>
    </div>
  )
}
