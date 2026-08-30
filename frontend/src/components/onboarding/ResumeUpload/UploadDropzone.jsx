export default function UploadDropzone({ onUpload }) {
  const handleChange = (e) => {
    if (e.target.files?.[0]) onUpload?.(e.target.files[0]);
  };
  return (
    <div className="upload-dropzone">
      <input type="file" accept=".pdf,.doc,.docx" onChange={handleChange} id="resume-file-input" />
      <label htmlFor="resume-file-input">
        <p>Drag and drop your resume here, or browse</p>
        <span>Supports PDF, DOCX (up to 5MB)</span>
      </label>
    </div>
  );
}
