import { useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './AccountSettings.css'

function AccountSettings() {
    const location = useLocation()
    const fileInputRef = useRef(null)

    const defaultUser = {
        fullName: 'Marry Doe',
        email: 'Marry@Gmail.Com',
        bio: 'Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam'
    }

    const user = location.state?.user || defaultUser

    const isMarryDoe = user.fullName === 'Marry Doe'
    const initialImage = !location.state?.user || isMarryDoe
        ? "https://i.pravatar.cc/150?u=marry"
        : `https://ui-avatars.com/api/?name=${user.fullName}&background=F7F8F9&color=1D2226&bold=true`

    const [profileImage, setProfileImage] = useState(initialImage)

    const handleImageUpload = (event) => {
        const file = event.target.files[0]
        if (file) {
            const imageUrl = URL.createObjectURL(file)
            setProfileImage(imageUrl)
        }
    }

    const triggerFileInput = () => {
        fileInputRef.current.click()
    }

    return (
        <div className="page-container account-page">
            <div className="account-header">
                <h1 className="text-large">Account Settings</h1>
            </div>

            <div className="profile-section">
                <div className="user-info">
                    <div className="avatar-wrapper" onClick={triggerFileInput}>
                        <img
                            src={profileImage}
                            alt={user.fullName}
                            className="avatar-img"
                            onError={(e) => { e.target.src = "https://i.pravatar.cc/150?u=default" }}
                        />
                        <div className="camera-badge">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 5H16.83L15.42 3.42C15.21 3.17 14.9 3 14.57 3H9.43C9.1 3 8.79 3.17 8.58 3.42L7.17 5H4C2.9 5 2 5.9 2 7V19C2 20.1 2.9 21 4 21H20C21.1 21 22 20.1 22 19V7C22 5.9 21.1 5 20 5ZM12 18C9.24 18 7 15.76 7 13C7 10.24 9.24 8 12 8C14.76 8 17 10.24 17 13C17 15.76 14.76 18 12 18ZM12 9.8C10.23 9.8 8.8 11.23 8.8 13C8.8 14.77 10.23 16.2 12 16.2C13.77 16.2 15.2 14.77 15.2 13C15.2 11.23 13.77 9.8 12 9.8Z" />
                            </svg>
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            accept="image/*"
                            style={{ display: 'none' }}
                        />
                    </div>

                    <div className="user-details">
                        <h2 className="user-name">{user.fullName}</h2>
                        <p className="user-email">{user.email}</p>
                    </div>
                </div>

                <p className="profile-bio">
                    {user.bio || defaultUser.bio}
                </p>
            </div>

            <div className="section-divider"></div>
        </div>
    )
}

export default AccountSettings
