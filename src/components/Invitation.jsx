import React from 'react'
import bgv from '../assets/dee.mp4'
import './Invitation.css'

const Invitation = () => {
  return (
    <video
      className="invitation-video"
      autoPlay
      muted
      playsInline
    >
      <source src={bgv} type="video/mp4" />
    </video>
  )
}

export default Invitation