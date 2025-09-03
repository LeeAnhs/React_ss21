import React from 'react';

const Ex3_CircleRow: React.FC = () => {
  return (
    <div className="flex flex-row gap-2 justify-center items-center mt-8">
      <div className="w-[200px] h-[200px] rounded-full" style={{ backgroundColor: '#3b82f6' }}></div>
      <div className="w-[200px] h-[200px] rounded-full" style={{ backgroundColor: '#ef4444' }}></div>
      <div className="w-[200px] h-[200px] rounded-full" style={{ backgroundColor: '#22c55e' }}></div>
    </div>
  );
};

export default Ex3_CircleRow;
