import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useChat } from '../context/ChatContext';
import { getProjectData } from '../data/mockData';
import { Search } from 'lucide-react';

export function ProjectInputPage() {
  const [projectId, setProjectId] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { startInspection } = useChat();

  const handleRunInspection = async () => {
    setError('');
    
    if (!projectId.trim()) {
      setError('Please enter a project ID');
      return;
    }

    const project = getProjectData(projectId.trim());
    
    if (!project) {
      setError('Project not found. Try: PRJ-2026-001 or PRJ-2026-002');
      return;
    }

    // Start the LLM inspection and show chat
    await startInspection(projectId.trim());
    
    // Navigate to dashboard after a short delay
    setTimeout(() => {
      navigate(`/dashboard/${projectId.trim()}`);
    }, 100);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Search className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Project Inspection
            </h1>
            <p className="text-gray-600">
              Enter a project ID to begin the audit inspection
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="projectId" className="block text-sm font-medium text-gray-700 mb-2">
                Project ID
              </label>
              <input
                id="projectId"
                type="text"
                value={projectId}
                onChange={(e) => {
                  setProjectId(e.target.value);
                  setError('');
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleRunInspection();
                  }
                }}
                placeholder="e.g., PRJ-2026-001"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}
            </div>

            <button
              onClick={handleRunInspection}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
            >
              Run Inspection
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 text-center mb-2">Sample Project IDs:</p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setProjectId('PRJ-2026-001')}
                className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
              >
                PRJ-2026-001 - Enterprise Banking Portal
              </button>
              <button
                onClick={() => setProjectId('PRJ-2026-002')}
                className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
              >
                PRJ-2026-002 - Healthcare Management System
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
