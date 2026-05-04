import React from 'react';

const ExerciseInfo = ({ title, sets }) => {
  const infoStyle = {
    display: 'flex',
    flexDirection: 'column'
  };

  const titleStyle = {
    color: '#FFFFFF',
    margin: 0,
    fontSize: '18px',
    fontWeight: 'bold'
  };

  const subtitleStyle = {
    color: '#9E9E9E',
    margin: '4px 0 0 0',
    fontSize: '14px'
  };

  return (
    <div style={infoStyle}>
      <h3 style={titleStyle}>{title}</h3>
      <p style={subtitleStyle}>{sets} séries x 12 repetições</p>
    </div>
  );
};

export default ExerciseInfo;