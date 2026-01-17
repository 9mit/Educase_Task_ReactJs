import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import './Login.css'

function Login() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        // Simulate login by extracting name from email
        const mockName = formData.email ? formData.email.split('@')[0] : 'User'
        const formattedName = mockName.charAt(0).toUpperCase() + mockName.slice(1)

        const user = {
            fullName: formattedName,
            email: formData.email,
            companyName: 'PopX Inc.',
            isAgency: 'no'
        }

        navigate('/account', { state: { user } })
    }

    return (
        <div className="page-container login-page">
            <div className="login-content">
                <h1 className="heading-lg mb-sm">
                    Signin to your
                    <br />
                    PopX account
                </h1>
                <p className="text-body mb-lg" style={{ color: 'var(--text-gray)' }}>
                    Lorem ipsum dolor sit amet,
                    <br />
                    consectetur adipiscing elit,
                </p>

                <form onSubmit={handleSubmit} className="login-form">
                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <Input
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                    />

                    <div className="form-action">
                        <Button
                            type="submit"
                            variant="disabled"
                            onClick={handleSubmit}
                        >
                            Login
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login
