import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import RadioButton from '../components/RadioButton'
import './Register.css'

function Register() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        password: '',
        companyName: '',
        isAgency: 'yes'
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
        navigate('/account', { state: { user: formData } })
    }

    return (
        <div className="page-container register-page">
            <div className="register-content">
                <h1 className="heading-lg mb-lg">
                    Create your
                    <br />
                    PopX account
                </h1>

                <form onSubmit={handleSubmit} className="register-form">
                    <Input
                        label="Full Name"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Phone number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Email address"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Company name"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                    />

                    <div className="radio-group-container">
                        <label className="radio-group-label">Are you an Agency?<span className="required">*</span></label>
                        <div className="radio-options">
                            <RadioButton
                                label="Yes"
                                name="isAgency"
                                value="yes"
                                checked={formData.isAgency === 'yes'}
                                onChange={handleChange}
                            />
                            <RadioButton
                                label="No"
                                name="isAgency"
                                value="no"
                                checked={formData.isAgency === 'no'}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-action mt-xl">
                        <Button type="submit">
                            Create Account
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Register
