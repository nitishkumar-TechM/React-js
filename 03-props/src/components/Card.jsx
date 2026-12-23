import React from 'react'

const Card = (props) => {
  console.log(props)
  return (
    <div className="card">
      <img src="https://plus.unsplash.com/premium_photo-1793949714480-523a8a2014d7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Profile Image" />
      <h1>{props.user}</h1>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Commodi, eligendi.</p>
      <button className="btn">View Profile</button>
    </div>
  )
}

export default Card