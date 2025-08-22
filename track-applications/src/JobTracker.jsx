import { useState, useEffect } from 'react';

export default function JobTracker() {
  // Initialize state with data from localStorage or default values
  const [applications, setApplications] = useState(() => {
    try {
      const savedApplications = localStorage.getItem('jobApplications');
      if (savedApplications) {
        return JSON.parse(savedApplications);
      }
    } catch (error) {
      console.log('Error loading saved applications:', error);
    }
    
    return Array.from({ length: 50 }, (_, index) => ({
      id: index + 1,
      label: `Job #${index + 1}`,
      completed: false
    }));
  });

  // Save to localStorage whenever applications state changes
  useEffect(() => {
    try {
      localStorage.setItem('jobApplications', JSON.stringify(applications));
    } catch (error) {
      console.log('Error saving applications:', error);
    }
  }, [applications]);

  // Handle checkbox toggle
  const toggleApplication = (id) => {
    setApplications(applications.map(app => 
      app.id === id 
        ? { ...app, completed: !app.completed }
        : app
    ));
  };

  // Reset all applications to unchecked state
  const resetAllApplications = () => {
    const resetApplications = Array.from({ length: 50 }, (_, index) => ({
      id: index + 1,
      label: `Job #${index + 1}`,
      completed: false
    }));
    setApplications(resetApplications);
  };

  // Calculate progress
  const completedCount = applications.filter(app => app.completed).length;
  const progressPercentage = Math.round((completedCount / 50) * 100);

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <header style={{
        textAlign: 'center',
        marginBottom: '30px',
        borderBottom: '2px solid #e0e0e0',
        paddingBottom: '20px'
      }}>
        <h1 style={{
          color: '#333',
          fontSize: '2em',
          marginBottom: '10px'
        }}>
          Job Application Tracker
        </h1>
        <div style={{
          fontSize: '1.2em',
          color: '#666',
          marginBottom: '10px'
        }}>
          Progress: {completedCount} / 50 applications ({progressPercentage}%)
        </div>
        <button
          onClick={resetAllApplications}
          style={{
            padding: '8px 16px',
            backgroundColor: '#ff4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            marginBottom: '15px',
            transition: 'background-color 0.2s ease'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#cc3333'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#ff4444'}
        >
          Reset All Applications
        </button>
        <div style={{
          width: '100%',
          height: '20px',
          backgroundColor: '#f0f0f0',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${progressPercentage}%`,
            height: '100%',
            backgroundColor: progressPercentage === 100 ? '#4CAF50' : '#2196F3',
            transition: 'width 0.3s ease'
          }} />
        </div>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '10px'
      }}>
        {applications.map((app) => (
          <div
            key={app.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '12px 16px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              backgroundColor: app.completed ? '#f8f9fa' : '#fff',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              ':hover': {
                backgroundColor: '#f5f5f5'
              }
            }}
            onClick={() => toggleApplication(app.id)}
          >
            <input
              type="checkbox"
              checked={app.completed}
              onChange={() => toggleApplication(app.id)}
              style={{
                marginRight: '12px',
                width: '18px',
                height: '18px',
                cursor: 'pointer'
              }}
            />
            <label
              style={{
                fontSize: '16px',
                cursor: 'pointer',
                textDecoration: app.completed ? 'line-through' : 'none',
                color: app.completed ? '#888' : '#333',
                fontWeight: app.completed ? 'normal' : '500'
              }}
            >
              {app.label}
            </label>
            {app.completed && (
              <span style={{
                marginLeft: 'auto',
                color: '#4CAF50',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                ✓ Applied
              </span>
            )}
          </div>
        ))}
      </div>

      <footer style={{
        marginTop: '40px',
        padding: '20px',
        textAlign: 'center',
        backgroundColor: '#f8f9fa',
        borderRadius: '6px',
        color: '#666'
      }}>
        <p style={{ margin: '0' }}>
          {completedCount === 0 && "Get started by checking off your first job application!"}
          {completedCount > 0 && completedCount < 25 && "Great start! Keep applying to more positions."}
          {completedCount >= 25 && completedCount < 40 && "Excellent progress! You're halfway there."}
          {completedCount >= 40 && completedCount < 50 && "Almost done! Just a few more to go."}
          {completedCount === 50 && "🎉 Congratulations! You've applied to all 50 positions!"}
        </p>
      </footer>
    </div>
  );
}