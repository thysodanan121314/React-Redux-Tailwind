

const Login = ({onSignUp}) => {
  return (
    <div className=" space-y-4 flex flex-col  px-7 font-bold">
      <h2 className=" font-bold text-center py-4 text-2xl">Login</h2>
      <div className="flex flex-col space-y-2">
        <label htmlFor="">Name</label>
        <input className=" py-2 px-3 rounded-md  bg-red-100" type="text" placeholder="Enter Name" />
      </div>
      <div className=" flex flex-col space-y-1">
        <label htmlFor="">Email</label>
        <input type="email" placeholder="Enter Email" className=" bg-red-100 py-2 px-3 rounded-md" />
      </div>
     <div className="flex justify-between">
        <label htmlFor="" className=" space-x-2">
            <input type="checkbox" className=" py-1" />
            <span>Remember me</span>
        </label>
        <a href="" className=" text-gray-300">Forgot Password ?</a>
     </div>
      <button className=" py-2 rounded-md bg-red-500 font-bold ">Login</button>
      <h2 className="text-center text-gray-300">Already have an Account ? <button onClick={onSignUp} className=" font-medium text-black ">Sign up</button> </h2>
    </div>
  )
}

export default Login
