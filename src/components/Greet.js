import React from 'react'

// function Greet(){
//     return <h1>Hello Andry</h1>
// }
 const Greet = ({name, heroName}) => {

    return(
        <div>
            <p>Hello {name} a.k.a {heroName}</p>
            {/* {props.children}  */}
        </div>
    )
 
};
export default Greet