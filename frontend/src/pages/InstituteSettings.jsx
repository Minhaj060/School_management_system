
import { useState, useEffect } from 'react'
import API from '../api/axios'
import './InstituteSettings.css'

function InstituteSettings() {
  const [formData, setFormData] = useState({
    institute_name: '',
    eiin: '',
    academic_year: '',
    logo_path: '',
    address: '',
    phone: '',
    email: '',
    website: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Fetch existing institute settings
  const fetchSettings = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await API.get('/institute-settings')

      if (response.data.data) {
        setFormData({
          institute_name: response.data.data.institute_name || '',
          eiin: response.data.data.eiin || '',
          academic_year: response.data.data.academic_year || '',
          logo_path: response.data.data.logo_path || '',
          address: response.data.data.address || '',
          phone: response.data.data.phone || '',
          email: response.data.data.email || '',
          website: response.data.data.website || ''
        })
      }
    } catch (err) {
      console.error('Institute settings fetch error:', err)

      setError(
        err.response?.data?.message ||
        'Unable to load institute settings.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSettings()
  }, [])

  // Handle form input changes
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))

    setSuccess('')
  }

  // Save institute settings
  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      setSaving(true)
      setError('')
      setSuccess('')

      const payload = {
        institute_name: formData.institute_name.trim(),
        eiin: formData.eiin.trim(),
        academic_year: formData.academic_year.trim(),
        logo_path: formData.logo_path.trim(),
        address: formData.address.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        website: formData.website.trim()
      }

      const response = await API.put(
        '/institute-settings',
        payload
      )

      if (response.data.success) {
        setSuccess(
          response.data.message ||
          'Institute settings saved successfully.'
        )

        if (response.data.data) {
          setFormData(previous => ({
            ...previous,
            ...response.data.data
          }))
        }
      }
    } catch (err) {
      console.error('Institute settings save error:', err)

      setError(
        err.response?.data?.message ||
        'Unable to save institute settings.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="dashboard-content">
        <div className="content-card institute-message">
          Loading institute settings...
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-content">

      {/* PAGE HEADER */}

      <div className="section-title institute-heading">
        <div>
          <h2>Institute Settings</h2>
          <p>
            Manage your institute information and configuration.
          </p>
        </div>
      </div>

      {error && (
        <div className="institute-alert institute-error">
          {error}
        </div>
      )}

      {success && (
        <div className="institute-alert institute-success">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        {/* EIIN NUMBER */}

        <div className="content-card institute-card">

          <div className="institute-card-heading">
            <div>
              <h3>Institute Information</h3>
              <p>Update institute name and EIIN number.</p>
            </div>

            <span className="institute-card-icon">🏫</span>
          </div>

          <div className="institute-form-grid">

            <div className="institute-form-group">
              <label htmlFor="institute_name">
                Institute Name *
              </label>

              <input
                id="institute_name"
                name="institute_name"
                type="text"
                placeholder="Enter institute name"
                value={formData.institute_name}
                onChange={handleChange}
                maxLength={200}
                required
              />
            </div>

            <div className="institute-form-group">
              <label htmlFor="eiin">
                EIIN Number
              </label>

              <input
                id="eiin"
                name="eiin"
                type="text"
                placeholder="Enter EIIN number"
                value={formData.eiin}
                onChange={handleChange}
                maxLength={50}
              />
            </div>

          </div>

        </div>

        {/* ACADEMIC YEAR */}

        <div className="content-card institute-card">

          <div className="institute-card-heading">
            <div>
              <h3>Academic Year</h3>
              <p>Set the current academic year of your institute.</p>
            </div>

            <span className="institute-card-icon">📅</span>
          </div>

          <div className="institute-form-grid">

            <div className="institute-form-group">
              <label htmlFor="academic_year">
                Current Academic Year
              </label>

              <input
                id="academic_year"
                name="academic_year"
                type="text"
                placeholder="Example: 2026"
                value={formData.academic_year}
                onChange={handleChange}
                maxLength={20}
              />
            </div>

          </div>

        </div>

        {/* BRANDING */}

        <div className="content-card institute-card">

          <div className="institute-card-heading">
            <div>
              <h3>Branding</h3>
              <p>Set your institute logo path.</p>
            </div>

            <span className="institute-card-icon">🎨</span>
          </div>

          <div className="institute-form-grid">

            <div className="institute-form-group full-width">
              <label htmlFor="logo_path">
                Institute Logo Path
              </label>

              <input
                id="logo_path"
                name="logo_path"
                type="text"
                placeholder="Example: uploads/logo.png"
                value={formData.logo_path}
                onChange={handleChange}
                maxLength={255}
              />

              <small>
                Enter the existing logo file path.
                Actual file upload is not implemented yet.
              </small>
            </div>

          </div>

        </div>

        {/* BASIC CONFIGURATION */}

        <div className="content-card institute-card">

          <div className="institute-card-heading">
            <div>
              <h3>Basic Configuration</h3>
              <p>Manage institute contact information.</p>
            </div>

            <span className="institute-card-icon">⚙️</span>
          </div>

          <div className="institute-form-grid">

            <div className="institute-form-group full-width">
              <label htmlFor="address">
                Institute Address
              </label>

              <textarea
                id="address"
                name="address"
                placeholder="Enter institute address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
              />
            </div>

            <div className="institute-form-group">
              <label htmlFor="phone">
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                maxLength={20}
              />
            </div>

            <div className="institute-form-group">
              <label htmlFor="email">
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                maxLength={100}
              />
            </div>

            <div className="institute-form-group full-width">
              <label htmlFor="website">
                Website
              </label>

              <input
                id="website"
                name="website"
                type="url"
                placeholder="https://example.com"
                value={formData.website}
                onChange={handleChange}
                maxLength={200}
              />
            </div>

          </div>

        </div>

        {/* SAVE BUTTON */}

        <div className="institute-save-area">

          <button
            type="submit"
            className="institute-save-button"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Settings'}
          </button>

        </div>

      </form>

    </div>
  )
}

export default InstituteSettings
