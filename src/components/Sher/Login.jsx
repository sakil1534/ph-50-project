import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { Link } from 'react-router';
import { auth } from '../../firebase/Firebase.init';

const Login = () => {
const [errorMsg,SetErrorMsg]=useState('')
const [successMsg,setSuccessMsg]=useState(false);


const handleLogin=e=>{
  e.preventDefault();
  const email=e.target.email.value
  const password=e.target.password.value
  console.log(email,password)

  //reset 
  SetErrorMsg('')
  setSuccessMsg(false)

signInWithEmailAndPassword(auth, email, password)
.then((result) => {
 console.log(result.user)
 setSuccessMsg(true)
    
  })
  .catch((error) => {
 console.log(error)
 SetErrorMsg( error.message)
  });

}


    return (
         <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
    
     
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
          <h1 className="text-5xl font-bold">Login now!</h1>
        <form onSubmit={handleLogin}
        className="fieldset">
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password'
           className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>

          <p>Create a New Account ? <Link to='/register' className='text-blue-600 underline'>Register</Link> </p>
        </form>
        {
          errorMsg && <p className='text-red-500'>{errorMsg}</p> 
        }
         {
  successMsg && (
    <p className="text-blue-600 text-sm mt-2 text-center">
    Login a Account Successfully
    </p>
  )
}
      </div>
    </div>
  </div>
</div>
    );
};

export default Login;