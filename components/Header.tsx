import React from 'react';

const Header: React.FC = () => {
  const headerStyle: React.CSSProperties = {
    backgroundColor: '#f8f9fa', // 밝은색 배경
    color: '#212529',        // 눈에 잘 띄는 어두운 글자색
    padding: '20px',
    textAlign: 'center',
    borderBottom: '1px solid #dee2e6',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
  };

  const titleStyle: React.CSSProperties = {
    margin: 0,
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#0d6efd'          // 강조용 색상 (파란색)
  };

  return (
    <header style={headerStyle}>
      <h1 style={titleStyle}>업무 말투 변환기</h1>
      <p style={{ margin: '5px 0 0 0', color: '#6c757d' }}>
        AI 기반 비즈니스 메시지 톤 변환 서비스
      </p>
    </header>
  );
};

export default Header;
