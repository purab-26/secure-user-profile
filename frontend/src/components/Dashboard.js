import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { profileAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await profileAPI.getProfile();
      
      if (response.data.success) {
        setProfile(response.data.profile);
      } else {
        setError(response.data.message || 'Failed to fetch profile');
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 
        err.message || 
        'An error occurred while fetching your profile. Please try again.'
      );
      
      // If unauthorized, redirect to login
      if (err.response?.status === 401 || err.response?.status === 403) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not provided';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-card">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h2>User Profile Dashboard</h2>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {profile && (
          <div className="profile-content">
            <div className="profile-section">
              <h3>Personal Information</h3>
              <div className="profile-grid">
                <div className="profile-item">
                  <label>First Name:</label>
                  <span>{profile.firstName}</span>
                </div>
                <div className="profile-item">
                  <label>Last Name:</label>
                  <span>{profile.lastName}</span>
                </div>
                <div className="profile-item">
                  <label>Email:</label>
                  <span>{profile.email}</span>
                </div>
                <div className="profile-item">
                  <label>Phone Number:</label>
                  <span>{profile.phoneNumber || 'Not provided'}</span>
                </div>
                <div className="profile-item">
                  <label>Date of Birth:</label>
                  <span>{formatDate(profile.dateOfBirth)}</span>
                </div>
                <div className="profile-item">
                  <label>Address:</label>
                  <span>{profile.address || 'Not provided'}</span>
                </div>
              </div>
            </div>

            <div className="profile-section">
              <h3>Identity Information</h3>
              <div className="profile-item highlight">
                <label>Aadhaar/ID Number:</label>
                <span className="aadhaar-value">{profile.aadhaarId}</span>
              </div>
              <p className="info-note">
                ✓ This Aadhaar/ID number is securely decrypted from the database
              </p>
            </div>

            <div className="profile-section">
              <h3>Account Information</h3>
              <div className="profile-grid">
                <div className="profile-item">
                  <label>Account Created:</label>
                  <span>{formatDate(profile.createdAt)}</span>
                </div>
                <div className="profile-item">
                  <label>Last Updated:</label>
                  <span>{formatDate(profile.updatedAt)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

