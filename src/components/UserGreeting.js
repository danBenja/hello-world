import React, { Component } from 'react';

class UserGreeting extends Component {
    constructor() {
      super()
    
      this.state = {
         ifLogginIn:false,
         username:''
      }
      this.clickHandlder = this.clickHandlder.bind(this)
    }
 
    clickHandlder(e){
        e.preventDefault();
        const username = e.target.previousElementSibling.value;
        this.setState({
            username
        })
    }
  render(){
    return(
        <div>
           {this.state.ifLogginIn && <div>{`Welcome ${this.state.username}`}</div>}
           <form>
             Enter your name: <input type="text" />
             <button onClick={this.clickHandlder} >Valider</button>
            </form>
            <p>
                {this.state.username ? `Welcome ${this.state.username}` : ""}
            </p>
        </div>
    ) 
  }

}

export default UserGreeting;
