import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router';
import { getProjectData, getAuditById, getSectionsByAudit, CheckpointSection } from '../data/mockData';
import { Search, ArrowUpDown, ArrowLeft } from 'lucide-react';

export function AuditTypePage() {
  const { projectId, auditId } = useParams<{ projectId: string; auditId: string }>();
  const navigate = useNavigate();
  const project = projectId ? getProjectData(projectId) : null;
  const audit = auditId ? getAuditById(auditId) : null;
  const sections = auditId ? getSectionsByAudit(auditId) : [];

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<string>('checkpoint_sequence');

  const filteredAndSortedSections = useMemo(() => {
    let result = [...sections];

    // Apply search
    if (searchQuery) {
      result = result.filter((section) =>
        section.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'checkpoint_sequence':
          return a.sequence - b.sequence;
        case 'vulnerability_score':
          return b.vulnerabilityScore - a.vulnerabilityScore;
        case 'checkpoint_section_name':
          return a.name.localeCompare(b.name);
        case 'red_yellow_green_count':
          const aTotal = a.checkpoints.red + a.checkpoints.yellow + a.checkpoints.green;
          const bTotal = b.checkpoints.red + b.checkpoints.yellow + b.checkpoints.green;
          return bTotal - aTotal;
        default:
          return 0;
      }
    });

    return result;
  }, [sections, searchQuery, sortBy]);

  if (!project || !audit || !projectId || !auditId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">Audit type not found</p>
      </div>
    );
  }

  const totalCheckpoints = {
    red: sections.reduce((sum, s) => sum + s.checkpoints.red, 0),
    yellow: sections.reduce((sum, s) => sum + s.checkpoints.yellow, 0),
    green: sections.reduce((sum, s) => sum + s.checkpoints.green, 0),
    na: sections.reduce((sum, s) => sum + s.checkpoints.na, 0),
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(`/dashboard/${projectId}`)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
          <p className="text-gray-600">Project ID: {projectId}</p>
          <div className="mt-2 flex items-center gap-2">
            <h2 className="text-xl font-semibold text-gray-800">{audit.name}</h2>
            <span className="text-gray-600">• Sequence {audit.sequence}</span>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
            <div className="text-sm text-gray-600 mb-1">Red Checkpoints</div>
            <div className="text-3xl font-bold text-red-600">{totalCheckpoints.red}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
            <div className="text-sm text-gray-600 mb-1">Yellow Checkpoints</div>
            <div className="text-3xl font-bold text-yellow-600">{totalCheckpoints.yellow}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
            <div className="text-sm text-gray-600 mb-1">Green Checkpoints</div>
            <div className="text-3xl font-bold text-green-600">{totalCheckpoints.green}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-gray-500">
            <div className="text-sm text-gray-600 mb-1">N/A Checkpoints</div>
            <div className="text-3xl font-bold text-gray-600">{totalCheckpoints.na}</div>
          </div>
        </div>

        {/* Search and Sort */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search section by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="checkpoint_sequence">Sort by Sequence</option>
                <option value="vulnerability_score">Sort by Vulnerability Score</option>
                <option value="checkpoint_section_name">Sort by Name</option>
                <option value="red_yellow_green_count">Sort by Total Count</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section Cards */}
        <div className="grid grid-cols-2 gap-6 pb-20">
          {filteredAndSortedSections.map((section) => (
            <SectionCard
              key={section.id}
              section={section}
              projectId={projectId}
              auditId={auditId}
              navigate={navigate}
            />
          ))}
        </div>

        {filteredAndSortedSections.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No sections found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}

function SectionCard({
  section,
  projectId,
  auditId,
  navigate,
}: {
  section: CheckpointSection;
  projectId: string;
  auditId: string;
  navigate: any;
}) {
  const getVulnerabilityColor = (score: number) => {
    if (score >= 8) return 'text-red-600 bg-red-100';
    if (score >= 6) return 'text-orange-600 bg-orange-100';
    if (score >= 4) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  return (
    <div
      onClick={() => navigate(`/section/${projectId}/${auditId}/${section.id}`)}
      className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer border border-gray-200 p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{section.name}</h3>
          <p className="text-sm text-gray-600">Sequence: {section.sequence}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getVulnerabilityColor(section.vulnerabilityScore)}`}>
          Vuln: {section.vulnerabilityScore}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="text-xs text-gray-600 mb-1">Red</div>
          <div className="text-lg font-bold text-red-600">{section.checkpoints.red}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-600 mb-1">Yellow</div>
          <div className="text-lg font-bold text-yellow-600">{section.checkpoints.yellow}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-600 mb-1">Green</div>
          <div className="text-lg font-bold text-green-600">{section.checkpoints.green}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-600 mb-1">N/A</div>
          <div className="text-lg font-bold text-gray-600">{section.checkpoints.na}</div>
        </div>
      </div>
    </div>
  );
}
