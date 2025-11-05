import React, { useEffect, useState } from 'react'
import '../../styles/variables.css'
import '../../styles/auth.css'
import './Profile.css'
import { useParams } from 'react-router-dom'
import axios from 'axios'


const Profile = () => {

  const { id } = useParams()
  const [profile, setProfile] = useState(null)
  const [videos, setVideos] = useState([])

  useEffect(() => {
    axios.get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
      .then(response => {
        setProfile(response.data.foodPartner)
        setVideos(response.data.foodPartner.foodItems )
      })
      .catch(error => {
        console.error("Error fetching food partner:", error)
      })
  }, [id]) 

  

  return (
    <div className="partner-profile-root">
      <div className="partner-card">
        <div className="partner-header">
          <div className="avatar" />
          <div className="partner-info">
            <div className="partner-name">{profile?.name}</div>
            <div className="partner-address">{profile?.address}</div>
          </div>
        </div>

        <div className="partner-stats">
          <div className="stat">
            <div className="stat-label">total meals</div>
            <div className="stat-value">43</div>
          </div>
          <div className="stat">
            <div className="stat-label">customer serve</div>
            <div className="stat-value">15K</div>
          </div>
        </div>

        <hr className="divider" />

        <div className="video-grid">
          {videos.map(v => (
            <div key={v._id} className="video-tile">
              <video style={{objectFit: 'cover', width: '100%', height: '100%'}}
              src={v.video} muted></video>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile