import React from 'react';

const Ex5_Position: React.FC = () => {
  return (
    <div className="w-[500px] h-[300px] bg-blue-100 rounded-xl flex items-center justify-center mx-auto mt-8">
      <div className="w-[400px] h-[200px] bg-sky-200 rounded relative p-6 text-xl font-semibold text-sky-800">
        Relative parent
        <div className="absolute left-0 bottom-0 bg-[#0ea5e9] text-white px-6 py-3 rounded-xl text-lg font-bold shadow-lg">
          Absolute child
        </div>
      </div>
    </div>
  );
};

export default Ex5_Position;
