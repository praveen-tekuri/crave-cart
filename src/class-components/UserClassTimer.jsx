import { Component } from "react";

class UserClassTimer extends Component{
    constructor(props){
        super(props);
        console.log("UserClassTimer Constructor");
        this.state = {}
    }
    
    componentDidMount(){
        this.timer = setInterval(() => {
            console.log("Hello there");
        },1000)
    
        console.log("UserClassTimer Component DidMount");
    }
    
    componentWillUnmount(){
        clearInterval(this.timer);
        console.log("UserClassTimer Component WillUnmount");
    }
    
    render(){
        console.log("UserClassTimer Render");
        return (
            <div style={{margin: "30px 40px"}}>
                <h1>User Class Timer</h1>
            </div>
        )
    }
}

export default UserClassTimer;