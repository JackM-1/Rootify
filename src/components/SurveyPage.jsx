import './SurveyPage.css'

function SurveyPage({
  setPage,
  surveyRating,
  setSurveyRating,
  surveyFeedback,
  setSurveyFeedback,
  surveySubmitted,
  setSurveySubmitted,
}) {
  const handleSubmit = () => {
    if (surveyRating === 0) {
      alert('Please rate your experience before submitting.')
      return
    }
    setSurveySubmitted(true)
  }

  if (surveySubmitted) {
    return (
      <div className="container survey-page">
        <div className="survey-card">
          <div className="survey-thanks">
            <div className="big-icon">🌱</div>
            <h2 style={{ color: 'var(--green-700)' }}>Thank You!</h2>
            <p>Your feedback helps us grow better plants and a better experience. We truly appreciate it!</p>
            <button className="btn-primary" onClick={() => setPage('home')}>
              <i className="fas fa-home"></i> Back to Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container survey-page">
      <div className="survey-card">
        <h2>🌿 Help Us Grow</h2>
        <p className="sub">
          We'd love to hear about your experience at Rootify. Your feedback helps us nurture a better plant community.
          Take 2 minutes to share your thoughts — and enjoy 10% off your next purchase!
        </p>

        <div className="form-group">
          <label>How would you rate your experience? *</label>
          <div className="star-rating">
            {[1, 2, 3, 4, 5].map((r) => (
              <span
                key={r}
                className={r <= surveyRating ? 'active' : ''}
                onClick={() => setSurveyRating(r)}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>What did you love? What could we improve?</label>
          <textarea
            value={surveyFeedback}
            onChange={(e) => setSurveyFeedback(e.target.value)}
            placeholder="Share your thoughts…"
          />
        </div>

        <button className="submit-btn" onClick={handleSubmit}>
          <i className="fas fa-paper-plane"></i> Submit Feedback
        </button>
      </div>
    </div>
  )
}

export default SurveyPage