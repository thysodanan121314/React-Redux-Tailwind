

const Register = ({onLogin}) => {
    return (
      <div className=" space-y-4 py-6 px-4 flex flex-col font-bold">
        <h2 className=" text-center text-2xl">Sign up</h2>
        <div className="flex flex-col">
          <label htmlFor="">Name</label>
          <input className=" py-2 px-3 rounded-md  bg-red-100 " type="text" placeholder="Enter Name" />
        </div>
        <div className=" flex flex-col">
          <label htmlFor="">Email</label>
          <input type="email" placeholder="Enter Email" className="py-2 px-3  bg-red-100 rounded-md"/>
        </div>
        <div className="flex flex-col">
          <label htmlFor="">Password</label>
          <input type="password" placeholder="Enter Password" className="py-2  bg-red-100 px-3 rounded-md"/>
        </div>
        <button className="py-2 rounded-md bg-red-500 font-bold">Sign up</button>
        <h2 className="text-center">Already have an Account <button onClick={onLogin} className=" text-xl text-white">Login</button> </h2>
      </div>
    )
  }
  
  export default Register
  