import React, { useState } from "react";
import { useFetchAnnotationsMutation } from "../services/annotationService";

const ReviewPage = () => {
  const [fetchAnnotations, { data, isLoading }] = useFetchAnnotationsMutation();
  console.log(fetchAnnotations)
  const [selected, setSelected] = useState(null);

  const handleFetch = async () => {
    const payload = { process_id: 49, form_id: 20 }; // 👈 test payload
    await fetchAnnotations(payload);
  };

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div style={{ flex: 1 }}>
        <h2>Form Fields</h2>
        <button onClick={handleFetch}>Fetch Annotations</button>

        {isLoading && <p>Loading...</p>}
        {data &&
          data.map((field) => (
            <div
              key={field.id}
              onClick={() => setSelected(field.annotation)}
              style={{
                border: "1px solid #ccc",
                padding: "8px",
                margin: "5px 0",
                cursor: "pointer",
              }}
            >
              <b>{field.field_name}</b> ({field.field_type})
            </div>
          ))}
      </div>

      <div style={{ flex: 2, border: "1px solid gray", minHeight: "400px" }}>
        <h2>PDF Preview (Demo Box)</h2>
        {selected && (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "400px",
              background: "#f9f9f9",
            }}
          >
            {/* just demo rectangle */}
            <div
              style={{
                position: "absolute",
                left: `${selected.bbox.x1 * 100}%`,
                top: `${selected.bbox.y1 * 100}%`,
                width: `${(selected.bbox.x2 - selected.bbox.x1) * 100}%`,
                height: `${(selected.bbox.y2 - selected.bbox.y1) * 100}%`,
                border: "2px solid red",
              }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewPage;
