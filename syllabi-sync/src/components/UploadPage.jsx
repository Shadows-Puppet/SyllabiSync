import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setLoading(true);
      
      const formData = new FormData();
      formData.append('file', selectedFile);
      
      try {
        // Replace with your actual backend endpoint
        const response = await fetch('http://localhost:3001/api/extract-events', {
          method: 'POST',
          body: formData
        });
        
        const data = await response.json();
        
        // Navigate to events page with extracted events
        navigate('/events', { state: { events: data.events } });
        
      } catch (error) {
        console.error('Error uploading file:', error);
        alert('Failed to process file. Please try again.');
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#FAF9F6' }}>
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-12 text-gray-800">
          Upload Your Syllabus
        </h1>
        
        <label 
          htmlFor="file-upload" 
          className={`inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-white rounded-2xl cursor-pointer transition-all duration-200 ${
            loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 hover:shadow-xl'
          }`}
          style={{ backgroundColor: '#7C3AED' }}
        >
          <Upload size={24} />
          {loading ? 'Processing...' : 'Choose File'}
        </label>
        
        <input
          id="file-upload"
          type="file"
          onChange={handleFileChange}
          className="hidden"
          disabled={loading}
          accept=".pdf,.doc,.docx"
        />
        
        {file && !loading && (
          <p className="mt-6 text-gray-600 text-sm">
            Selected: {file.name}
          </p>
        )}
        
        {loading && (
          <p className="mt-6 text-purple-600 text-sm font-medium">
            Extracting events from your syllabus...
          </p>
        )}
      </div>
    </div>
  );
}