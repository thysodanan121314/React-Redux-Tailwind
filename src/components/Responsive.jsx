import { AnimatePresence, motion } from "framer-motion"
import { div } from "framer-motion/client"
import { Link } from "react-router-dom"


const Responsive = ({isOpen,setIsOpen}) => {
  return (
    <AnimatePresence mode="wait">
        {isOpen&&(
            <motion.div
              initial={{opacity:0,y:-100}}
              animate={{opacity:1,y:0}}
              exit={{opacity:0,y:-100}}
            >
            <div className=" container rounded-2xl text-white bg-red-500 py-7" onClick={()=>setIsOpen(false)}>
                <ul className=" flex flex-col  items-center justify-between gap-5 font-semibold">
                    <Link to="/" className="hover:border-b-2">Home</Link>
                    <Link to="/shop" className="hover:border-b-2">Shop</Link>
                    <Link className="hover:border-b-2">About</Link>
                    <Link className="hover:border-b-2">Contact</Link>
                </ul>
            </div>
            </motion.div>
        )}
    </AnimatePresence>
  )
}

export default Responsive
