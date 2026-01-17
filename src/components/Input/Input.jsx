import { useState } from 'react'
import './Input.css'

function Input({
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    required = false,
    name
}) {
    const [isFocused, setIsFocused] = useState(false)
    const hasValue = value && value.length > 0

    return (
        <div className={`input-wrapper ${isFocused || hasValue ? 'active' : ''}`}>
            <label className="input-label">
                {label}
                {required && <span className="required">*</span>}
            </label>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="input-field"
            />
        </div>
    )
}

export default Input
