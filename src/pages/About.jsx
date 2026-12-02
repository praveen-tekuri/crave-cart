import UserClass from "../class-components/UserClass"
import UserClassAPI from "../class-components/UserClassAPI";
import UserClassTimer from "../class-components/UserClassTimer";
import UserFn from "../class-components/UserFn"
import { Component } from "react";

class About extends Component{
  constructor(props){
    super(props);
    console.log("Parent Constructor");
  }
  
  componentDidMount(){
      console.log("Parent DidMount");
  }
  
  render(){
    console.log("Parent Render");
    return (
      <>
      <div className="aboutUs">
        <UserFn name="Praveen (Fn Component)" location="Hyderabad"/>
        <UserClass name="Praveen (1st Child Class Component)" location="Hyderabad"/>
        <UserClass name="Praveen (2nd Child Class Component)" location="Hyderabad"/>
      </div>
      <UserClassAPI/>
      <UserClassTimer/>
      </>
    )
  }
}

// const About = () => {
//   return (
//     <div className="aboutUs">
//         <UserFn name="Praveen (Fn Component)" location="Hyderabad"/>
//         <UserClass name="Praveen (Class Component)" location="Hyderabad"/>
//     </div>
//   )
// }

export default About