import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router';
import { getProjectData, getAuditsByProject, AuditType } from '../data/mockData';
import { Search, Filter, ArrowUpDown, LayoutDashboard, FileText, AlertTriangle, Target, Settings } from 'lucide-react';

export function DashboardPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const project = projectId ? getProjectData(projectId) : null;
  const audits = projectId ? getAuditsByProject(projectId) : [];

  const [searchQuery, setSearchQuery] = useState('');
  const [filterApproach, setFilterApproach] = useState<string>('all');
  const [filterRating, setFilterRating] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('audit_sequence');

  const filteredAndSortedAudits = useMemo(() => {
    let result = [...audits];

    // Apply filters
    if (searchQuery) {
      result = result.filter((audit) =>
        audit.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (filterApproach !== 'all') {
      result = result.filter((audit) => audit.approach === filterApproach);
    }
    if (filterRating !== 'all') {
      result = result.filter((audit) => audit.rating === filterRating);
    }
    if (filterStatus !== 'all') {
      result = result.filter((audit) => audit.status === filterStatus);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'audit_rating':
          const ratingOrder = { red: 0, yellow: 1, green: 2 };
          return ratingOrder[a.rating] - ratingOrder[b.rating];
        case 'audit_sequence':
          return a.sequence - b.sequence;
        case 'audit_name':
          return a.name.localeCompare(b.name);
        case 'audit_date':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'audit_closure_date':
          if (!a.closureDate && !b.closureDate) return 0;
          if (!a.closureDate) return 1;
          if (!b.closureDate) return -1;
          return new Date(a.closureDate).getTime() - new Date(b.closureDate).getTime();
        default:
          return 0;
      }
    });

    return result;
  }, [audits, searchQuery, filterApproach, filterRating, filterStatus, sortBy]);

  if (!project || !projectId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">Project not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 p-4">
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition">
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-blue-600 bg-blue-50 rounded-lg">
            <FileText className="w-5 h-5" />
            <span className="font-medium">Audits</span>
          </button>
          <button disabled className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 cursor-not-allowed rounded-lg">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Risks</span>
          </button>
          <button disabled className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 cursor-not-allowed rounded-lg">
            <Target className="w-5 h-5" />
            <span className="font-medium">Goals</span>
          </button>
          <button disabled className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 cursor-not-allowed rounded-lg">
            <Settings className="w-5 h-5" />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
          <p className="text-gray-600">Project ID: {projectId}</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
            <div className="text-sm text-gray-600 mb-1">Red Checkpoints</div>
            <div className="text-3xl font-bold text-red-600">{project.totalCheckpoints.red}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
            <div className="text-sm text-gray-600 mb-1">Yellow Checkpoints</div>
            <div className="text-3xl font-bold text-yellow-600">{project.totalCheckpoints.yellow}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
            <div className="text-sm text-gray-600 mb-1">Green Checkpoints</div>
            <div className="text-3xl font-bold text-green-600">{project.totalCheckpoints.green}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-gray-500">
            <div className="text-sm text-gray-600 mb-1">N/A Checkpoints</div>
            <div className="text-3xl font-bold text-gray-600">{project.totalCheckpoints.na}</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search audit type..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
            <div>
              <select
                value={filterApproach}
                onChange={(e) => setFilterApproach(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="all">All Approaches</option>
                <option value="manual">Manual</option>
                <option value="automated">Automated</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="all">All Ratings</option>
                <option value="red">Red</option>
                <option value="yellow">Yellow</option>
                <option value="green">Green</option>
              </select>
            </div>
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="audit_sequence">Sort by Sequence</option>
                <option value="audit_rating">Sort by Rating</option>
                <option value="audit_name">Sort by Name</option>
                <option value="audit_date">Sort by Date</option>
                <option value="audit_closure_date">Sort by Closure</option>
              </select>
            </div>
          </div>
        </div>

        {/* Audit Type Cards */}
        <div className="grid grid-cols-2 gap-6 auto-rows-min pb-20">
          {filteredAndSortedAudits.map((audit) => (
            <AuditCard key={audit.id} audit={audit} projectId={projectId} navigate={navigate} />
          ))}
        </div>

        {filteredAndSortedAudits.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No audits found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}

function AuditCard({ audit, projectId, navigate }: { audit: AuditType; projectId: string; navigate: any }) {
  const ratingColor = {
    red: 'bg-red-100 text-red-800 border-red-300',
    yellow: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    green: 'bg-green-100 text-green-800 border-green-300',
  };

  return (
    <div
      onClick={() => navigate(`/audit/${projectId}/${audit.id}`)}
      className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer border border-gray-200 p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{audit.name}</h3>
          <p className="text-sm text-gray-600">Sequence: {audit.sequence}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${ratingColor[audit.rating]}`}>
          {audit.rating.toUpperCase()}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Total Sections:</span>
          <span className="font-semibold text-gray-900">{audit.totalSections}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Approach:</span>
          <span className="font-semibold text-gray-900 capitalize">{audit.approach}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Status:</span>
          <span className="font-semibold text-gray-900 capitalize">{audit.status}</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="text-xs text-gray-600 mb-1">Red</div>
          <div className="text-lg font-bold text-red-600">{audit.checkpoints.red}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-600 mb-1">Yellow</div>
          <div className="text-lg font-bold text-yellow-600">{audit.checkpoints.yellow}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-600 mb-1">Green</div>
          <div className="text-lg font-bold text-green-600">{audit.checkpoints.green}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-600 mb-1">N/A</div>
          <div className="text-lg font-bold text-gray-600">{audit.checkpoints.na}</div>
        </div>
      </div>
    </div>
  );
}
