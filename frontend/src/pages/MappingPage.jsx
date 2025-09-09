// src/pages/MappingPage.js
import React, { useState } from "react";
import { useSaveAnnotationsMutation } from "../services/annotationService";

const MappingPage = () => {
  const [pdfFile, setPdfFile] = useState(null);
  const [fieldData, setFieldData] = useState([]);
  const [saveAnnotations] = useSaveAnnotationsMutation();

  const handleUpload = (e) => {
    setPdfFile(URL.createObjectURL(e.target.files[0]));
  };

  const handleSelectBBox = () => {
    const fieldName = prompt("Enter field name");
    if (!fieldName) return;
    const x1 = parseInt(prompt("x1")), y1 = parseInt(prompt("y1"));
    const x2 = parseInt(prompt("x2")), y2 = parseInt(prompt("y2"));
    setFieldData([...fieldData, { field_name: fieldName, bbox: [x1, y1, x2, y2], page: 1 }]);
  };

  const handleSave = async () => {
    const payload = fieldData.map((f, idx) => ({
      process: 49,
      form_id: 20,
      field_id: idx + 1,
      field_name: f.field_name,
      field_header: f.field_name,
      bbox: f.bbox,
      page: f.page,
      scale: 1,
      field_type: "CharField",
      metadata: { required: true, max_length: 50 },
    }));
    await saveAnnotations(payload);
    alert("Annotations saved!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>PDF Field Mapping</h1>
      <input type="file" accept="application/pdf" onChange={handleUpload} />
      {pdfFile && (
        <div style={{ margin: "20px 0" }}>
          <button onClick={handleSelectBBox}>Add Field Bounding Box</button>
        </div>
      )}
      <button onClick={handleSave}>Save Annotations</button>
      <pre>{JSON.stringify(fieldData, null, 2)}</pre>
    </div>
  );
};

export default MappingPage;
