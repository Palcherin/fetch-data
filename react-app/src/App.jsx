
import './App.css'
import axios  from 'axios'
import {  useState } from 'react'


function App() {
  const [name, setName] = useState("");
  const [predictedAge, setPredictedAge]=useState(null);
  
  const fetchdata=()=>{
    axios.get(`https://api.agify.io?name=${name}`)
    .then((response)=>{
      setPredictedAge(response.data);
    })
    .catch((error)=>{
      console.error("Error fetching data:", error);
    });
  }
 
  return (
    <>
      <div>
        <input placeholder='Name' onChange={(event)=>{setName(event.target.value)}}/>
        <button onClick={fetchdata}>Predict Age</button>
        
        <div> 
          {/* {predictedAge && <h3>Predicted Age: {predictedAge}</h3>}
          {predictedAge && <h3>Predicted Age: {predictedAge.name}</h3>} */}
          <h1>Name:{predictedAge?.name}</h1>
          <h1>Age:{predictedAge?.age}</h1>
          
        </div>
        
      </div>
    </>
  )
}

export default App
