import React from 'react';
import ExerciseInfo from '../molecules/ExerciseInfo';

const exercises = [
  { id: 1, name: 'Puxada frontal' },
  { id: 2, name: 'Remada curvada' },
  { id: 3, name: 'Remada unilateral' },
  { id: 4, name: 'Levantamento terra' },
];

const ExerciseList = () => {
  const cardStyle = {
    backgroundColor: '#202024',
    display: 'flex',
    alignItems: center,
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '12px',
    justifyContent: 'space-between'
  };
  const leftSideStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  };
  const imgStyle = {
    width: '60px',
    height: '60px',
    borderRadius: '4px',
    backgroundColor: '#323238' 
  };
  return (
    <div>
      {exercises.map((ex) => (
        <div key={ex.id} style={cardStyle}>
          <div style={leftSideStyle}>
            <div style={imgStyle}></div> 
            <ExerciseInfo title={ex.name} sets={3} />
          </div>
          <span style={{ color: '#9E9E9E', fontSize: '24px' }}>›</span>
        </div>
      ))}
    </div>
  );
};
export default ExerciseList;