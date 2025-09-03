import React from 'react';

import Ex1_Title from './component/Ex1_Title';
import Ex2_Square from './component/Ex2_Square';
import Ex3_CircleRow from './component/Ex3_CircleRow';
import Ex4_Button from './component/Ex4_Button';
import Ex5_Position from './component/Ex5_Position';
import Ex6_Overflow from './component/Ex6_Overflow';
import Ex7_Grid from './component/Ex7_Grid';
import Ex8_FlexAlign from './component/Ex8_FlexAlign';

function App() {
  return (
    <div className="flex flex-col items-center gap-8 mt-8">
      <Ex1_Title />
      <Ex2_Square />
  <Ex3_CircleRow />
  <Ex4_Button />
  <Ex5_Position />
  <Ex6_Overflow />
  <Ex7_Grid />
  <Ex8_FlexAlign />
    </div>
  );
}

export default App;
