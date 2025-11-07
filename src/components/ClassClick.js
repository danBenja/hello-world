import React, {Component} from 'react'

class ClassClick extends Component{
    constructor(){
        super()
        this.state = {
            btn:'clique-moi'
        }
        this.HandlerClick = this.HandlerClick.bind(this)
    }
     HandlerClick(){
       this.setState({
        btn:'j\'ai été cliquer'
       })
    }
    render(){
        return(
            <div>
                <button onClick={this.HandlerClick}>Click me</button><br />
                 <span>{this.state.btn}</span> 
            
            </div>
        )
    }
}

export default ClassClick;