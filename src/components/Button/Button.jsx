import './Button.css'

function Button({ children, variant = 'primary', onClick, type = 'button', disabled = false }) {
    const className = `btn btn-${variant} ${disabled ? 'btn-disabled' : ''}`

    return (
        <button
            className={className}
            onClick={onClick}
            type={type}
            disabled={disabled}
        >
            {children}
        </button>
    )
}

export default Button
