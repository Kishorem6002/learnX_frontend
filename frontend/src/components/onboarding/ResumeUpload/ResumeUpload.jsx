import UploadDropzone from './UploadDropzone';
import ResumePreview from './ResumePreview';
import ExtractedSkills from './ExtractedSkills';

export default function ResumeUpload({ resumeFile, onFileUpload, extractedSkills }) {
  return (
    <div className="resume-upload-section">
      <UploadDropzone onUpload={onFileUpload} />
      {resumeFile && <ResumePreview file={resumeFile} />}
      {extractedSkills?.length > 0 && <ExtractedSkills skills={extractedSkills} />}
    </div>
  );
}
