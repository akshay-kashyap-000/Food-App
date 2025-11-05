import React, { useState, useRef } from 'react'
import '../../styles/variables.css'
import '../../styles/auth.css'
import './CreateFood.css'
import axios from 'axios'

const CreateFood = () => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const fileRef = useRef(null)

  const handleFileChange = (e) => {
    const f = e.target.files && e.target.files[0]
    if (!f) return
    setFile(f)
    try {
      const url = URL.createObjectURL(f)
      setPreview(url)
    } catch (err) {
      setPreview(null)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) return alert('Please provide a name for the food item.')
    if (!file) return alert('Please choose a video to upload.')

    const form = new FormData()
    form.append('name', name)
    form.append('description', description)
    form.append('video', file)

    try {
      setUploading(true)
      setProgress(0)
      const res = await axios.post('http://localhost:3000/api/food', form, {
        withCredentials: true,
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (evt) => {
          if (evt.total) setProgress(Math.round((evt.loaded / evt.total) * 100))
        }
      })
      console.log('Upload response:', res.data)
      // reset form
      setName('')
      setDescription('')
      setFile(null)
      setPreview(null)
      if (fileRef.current) fileRef.current.value = ''
      alert('Food created successfully')
    } catch (err) {
      console.error(err)
      alert('Upload failed. See console for details.')
    } finally {
      setUploading(false)
      setProgress(0)
    }
  }

  return (
    <div className="create-root">
      <div className="create-card">
        <h2 className="create-title">Create food listing</h2>

        <form className="create-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Video</label>
            <div
              className="video-input"
              onClick={() => fileRef.current && fileRef.current.click()}
              onDrop={(e) => {
                e.preventDefault()
                const f = e.dataTransfer.files && e.dataTransfer.files[0]
                if (f) {
                  setFile(f)
                  try { setPreview(URL.createObjectURL(f)) } catch { setPreview(null) }
                }
              }}
              onDragOver={(e) => e.preventDefault()}
              role="button"
              tabIndex={0}
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M12 3v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M19 11l-7-7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="3" y="13" width="18" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <div className="video-input-text">
                <div className="video-input-title">Click or drag video to upload</div>
                <div className="video-input-sub">MP4, MOV or WebM — max recommended 100MB</div>
              </div>
            </div>
            <input
              id="video"
              ref={fileRef}
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />

            {file && (
              <div className="video-meta">
                <div className="video-filename">{file.name}</div>
                <button type="button" className="btn secondary inline" onClick={() => { setFile(null); setPreview(null); if (fileRef.current) fileRef.current.value = '' }}>Remove</button>
              </div>
            )}
          </div>

          {preview && (
            <div className="preview">
              <video src={preview} controls muted playsInline loop />
            </div>
          )}

          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Fluffy Pancakes"
            />
          </div>

          <div className="form-field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description (max 200 chars)"
              rows={3}
            />
          </div>

          <div className="actions-row">
            <button className="btn" type="submit" disabled={uploading}>
              {uploading ? `Uploading ${progress}%` : 'Save Food'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateFood