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
  const [previewUrl, setPreviewUrl] = useState('')
  const [error, setError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isAuthenticated) navigate('/login')
  }, [isAuthenticated, navigate])

  useEffect(() => {
    if (!formData.image) {
      setPreviewUrl('')
      return undefined
    }
    const url = URL.createObjectURL(formData.image)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [formData.image])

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
    'w-full rounded-lg border border-line bg-card-alt px-4 py-2.5 text-sm text-ink placeholder-subtle transition-colors focus:border-ink focus:bg-card focus:ring-0 focus-visible:outline-none disabled:opacity-50'

  return (
    <div className="min-h-screen bg-paper px-5 py-12">
      <div className="mx-auto max-w-md rounded-card border border-line bg-card p-8 shadow-card">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-terra">
          Submit Entry
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-ink">Add new faculty</h2>
        <p className="mt-1.5 text-sm text-muted">
          Submit initial ratings (0 to 5). An admin reviews and verifies entries before they appear publicly.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="faculty-name" className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted">
              Full Name
            </label>
            <input
              id="faculty-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={isDisabled}
              placeholder="e.g. Dr. Aby Abraham"
              className={inputClass}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="teaching-rating" className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted">
                Teaching
              </label>
              <input
                id="teaching-rating"
                name="rating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.rating}
                onChange={handleChange}
                disabled={isDisabled}
                placeholder="0 – 5"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label htmlFor="correction-rating" className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted">
                Correction
              </label>
              <input
                id="correction-rating"
                name="correction_rating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.correction_rating}
                onChange={handleChange}
                disabled={isDisabled}
                placeholder="0 – 5"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label htmlFor="attendance-rating" className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted">
                Attendance
              </label>
              <input
                id="attendance-rating"
                name="attendance_rating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.attendance_rating}
                onChange={handleChange}
                disabled={isDisabled}
                placeholder="0 – 5"
                className={inputClass}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="faculty-image" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
              Portrait Photo (optional)
            </label>
            <div className="flex items-center gap-4">
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="h-20 w-16 shrink-0 rounded-md object-cover object-top ring-1 ring-black/15"
                />
              )}
              <input
                id="faculty-image"
                name="image"
                type="file"
                accept="image/*"
                onChange={handleChange}
                disabled={isDisabled}
                className="w-full text-sm text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border file:border-line file:bg-card-alt file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-ink file:transition-colors hover:file:border-ink"
              />
            </div>
          </div>

          {error && <p className="text-sm font-medium text-score-low" role="alert">{error}</p>}

          <button
            type="submit"
            disabled={isDisabled}
            className={`w-full rounded-lg py-3 text-sm font-semibold text-white transition-colors ${
              isDisabled ? 'cursor-not-allowed bg-subtle' : 'bg-terra hover:bg-terra-dark'
            }`}
          >
            {isUploading
              ? 'Uploading image…'
              : isSubmitting
              ? 'Submitting…'
              : 'Submit faculty'}
          </button>
        </form>
      </div>
    </div>
  )
}
