import { useEffect, useState } from "react";
import "./MandiPrices.css";

function MandiPrices() {

const [crop,setCrop] = useState("Wheat");
const [data,setData] = useState([]);
const [loading,setLoading] = useState(false);
const [error,setError] = useState("");


// 🔑 PUT YOUR API KEY HERE
const API_KEY = "YOUR_API_KEY_HERE";


useEffect(()=>{
fetchPrices();
},[crop]);


const fetchPrices = async ()=>{

try{

setLoading(true);
setError("");

const res = await fetch(
`https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=${API_KEY}&format=json&filters[commodity]=${crop}`
);

const json = await res.json();

setData(json.records.slice(0,10)); // show top 10 mandis

}
catch(err){
setError("Failed to load mandi prices");
}
finally{
setLoading(false);
}

};


return (

<div className="mandi-card">

<h2>🌾 Live Mandi Prices</h2>


{/* SELECT CROP */}
<select
value={crop}
onChange={(e)=>setCrop(e.target.value)}
className="crop-select"
>
<option>Wheat</option>
<option>Rice</option>
<option>Maize</option>
<option>Gram</option>
<option>Soyabean</option>
<option>Mustard</option>
</select>



{/* LOADING */}
{loading && <div className="loader"></div>}


{/* ERROR */}
{error && <p className="error">{error}</p>}



{/* TABLE */}
<div className="mandi-table">

{data.map((item,i)=>(
<div key={i} className="mandi-row">

<div>
<h4>{item.market}</h4>
<p>{item.state}</p>
</div>

<div className="price">

<p>Min: ₹{item.min_price}</p>
<p className="modal">Modal: ₹{item.modal_price}</p>
<p>Max: ₹{item.max_price}</p>

</div>

</div>
))}

</div>

</div>
);
}

export default MandiPrices;
