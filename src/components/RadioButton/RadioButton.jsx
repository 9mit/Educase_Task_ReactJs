import './RadioButton.css'

function RadioButton({ label, name, value, checked, onChange }) {
    return (
        <label className="radio-wrapper">
            <input
                type="radio"
                name={name}
                value={value}
                checked={checked}
                onChange={onChange}
                className="radio-input"
            />
            <span className="radio-custom"></span>
            <span className="radio-label">{label}</span>
        </label>
    )
}

export default RadioButton
