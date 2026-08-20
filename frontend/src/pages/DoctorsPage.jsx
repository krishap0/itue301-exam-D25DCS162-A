import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DoctorsPage = () => {
  // Maintain three required states (Task 4 Requirement)
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch doctor information from API when component mounts (Task 4 Requirement)
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Asynchronous REST API call to Express backend
        const response = await axios.get('/api/v1/doctors');
        
        if (response.data.success) {
          setData(response.data.data);
        } else {
          throw new Error('Failed to fetch doctor data');
        }
      } catch (err) {
        console.error('Error fetching doctors:', err);
        setError(err.message || 'Unable to connect to backend server');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div className="container">
      <h1 className="page-title">Our Medical Specialists</h1>
      <p className="page-subtitle">View available doctors and their specialisations</p>

      {/* State 1: Display loading indicator while request is in progress */}
      {loading && (
        <div className="state-box">
          <div className="loading-spinner"></div>
          <p>Loading medical specialists list...</p>
        </div>
      )}

      {/* State 2: Display error message if request fails */}
      {error && !loading && (
        <div className="error-banner">
          ⚠️ <strong>Error:</strong> {error}. Please ensure Express server is running.
        </div>
      )}

      {/* State 3: Display doctor data after successful request */}
      {!loading && !error && (
        <div className="doctors-grid">
          {data.map((doctor) => (
            <div key={doctor.id || doctor._id} className="doctor-card">
              <h3 className="doctor-name">👨‍⚕️ {doctor.name}</h3>
              <div className="doctor-spec">Specialisation: {doctor.specialisation}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.75rem' }}>
                ✉️ {doctor.email || 'N/A'}
              </div>
              <div>
                <span className={`availability-badge available-${doctor.available}`}>
                  {doctor.available ? '● Available Today' : '○ Unavailable'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorsPage;
