import React from 'react';

const Viewer = ({ pdfUrl }) => {
  if (!pdfUrl) return <p>No PDF selected</p>;

  return (
    <iframe
      src={pdfUrl}
      width="100%"
      height="600px"
      title="PDF Viewer"
    ></iframe>
  );
};

export default Viewer;
