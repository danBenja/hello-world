import React, { Component } from 'react';

class EventBind extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         message:'Bonjour'
      }
       this.clickHandlder  = this.clickHandlder.bind(this)
    }
    
clickHandlder = ()=>{
    this.setState({
        message:'Good Bye'
    })
    console.log(this)
}

  render() {
    return (
      <div>
        <span>{this.state.message}</span>
         {/* <button onClick={this.clickHandlder.bind(this)}>Click Me</button>  */}
         {/* <button onClick={ this.clickHandlder(this)}>Click Me</button> */}
          <button onClick={this.clickHandlder}>Click Me</button> 
      </div>
    );
  }
}

export default EventBind;
