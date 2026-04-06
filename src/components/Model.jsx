import { X } from "lucide-react";

const Model = ({ open,setOpen,children }) => {
    if(!open) return null
  return (
    <div className="fixed inset-0 bg-opacity-85 bg-red-50 flex justify-center items-center z-50">
      <div className="py-4 px-4 bg-red-400 rounded-lg w-full max-w-md">
        <button onClick={()=>setOpen(false)} className=" absolute top-5 right-5">
          <X />
        </button>
        {children}
      </div>
    </div>
  );
};

export default Model;
