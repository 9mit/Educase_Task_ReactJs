import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import './Welcome.css'

function Welcome() {
    const navigate = useNavigate()

    return (
        <div className="page-container welcome-page">
            <div className="welcome-content">
                <h1 className="heading-lg mb-sm">Welcome to PopX</h1>
                <p className="text-body mb-lg">
                    Lorem ipsum dolor sit amet,
                    <br />
                    consectetur adipiscing elit,
                </p>

                <div className="button-group">
                    <Button onClick={() => navigate('/register')}>
                        Create Account
                    </Button>
                    <Button variant="secondary" onClick={() => navigate('/login')}>
                        Already Registered? Login
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Welcome
