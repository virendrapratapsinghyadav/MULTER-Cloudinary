import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const ImageDetails = () => {

  const {id} = useParams();
  const [ImageDetails, setImageDetails] = useState(null);
   
  const fetchImageDetails = async()=>{
    try {
      const url =`http://localhost:8080/api/images/${id}`;
      const result = await fetch(url);
      const {data} = await result.json();
      setImageDetails(data);
      } catch (error) {
      alert('Internal server Error, please try again')
    }
  }

  useEffect(()=>{
    fetchImageDetails();
  },[id]);


  return (
    <div>
      <Link className=''>Back to gallery</Link>
      <h1>{ImageDetails?.originalName}</h1>
      <img
      src={ImageDetails?.url}
      alt={ImageDetails?.originalName}
      ></img>
      <p><strong>Image Type : </strong>{ImageDetails?.mimeType}</p>
      <p><strong>Image Size : </strong>{ImageDetails?.size}</p>
    </div>
  )
}

export default ImageDetails
