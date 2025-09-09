import React, { useState } from 'react';

const AnnotationForm = ({ onSubmit }) => {
  const [annotation, setAnnotation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (annotation.trim() !== '') {
      onSubmit(annotation);
      setAnnotation('');
    } else {
      alert("Annotation cannot be empty");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        value={annotation}
        onChange={(e) => setAnnotation(e.target.value)}
        placeholder="Enter annotation here"
      />
      <button type="submit">Add Annotation</button>
    </form>
  );
};

export default AnnotationForm;
