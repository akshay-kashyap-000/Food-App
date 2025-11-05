import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Home.css'
import { Link } from 'react-router-dom'
import { AiOutlineHeart } from 'react-icons/ai'
import { BsBookmark } from 'react-icons/bs'
import { BiComment } from 'react-icons/bi'
import BottomNav from '../../components/BottomNav'

const Home = () => {
  const [videos, setVideos] = useState([])
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)

  // Fetch videos from backend
  useEffect(() => {
    let mounted = true
    const fetchVideos = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/food', { withCredentials: true })
        const items = res.data && (res.data.foodItems || res.data.foodItems === 0 ? res.data.foodItems : res.data.data)
        const mapped = (items || []).map(item => ({
          _id: item._id,
          videoUrl: item.video,
          description: item.description || item.name || '',
          name: item.name || '',
          foodPartner: item.foodPartner || '',
          likes: Math.floor(Math.random() * 100),
          saves: Math.floor(Math.random() * 50),
          comments: Math.floor(Math.random() * 30)
        }))
        if (mounted) setVideos(mapped)
      } catch (err) {
        console.error('Failed to fetch videos:', err)
      }
    }
    fetchVideos()
    return () => { mounted = false }
  }, [])

  

  // Intersection Observer to autoplay/pause videos as they come into view
  useEffect(() => {
    if (!videos.length) return

    const options = { root: null, rootMargin: '0px', threshold: 0.7 }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const videoEl = entry.target
        if (entry.isIntersecting) {
          videoEl.muted = true // allow autoplay
          const playPromise = videoEl.play()
          if (playPromise !== undefined) {
            playPromise.catch(() => { /* ignore autoplay rejection */ })
          }
        } else {
          videoEl.pause()
        }
      })
    }, options)

    const els = document.querySelectorAll('.feed-video')
    els.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [videos])

  return (
    <div className="video-feed">
      {videos.map(video => (
        <div key={video._id} className="video-container">
          <video
            src={video.videoUrl}
            className="feed-video"
            loop
            playsInline
            muted
          />
          <div className="video-overlay">
            <p className="video-description">{video.description}</p>
            <Link className="visit-store-btn" to={'/food-partner/'+video.foodPartner}>VISIT STORE</Link>
          </div>

          {/* Right side action icons (likes, save, comments) */}
          <div className="video-actions">
            <div className="action-item">
              <div className="action-icon">
                <AiOutlineHeart size={24} />
              </div>
              <div className="action-count">{video.likes}</div>
            </div>
            <div className="action-item">
              <Link to="/saved" className="action-link">
                <div className="action-icon">
                  <BsBookmark size={22} />
                </div>
              </Link>
              <div className="action-count">{video.saves}</div>
            </div>
            <div className="action-item">
              <div className="action-icon">
                <BiComment size={24} />
              </div>
              <div className="action-count">{video.comments}</div>
            </div>
          </div>
        </div>
      ))}
      {videos.length === 0 && (
        <div className="video-container" style={{display:'flex',alignItems:'center',justifyContent:'center',color:'#fff'}}>
          <div>No videos available</div>
        </div>
      )}
      {/* Bottom navigation is fixed to viewport */}
      <BottomNav />
    </div>
  )
}

export default Home