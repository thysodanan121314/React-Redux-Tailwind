import { useState } from "react"


const ChangeAddress = ({setOpen,setAddress}) => {
    const [newAddress,setNewAddress]=useState("")
    const close=()=>{
        setAddress(newAddress);
        setOpen(false)
        
    }
  return (
    <div className="space-y-3 py-4">
      <input className="w-full px-2 bg-red-100 rounded-md border-none outline-none" type="text" onChange={(e)=>setNewAddress(e.target.value)} />
      <div className="flex gap-2">
        <button className="py-1 px-2 bg-red-400 rounded-md font-bold text-white " onClick={()=>setOpen(false)}>Cancel</button>
        <button className="py-1 px-2 bg-blue-500 rounded-md font-bold text-white " onClick={close}>Save</button>
      </div>
    </div>
  )
}

export default ChangeAddress
