import React from 'react'
import BottomNav from '../../components/BottomNav'
import './Home.css'

const Saved = () => {
  return (
    <div style={{minHeight:'100vh', background:'#000', color:'#fff', paddingBottom: '80px'}}>
      <div style={{padding:20}}>
        <h2>Saved</h2>
        <p>Saved items will appear here. This is a placeholder page.</p>
        {/* In a full implementation, fetch saved items from backend and list them here */}
      </div>
      <BottomNav />
    </div>
  )
}

export default Saved
