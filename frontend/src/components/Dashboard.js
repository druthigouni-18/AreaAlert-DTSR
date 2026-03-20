import { useState } from "react";
import "./styles.css";

function Dashboard() {

const [type,setType] = useState("");
const [name,setName] = useState("");
const [desc,setDesc] = useState("");
const [location,setLocation] = useState("");
const [reporter,setReporter] = useState("");
const [photo,setPhoto] = useState(null);
const [status,setStatus] = useState("");

const sendAlert = async () => {

  const formData = new FormData();

  formData.append("type",type);
  formData.append("name",name);
  formData.append("desc",desc);
  formData.append("location",location);
  formData.append("reporter",reporter);

  if(photo){
    formData.append("photo",photo);
  }

  try{

    const res = await fetch("http://localhost:5000/send-alert",{
      method:"POST",
      body:formData
    });

    const data = await res.json();

    setStatus(data.message);

  }
  catch(error){

    console.log(error);
    setStatus("Error sending alert");

  }

};

return(

<div className="card dashboard">

<h2 className="title">Police Alert Dashboard</h2>

<label>Alert Type</label>
<select onChange={(e)=>setType(e.target.value)}>
<option value="">Select</option>
<option value="Missing Person">Missing Person</option>
<option value="Stolen Vehicle">Stolen Vehicle</option>
<option value="Crime Alert">Crime Alert</option>
</select>

<label>Name / Item</label>
<input
placeholder="Enter name or vehicle"
onChange={(e)=>setName(e.target.value)}
/>

<label>Description</label>
<textarea
placeholder="Enter details"
onChange={(e)=>setDesc(e.target.value)}
/>

<label>Pincode</label>
<input
placeholder="Enter area pincode"
onChange={(e)=>setLocation(e.target.value)}
/>

<label>Reporter Contact</label>
<input
placeholder="Enter phone number"
onChange={(e)=>setReporter(e.target.value)}
/>

<label>Upload Photo</label>
<input
type="file"
onChange={(e)=>setPhoto(e.target.files[0])}
/>

<button onClick={sendAlert}>
Send Alert
</button>

<p className="status">{status}</p>

</div>

);

}

export default Dashboard;