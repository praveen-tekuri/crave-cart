import { Component,  useContext,  useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";

// FnComponent
const FnComponent = () => {
  const {loggedInUser} = useContext(AuthContext);
  return (
    <div>
      <h3>Context API in Functional Component</h3>
      <p>LoggedIn User: {loggedInUser}</p>
    </div>
  )
}

// Form Component
export const FormComponent = () => {
  const {loggedInUser, setUserName} = useContext(AuthContext);
  return(
    <div>
      <h3>Context API in Form Component</h3>
      <input value={loggedInUser} onChange={(e) => setUserName(e.target.value)} type="text" placeholder="Name" />
      <input type="text" placeholder="Message" />
      <button>Submit</button>
      <p>Start Typing something in the input field, Context value in the FnComponent will be updated, and ClsComponent value stays default</p>
    </div>
  )
}

// Class Component
class ClsComponent extends Component {
  constructor(props){
    super(props);
  }
  render(){
    return <div>
      <h3>Context API in Class Component</h3>
      <AuthContext.Consumer>
        {({loggedInUser}) => <p>LoggedIn User: {loggedInUser}</p>}
      </AuthContext.Consumer>
    </div>
  }
}

// Main Component
const Contact = () => {
  const [userName, setUserName] = useState("");

  useEffect(() => {
      // API
      const data = {name: "Praveen"};
      setUserName(data.name);
  },[])
  
  return (
    <div className="contact">
      <AuthContext.Provider value={{loggedInUser: userName, setUserName}}>
        <FnComponent/>
        <FormComponent/>
      </AuthContext.Provider>
      <ClsComponent/>
    </div>
  )
}

export default Contact