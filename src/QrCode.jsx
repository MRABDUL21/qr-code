import { useState } from "react"

export const QrCode = () => {

  const[img,setImg]=useState("")
  const[loading, setLoading]=useState(false)
  const[qrData, setQrData]=useState("")
  const[qrSize, setQrSize]= useState("")




const generateQrCode= async()=> {
   setLoading(true);
    try{
      const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
      setImg(url)
    }catch(error){
      console.error("Error generating QR Code", error)
    }finally{
      setLoading(false)
    }
  }
  const downloadQR=()=> {
    fetch(img)
    .then((response)=> response.blob())
    .then((blob)=>{
      const link =document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download= "qrcode.png"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    })
  
  }
  return (
    <div className="app-container">
      <h1>QR CODE GENERATOR</h1>
     
      {img && <img src={img}
        alt="QR Code"
           className="img"/>}
       {loading && <p>Please wait..</p>}     
      <div>
        <label htmlFor="dataInput" 
               className="input-label"
               >Data for QR code:</label>
        <input type="text" 
               id="dataInput"
               value={qrData}
               onChange={(e)=>setQrData(e.target.value)}
               placeholder="Paste Your URL"/> 

        <label htmlFor="sizeInput" 
               className="input-label"
               >Image size (eg:150):</label>
        <input type="text" 
               id="sizeInput"
               value={qrSize}
               onChange={(e)=>setQrSize(e.target.value)}
               placeholder="Enter image size"/>    
        <button className="generate-button" disabled={loading} onClick={generateQrCode}>Generate QR Code</button>
        <button className="download-button" onClick={downloadQR}>Download QR Code</button>   

                       
        <p>Designed By <span>Abdulmuneer</span></p>
      </div>
    </div>
  )
}
