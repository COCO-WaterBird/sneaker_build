export default function OptionSection({ label, field, options, value, onChange }) {
  return (
    <div className="option-section">
      <p className="section-title">{label}</p>
      <div className="option-grid">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`option-card ${value === option ? 'is-selected' : ''}`}
            onClick={() => onChange(option)}
          >
            <span className="option-label">{option}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
