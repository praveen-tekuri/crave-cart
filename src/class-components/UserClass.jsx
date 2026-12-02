import React from "react";

class UserClass extends React.Component{
    constructor(props){
        super(props);
        console.log(props);
        console.log(this.props.name + "Constructor");
        this.state = {
            count1: 0,
            count2: 0,
            count3: 0
        }
    }
    
    componentDidMount(){
        console.log("Child DidMount");
    }
    
    render(){
        const {name, location} = this.props;
        const {count1, count2, count3} = this.state;
        console.log("Child Render"  );
        return <div className="userClass">
            <h4>Name: {name}</h4>
            <h4>Location: {location}</h4>
            <h4>Contact: </h4>
            <h4>Count1: {count1}</h4>
            <h4>Count2: {count2}</h4>
            <h4>Count3: {count3}</h4>
            <button onClick={() => {
                this.setState({
                    count1: this.state.count1 + 1,
                    count2: this.state.count2 + 1
                }
            )}}>Increment</button>
        </div>
    }
}

export default UserClass;