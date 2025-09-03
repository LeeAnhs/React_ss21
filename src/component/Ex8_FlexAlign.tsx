import React from 'react';

const btnClass =
  'bg-[#3b82f6] text-white font-bold px-4 py-2 rounded shadow-md select-none';

const Ex8_FlexAlign: React.FC = () => {
  return (
    <div className="flex flex-col gap-12 w-full max-w-3xl mx-auto mt-8">
      {/* 1.1: Các phần tử nằm bên trái */}
      <div className="flex items-center gap-2 bg-gray-50 rounded p-2">
        <button className={btnClass}>01</button>
        <button className={btnClass}>02</button>
        <button className={btnClass}>03</button>
      </div>
      {/* 1.2: Các phần tử nằm bên phải */}
      <div className="flex items-center gap-2 bg-gray-50 rounded p-2 justify-end">
        <button className={btnClass}>01</button>
        <button className={btnClass}>02</button>
        <button className={btnClass}>03</button>
      </div>
      {/* 1.3: Các phần tử nằm ở giữa */}
      <div className="flex items-center gap-2 bg-gray-50 rounded p-2 justify-center">
        <button className={btnClass}>01</button>
        <button className={btnClass}>02</button>
        <button className={btnClass}>03</button>
      </div>
      {/* 1.4: Các phần tử giãn ra hai bên */}
      <div className="flex items-center gap-2 bg-gray-50 rounded p-2 justify-between">
        <button className={btnClass}>01</button>
        <button className={btnClass}>02</button>
        <button className={btnClass}>03</button>
      </div>
      {/* 1.5: Các phần tử giãn đều 2 bên */}
      <div className="flex items-center gap-2 bg-gray-50 rounded p-2 justify-around">
        <button className={btnClass}>01</button>
        <button className={btnClass}>02</button>
        <button className={btnClass}>03</button>
      </div>
      {/* 1.6: Các phần tử giữa đều */}
      <div className="flex items-center gap-2 bg-gray-50 rounded p-2 justify-evenly">
        <button className={btnClass}>01</button>
        <button className={btnClass}>02</button>
        <button className={btnClass}>03</button>
      </div>
    </div>
  );
};

export default Ex8_FlexAlign;
