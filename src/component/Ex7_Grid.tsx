import React from 'react';

const items = Array.from({ length: 9 }, (_, i) => `0${i + 1}`);

const Ex7_Grid: React.FC = () => {
  return (
    <div className="w-full flex justify-center mt-8">
      <div className="grid grid-cols-3 gap-6 w-[900px]">
        {items.map((item) => (
          <div
            key={item}
            className="bg-[#d946ef] text-white text-lg font-bold rounded-xl shadow-md flex items-center justify-center h-20 select-none"
            style={{ backgroundColor: 'rgb(217,70,239)' }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ex7_Grid;
