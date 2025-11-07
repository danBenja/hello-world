import React, {Component} from 'react'

class Welcome extends Component{
    
 render(props){
const {name, heroName} = this.props
    return(
      <div>
          <p>Welcome {name} a.k.a {heroName}</p>
      </div>
    ) 
      
 }
}
export default Welcome