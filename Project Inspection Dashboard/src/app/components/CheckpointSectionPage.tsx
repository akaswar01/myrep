import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  getProjectData,
  getAuditById,
  getSectionById,
  getCheckpointsBySection,
  Checkpoint,
} from '../data/mockData';
import { Search, ArrowLeft, CheckCircle, AlertCircle, XCircle, MinusCircle } from 'lucide-react';

export function CheckpointSectionPage() {
  const { projectId, auditId, sectionId } = useParams<{
    projectId: string;
    auditId: string;
    sectionId: string;
  }>();
  const navigate = useNavigate();
  const project = projectId ? getProjectData(projectId) : null;
  const audit = auditId ? getAuditById(auditId) : null;
  const section = sectionId ? getSectionById(sectionId) : null;
  const checkpoints = sectionId ? getCheckpointsBySection(sectionId) : [];

  const [searchQuery, setSearchQuery] = useState('');
  const [filterRating, setFilterRating] = useState<string>('all');
  const [filterMandatory, setFilterMandatory] = useState<string>('all');
  const [filterArtifact, setFilterArtifact] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('checkpoint_sequence');

  const filteredAndSortedCheckpoints = useMemo(() => {
    let result = [...checkpoints];

    // Apply search
    if (searchQuery) {
      result = result.filter((checkpoint) =>
        checkpoint.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply filters
    if (filterRating !== 'all') {
      result = result.filter((checkpoint) => checkpoint.rating === filterRating);
    }
    if (filterMandatory !== 'all') {
      const isMandatory = filterMandatory === 'true';
      result = result.filter((checkpoint) => checkpoint.isMandatory === isMandatory);
    }
    if (filterArtifact !== 'all') {
      const hasArtifact = filterArtifact === 'true';
      result = result.filter((checkpoint) => checkpoint.artifactAvailable === hasArtifact);
    }
    if (filterPriority !== 'all') {
      result = result.filter((checkpoint) => checkpoint.priority === filterPriority);
    }
    if (filterStatus !== 'all') {
      result = result.filter((checkpoint) => checkpoint.status === filterStatus);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'checkpoint_rating':
          const ratingOrder = { red: 0, yellow: 1, green: 2, na: 3 };
          return ratingOrder[a.rating] - ratingOrder[b.rating];
        case 'checkpoint_sequence':
          return a.sequence - b.sequence;
        case 'checkpoint_name':
          return a.description.localeCompare(b.description);
        case 'efforts_required':
          return a.effortsRequired.localeCompare(b.effortsRequired);
        case 'created_at':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'updated_at':
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        default:
          return 0;
      }
    });

    return result;
  }, [checkpoints, searchQuery, filterRating, filterMandatory, filterArtifact, filterPriority, filterStatus, sortBy]);

  if (!project || !audit || !section || !projectId || !auditId || !sectionId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">Section not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(`/audit/${projectId}/${auditId}`)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Audit Type</span>
        </button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-gray-600">
            <span className="font-semibold">{audit.name}</span>
            <span>• Seq {audit.sequence}</span>
            <span>•</span>
            <span className="font-semibold">{section.name}</span>
            <span>• Seq {section.sequence}</span>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by checkpoint name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <div className="grid grid-cols-5 gap-4">
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              >
                <option value="all">All Ratings</option>
                <option value="red">Red</option>
                <option value="yellow">Yellow</option>
                <option value="green">Green</option>
                <option value="na">N/A</option>
              </select>

              <select
                value={filterMandatory}
                onChange={(e) => setFilterMandatory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              >
                <option value="all">All Mandatory</option>
                <option value="true">Mandatory</option>
                <option value="false">Optional</option>
              </select>

              <select
                value={filterArtifact}
                onChange={(e) => setFilterArtifact(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              >
                <option value="all">All Artifacts</option>
                <option value="true">Available</option>
                <option value="false">Not Available</option>
              </select>

              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              >
                <option value="all">All Priorities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="checkpoint_sequence">Sort by Sequence</option>
                <option value="checkpoint_rating">Sort by Rating</option>
                <option value="checkpoint_name">Sort by Name</option>
                <option value="efforts_required">Sort by Efforts Required</option>
                <option value="created_at">Sort by Created Date</option>
                <option value="updated_at">Sort by Updated Date</option>
              </select>
            </div>
          </div>
        </div>

        {/* Checkpoint Cards */}
        <div className="space-y-6 pb-20">
          {filteredAndSortedCheckpoints.map((checkpoint) => (
            <CheckpointCard key={checkpoint.id} checkpoint={checkpoint} />
          ))}
        </div>

        {filteredAndSortedCheckpoints.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No checkpoints found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}

function CheckpointCard({ checkpoint }: { checkpoint: Checkpoint }) {
  const ratingConfig = {
    red: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-300' },
    yellow: { icon: AlertCircle, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-300' },
    green: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-300' },
    na: { icon: MinusCircle, color: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-300' },
  };

  const priorityColor = {
    critical: 'bg-red-100 text-red-800',
    high: 'bg-orange-100 text-orange-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-blue-100 text-blue-800',
  };

  const statusColor = {
    open: 'bg-gray-100 text-gray-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    resolved: 'bg-green-100 text-green-800',
    closed: 'bg-purple-100 text-purple-800',
  };

  const config = ratingConfig[checkpoint.rating];
  const Icon = config.icon;

  return (
    <div className={`bg-white rounded-lg shadow-lg border-l-4 ${config.border} p-6`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <Icon className={`w-6 h-6 ${config.color} flex-shrink-0 mt-1`} />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-semibold text-gray-600">Checkpoint #{checkpoint.sequence}</span>
              {checkpoint.isMandatory && (
                <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-xs font-semibold rounded">
                  Mandatory
                </span>
              )}
            </div>
            <p className="text-gray-900 leading-relaxed">{checkpoint.description}</p>
          </div>
        </div>
      </div>

      {/* Metadata Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
        <div>
          <div className="text-xs text-gray-600 mb-1">Efforts Required</div>
          <div className="font-semibold text-gray-900">{checkpoint.effortsRequired}</div>
        </div>
        <div>
          <div className="text-xs text-gray-600 mb-1">Rating</div>
          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded font-semibold text-sm ${config.bg} ${config.color}`}>
            {checkpoint.rating.toUpperCase()}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-600 mb-1">Priority</div>
          <div className={`inline-flex px-2 py-1 rounded text-xs font-semibold ${priorityColor[checkpoint.priority]}`}>
            {checkpoint.priority.charAt(0).toUpperCase() + checkpoint.priority.slice(1)}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-600 mb-1">Status</div>
          <div className={`inline-flex px-2 py-1 rounded text-xs font-semibold ${statusColor[checkpoint.status]}`}>
            {checkpoint.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-600 mb-1">Artifact Available</div>
          <div className="font-semibold text-gray-900">
            {checkpoint.artifactAvailable ? (
              <span className="text-green-600">✓ Yes</span>
            ) : (
              <span className="text-red-600">✗ No</span>
            )}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-600 mb-1">Last Updated</div>
          <div className="text-sm text-gray-900">
            {new Date(checkpoint.updatedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </div>
        </div>
      </div>

      {/* Additional Info */}
      {(checkpoint.deliveryResponse || checkpoint.auditorComments) && (
        <div className="mb-4 space-y-2">
          {checkpoint.deliveryResponse && (
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-xs font-semibold text-blue-900 mb-1">Delivery Response</div>
              <p className="text-sm text-blue-800">{checkpoint.deliveryResponse}</p>
            </div>
          )}
          {checkpoint.auditorComments && (
            <div className="p-3 bg-amber-50 rounded-lg">
              <div className="text-xs font-semibold text-amber-900 mb-1">Auditor Comments</div>
              <p className="text-sm text-amber-800">{checkpoint.auditorComments}</p>
            </div>
          )}
        </div>
      )}

      {/* Recommendation */}
      <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
        <div className="flex items-start gap-2 mb-2">
          <div className="text-sm font-semibold text-indigo-900">💡 Recommendation</div>
        </div>
        <p className="text-sm text-indigo-900 leading-relaxed">{checkpoint.recommendation}</p>
      </div>
    </div>
  );
}
