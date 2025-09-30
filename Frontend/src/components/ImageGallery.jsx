import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { toast } from 'react-toastify';


const ImageGallery = () => {
    
    const[loading, setLoading] = useState(false);
    const [imageList, setImageList] = useState([]);
     
    const fetchImages = async()=>{
      try {
        const url =`http://localhost:8080/api/images`;
        const result = await fetch(url);
        const {data} = await result.json();
        setImageList(data);
        } catch (error) {
        alert('Internal server Error, please try again')
      }
    }
  
    useEffect(()=>{
      fetchImages();
    },[]);


  return (
    <div className=''>
      <h1 className='m-5'><b>Image Gallery</b></h1>
      {/* FOR DROP DOWN */}
      <div className='flex-col items-center p-3 border border-r '>
        <input type='file' className='p-2 border border-r m-4'/>
        <p className=''>Drag & Drop Image here..</p>
      </div>

    {/* For image List */}
      <div>
        {
          imageList.map((image, index)=>(
            <div key={index}>
              <Link to= {`${image._id}`}>
              <img src={image.imageURL} alt={image.originalName}></img>
              <p>{image.originalName}</p>
              </Link>
            </div>
          ))
        }
      </div>

      <ToastContainer
      position='top-right'
      autoClose={3000}
      hideProgressBar={false}
      />
    </div>
  )
}

export default ImageGallery
