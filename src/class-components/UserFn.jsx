import { useState } from "react"

const UserFn = ({name, location}) => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  
  const increment = () => {
    setCount1((prev) => prev + 1);
    setCount2((prev) => prev + 1);
  }
  
  return (
    <div className='userFn'>
        <h4>Name: {name}</h4>
        <h4>Location: {location}</h4>
        <h4>Contact: </h4>
        <h4>Count1: {count1}</h4>
        <h4>Count2: {count2}</h4>
        <h4>Count3: {count3}</h4>
        <button onClick={increment}>Increment</button>
    </div>
  )
}

export default UserFn