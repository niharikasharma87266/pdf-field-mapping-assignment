import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { useDispatch, useSelector } from "react-redux";
import { addAnnotation } from "../store/annotationSlice";
import { useSaveAnnotationsMutation } from "../services/annotationService";
import PdfUpload from "../components/PdfUploader";

// Worker setup
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

export default function MappingPage() {
  const dispatch = useDispatch();
  const annotations = useSelector((state) => state.annotations.list);
  const file = useSelector((state) => state.annotations.selectedPdf);

  const [numPages, setNumPages] = useState(null);
  const [drawing, setDrawing] = useState(null);
  const [formData, setFormData] = useState({
    field_name: "",
    field_header: "",
    field_type: "CharField",
    required: false,
    max_length: 50,
  });

  const [saveAnnotations] = useSaveAnnotationsMutation();

  const onDocumentLoadSuccess = ({ numPages }) => setNumPages(numPages);

  const handleMouseDown = (e, pageNumber) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setDrawing({
      startX: e.clientX - rect.left,
      startY: e.clientY - rect.top,
      page: pageNumber,
    });
  };

  const handleMouseUp = (e, pageNumber) => {
    if (!drawing) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const endX = e.clientX - rect.left;
    const endY = e.clientY - rect.top;

    const newAnnotation = {
      process: 49,
      form_id: 20,
      field_id: Date.now(),
      field_name: formData.field_name,
      field_header: formData.field_header,
      bbox: [drawing.startX, drawing.startY, endX, endY],
      page: pageNumber,
      scale: 1.0,
      field_type: formData.field_type,
      metadata: { required: formData.required, max_length: formData.max_length },
    };

    dispatch(addAnnotation(newAnnotation));
    setDrawing(null);
  };

  const handleSave = async () => {
    await saveAnnotations(annotations);
    alert("Annotations saved!");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">PDF Field Mapping</h1>

      {/*  Mapping Form */}
      <div className="bg-white p-4 rounded shadow mb-6 w-full max-w-2xl">
        <h2 className="text-lg font-semibold mb-3">Field Mapping</h2>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="field_name"
            placeholder="Field Name"
            value={formData.field_name}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="field_header"
            placeholder="Field Header"
            value={formData.field_header}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <select
            name="field_type"
            value={formData.field_type}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="CharField">CharField</option>
            <option value="NumberField">NumberField</option>
            <option value="DateField">DateField</option>
          </select>
          <input
            type="number"
            name="max_length"
            placeholder="Max Length"
            value={formData.max_length}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="required"
              checked={formData.required}
              onChange={handleChange}
            />
            <span>Required</span>
          </label>
        </div>
        <p className="text-gray-500 text-sm mt-2">
           Pehle form fill karo, fir PDF par area select karke mapping add hogi.
        </p>
      </div>

      {file ? (
        <div className="flex flex-col items-center space-y-6">
          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}
            className="border shadow-lg bg-white p-4"
          >
            {Array.from(new Array(numPages), (el, index) => (
              <div
                key={index}
                className="relative mb-4"
                onMouseDown={(e) => handleMouseDown(e, index + 1)}
                onMouseUp={(e) => handleMouseUp(e, index + 1)}
              >
                <Page pageNumber={index + 1} className="shadow-md" />

                {/*  Draw existing annotations */}
                {annotations
                  .filter((a) => a.page === index + 1)
                  .map((a, i) => (
                    <div
                      key={i}
                      className="absolute border-2 border-red-500 bg-red-200 bg-opacity-20"
                      style={{
                        left: Math.min(a.bbox[0], a.bbox[2]),
                        top: Math.min(a.bbox[1], a.bbox[3]),
                        width: Math.abs(a.bbox[2] - a.bbox[0]),
                        height: Math.abs(a.bbox[3] - a.bbox[1]),
                      }}
                    >
                      <span className="text-xs bg-white px-1">{a.field_name}</span>
                    </div>
                  ))}
              </div>
            ))}
          </Document>

          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700"
          >
             Save Annotations
          </button>

          <div className="bg-gray-100 w-full max-w-2xl p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-2">Current Annotations</h2>
            <pre className="text-sm overflow-x-auto">
              {JSON.stringify(annotations, null, 2)}
            </pre>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-4">
          <PdfUpload />
          <p className="text-gray-600">Please upload/select a PDF to start mapping.</p>
        </div>
      )}
    </div>
  );
}
