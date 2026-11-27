// AddFaculty.jsx
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const clamp = (value) => {
  const num = parseFloat(value)
  if (isNaN(num)) return ''
  return Math.min(Math.max(num, 0), 5).toString()
}

async function uploadToCloudinary(file) {
  const url = `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME}/upload`
  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET)

  const res = await fetch(url, {
    method: 'POST',
    body: formData
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error?.message || 'Cloudinary upload failed')
  return { imageUrl: data.secure_url, imagePublicId: data.public_id }
}

export default function AddFaculty() {
  const [formData, setFormData] = useState({
    name: '',
    rating: '',
    image: null,
    correction_rating: '',
    attendance_rating: ''
  })
  const [error, setError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isAuthenticated) navigate('/login')
  }, [isAuthenticated, navigate])

  const handleChange = (e) => {
    const { name, value, files } = e.target
    let newValue = value
    if (['rating', 'correction_rating', 'attendance_rating'].includes(name)) {
      newValue = clamp(value)
    }
    setFormData(prev => ({ ...prev, [name]: files ? files[0] : newValue }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      let imageUrl = ''
      let imagePublicId = ''

      if (formData.image instanceof File) {
        setIsUploading(true)
        const uploadResult = await uploadToCloudinary(formData.image)
        imageUrl = uploadResult.imageUrl
        imagePublicId = uploadResult.imagePublicId
        setIsUploading(false)
      }

      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/faculty`,
        {
          name: formData.name,
          rating: parseFloat(formData.rating),
          correction_rating: parseFloat(formData.correction_rating),
          attendance_rating: parseFloat(formData.attendance_rating),
          image: imageUrl,
          imagePublicId
        },
        {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        }
      )

      navigate('/')
    } catch (err) {
      console.error('Error adding faculty:', err)
      if (err.message.includes('Cloudinary')) {
        setError('Image upload failed. Try a smaller file or different format.')
      } else if (err.response?.status === 409) {
        setError('Faculty already exists.')
      } else if (err.response?.status === 401) {
        setError('Unauthorized. Please log in again.')
      } else {
        setError(err.response?.data?.message || err.message || 'Something went wrong.')
      }
    } finally {
      setIsUploading(false)
      setIsSubmitting(false)
    }
  }

  const isDisabled = isUploading || isSubmitting

  const inputClass =
    'w-full rounded-md border border-line bg-card px-4 py-3 text-sm text-ink placeholder-subtle shadow-card transition-colors focus:border-ink focus:ring-0 focus-visible:outline-none disabled:opacity-50'

  return (
    <div className="min-h-screen bg-paper px-5 py-14">
      <div className="mx-auto max-w-md rounded-card border border-line bg-card p-8 shadow-card">
        <h2 className="font-display text-2xl font-bold text-ink">Add new faculty</h2>
        <p className="mt-1 text-sm text-muted">Fill in the details below. An admin will verify the entry.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={isDisabled}
            placeholder="Faculty name"
            className={inputClass}
            required
          />
          <input
            name="rating"
            type="number"
            step="0.1"
            value={formData.rating}
            onChange={handleChange}
            disabled={isDisabled}
            placeholder="Teaching rating (0–5)"
            className={inputClass}
            required
          />
          <input
            name="correction_rating"
            type="number"
            step="0.1"
            value={formData.correction_rating}
            onChange={handleChange}
            disabled={isDisabled}
            placeholder="Correction rating (0–5)"
            className={inputClass}
            required
          />
          <input
            name="attendance_rating"
            type="number"
            step="0.1"
            value={formData.attendance_rating}
            onChange={handleChange}
            disabled={isDisabled}
            placeholder="Attendance rating (0–5)"
            className={inputClass}
            required
          />
          <div>
            <label className="block text-sm font-medium text-muted mb-1.5">Photo (optional)</label>
            <input
              name="image"
              type="file"
              accept="image/*"
              onChange={handleChange}
              disabled={isDisabled}
              className="w-full text-sm text-muted file:mr-3 file:rounded-md file:border file:border-line file:bg-paper file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-ink file:transition-colors hover:file:bg-line/50"
            />
          </div>

          {error && <p className="text-sm text-score-low">{error}</p>}

          <button
            type="submit"
            disabled={isDisabled}
            className={`w-full rounded-md py-3 text-sm font-semibold text-white transition-colors ${
              isDisabled ? 'bg-subtle cursor-not-allowed' : 'bg-terra hover:bg-terra-dark'
            }`}
          >
            {isUploading
              ? 'Uploading image…'
              : isSubmitting
              ? 'Submitting…'
              : 'Add faculty'}
          </button>
        </form>
      </div>
    </div>
  )
}
