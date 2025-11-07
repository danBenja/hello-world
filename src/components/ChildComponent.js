import React from 'react';

export default function ChildComponent(props) {
  return (
    <div>
      <button onClick = {props.GreetHandler}>Greet Component</button>
    </div>
  );
}

