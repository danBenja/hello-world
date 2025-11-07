import React from 'react';
import Person from './Person'

function NameList() {
    const persons = [{
        id: 1,
        name: 'Bruce',
        age: 30,
        skill: 'react'
    },
    {
        id: 2,
        name: 'Clark',
        age: 28,
        skill: 'Angular'
    },
    {
        id: 3,
        name: 'Diana',
        age: 25,
        skill: 'PHP'
    }];

    const PersonList = persons.map(person => <Person person={person}/>);

    return <div>{PersonList}</div>;
}

export default NameList;
