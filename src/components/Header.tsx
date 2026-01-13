import React from 'react';

interface HeaderProps {
  title: string;
  description: string;
  className?: string;
}

const Header: React.FC<HeaderProps> = (props) => {
  const { title, description, className } = props;
  return (
    <div className={`mb-8 ${className}`}>
      <h1 className="text-3xl font-bold text-gray-900 mb-1">{title}</h1>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default Header;
