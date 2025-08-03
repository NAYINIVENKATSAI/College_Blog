import React from 'react'
import'./Login.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


const Login = () => {
  return (
    <div className='login-page'>
        
        <form className='login-form'>
            <h1 className='loginpage'>Login Page</h1>
      <div className="form-floating mb-3">
  <input  type="email" className="form-control" id="floatingInput" placeholder="name@example.com"/>
  <label htmlFor="floatingInput">Email address</label>
</div>
<div className="form-floating mb-3">
  <input  type="password" className="form-control" id="floatingPassword" placeholder="Password"/>
  <label htmlFor="floatingPassword">Password</label>
</div>
<button type="submit" className="btn btn-success" style={{width:'90%' }}>Login</button> 

</form>
    </div>
  )
}

export default Login
