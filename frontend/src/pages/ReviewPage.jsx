import React from "react";
import { useFetchAnnotationsMutation } from "../services/annotationService";

export default function ReviewPage() {
  const [fetchAnnotations] = useFetchAnnotationsMutation();

  const handleFetch = async () => {
    const res = await fetchAnnotations({ process_id: 49, form_id: 20 }).unwrap();
    console.log("Fetched:", res);
  };

  return (
    <div>
      <h2>Review Annotations</h2>
      <button onClick={handleFetch}>Fetch Annotations</button>
    </div>
  );
}
