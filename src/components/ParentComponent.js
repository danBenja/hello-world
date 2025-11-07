import React, { Component } from 'react';
import ChildComponent from './ChildComponent'

class ParentComponent extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       ParentC:'parent'
    }
  }
  Greeting(parentCompo){
    alert(`Hello ${this.state.ParentC} from ${parentCompo}`)
  }
  render() {
    return (
      <div>
        <ChildComponent GreetHandler = {()=> this.Greeting('ChildComponent')}/>
      </div>
    );
  }
}

export default ParentComponent;


