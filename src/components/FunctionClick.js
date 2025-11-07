import React from 'react';

 const FunctionClick = () => {
    function ClickHandler(){
    console.log('Bouton cliquer');
    }
  return (
    <div>
      <button onClick={ClickHandler}>Click</button>
    </div>
  );
}
export default FunctionClick;


