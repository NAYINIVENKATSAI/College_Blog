import React from 'react'
import './Registration.css'

const Registration = () => {
    return (
        <>
        <div className='registration-main-block'>
            <form className='registration-form'>
                <h1 className='mb-3'>Registration</h1>
                <div className="form-floating mb-3">
                    <input className='form-control' id='name-field' type="text" placeholder='Enter your name' />
                    <label htmlFor="name-field">Name</label>
                </div>
                <div className="form-floating mb-3">
                    <input className='form-control' type="number" id='number' placeholder='Phone Number' />
                    <label htmlFor="number">Number</label>
                </div>
                <div className="form-floating mb-3">
                    <input className='form-control' type="email" id='email' placeholder='enter your email' />
                    <label htmlFor="email">Email</label>
                </div>

                <div className="form-floating mb-3">
                    <input className='form-control' type="password" id='password' placeholder='Password' />
                    <label htmlFor="password">Password</label>
                </div>

                <div className="form-floating mb-3">
                    <input className='form-control' type="password" id='re-password' placeholder='re-enter your password' />
                    <label htmlFor="re-password">Re-enter Password</label>
                </div>
                <button type='submit' className='btn btn-success' style={{width:'90%'}}>Register</button>


            </form>
            </div>
        </>
    )
}

export default Registration
