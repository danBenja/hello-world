import React from 'react';

 function Person({person}) {
  return (
    <h2 key={person.id}>
    {person.name} I'm {person.age} and I'm a specialist in {person.skill}
    </h2>
  );
}

export default Person