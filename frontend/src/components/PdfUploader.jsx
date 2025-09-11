import React from "react";
import { useDispatch } from "react-redux";
import { setPdf } from "../store/annotationSlice";

export default function PdfUploader() {
  const dispatch = useDispatch();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const fileUrl = URL.createObjectURL(file);

      console.log("File selected:", file);      
      console.log(" Blob URL:", fileUrl);       

      dispatch(setPdf(fileUrl));
      console.log(" Dispatched setPdf");         
    }
  };

  return (
    <div>
      <input type="file" accept="application/pdf" onChange={handleFileChange} />
    </div>
  );
}

















