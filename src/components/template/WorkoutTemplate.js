import React from 'react';
import ExerciseList from '../organisms/ExerciseList';

const WorkoutTemplate = () => {
  const containerStyle = {
    backgroundColor: '#121214',
    minHeight: '100vh',
    padding: '32px',
    fontFamily: 'sans-serif'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    color: '#E1E1E6'
  };

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <h2 style={{ margin: 0 }}>Exercícios</h2>
        <span style={{ fontSize: '18px' }}>4</span>
      </header>
      <ExerciseList />
    </div>
  );
};

export default WorkoutTemplate;