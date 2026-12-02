import { Component } from "react";

class UserClassAPI extends Component{
    constructor(props){
        super(props);
        console.log("UserClassAPI Cmp Constructor");
        this.state = {
            userInfo: {
                login: "Default",
                bio: "Default"

            }
        }
    }

    async componentDidMount(){
        const resp = await fetch("https://api.github.com/users/praveen-tekuri");
        const json = await resp.json();
        // console.log(json);
        this.setState({
            userInfo: json
        })
        console.log("UserClassAPI Cmp Component DidMount")
    }
    
    componentDidUpdate(){
        console.log("UserClassAPI Cmp Component DidUpdate");
    }
    
    render(){
        console.log("UserClassAPI Cmp Render");
        const {login, avatar_url, bio} = this.state.userInfo;
        return (
            <div style={{margin: "30px 40px"}}>
                <h1>User Class API</h1>
                <img src={avatar_url} alt={login} style={{width: "80px", height: "80px"}} />
                <p>{login}</p>
                <p>{bio}</p>
            </div>
        )
    }
}

export default UserClassAPI;