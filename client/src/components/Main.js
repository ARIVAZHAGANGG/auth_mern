import React from 'react'

 export default function Main() {
  const handelLogout = () =>{
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
  return (
    <div className='container py-5'>
        <nav className='d-flex justify-content-between align-items-center mb-4'>
            <h3 className='m-0'>instagram</h3>
            <button className='btn btn-outline-danger' onClick={handelLogout}>Logout</button>

        </nav>
        <div className='text-center'>
           <h4>Welocome user</h4>
           <p className='text-muted'> You are logged in. The page is protected by ur JwT .</p>
        </div>
    </div>
  )
}

