import React from 'react'
import './Invitation.css'

const Invitation = () => {
  return (
    <video
      className="invitation-video"
      autoPlay
      muted
      playsInline
    >
      <source src="/dee.mp4" type="video/mp4" />
    </video>
  )
}

export default Invitation