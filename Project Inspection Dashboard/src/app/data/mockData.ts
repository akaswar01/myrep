// Mock data for the audit inspection application

export interface Project {
  id: string;
  name: string;
  totalCheckpoints: {
    red: number;
    yellow: number;
    green: number;
    na: number;
  };
}

export interface AuditType {
  id: string;
  projectId: string;
  name: string;
  sequence: number;
  approach: 'manual' | 'automated' | 'hybrid';
  rating: 'red' | 'yellow' | 'green';
  status: 'pending' | 'in-progress' | 'completed';
  totalSections: number;
  checkpoints: {
    red: number;
    yellow: number;
    green: number;
    na: number;
  };
  date: string;
  closureDate: string | null;
}

export interface CheckpointSection {
  id: string;
  auditId: string;
  name: string;
  sequence: number;
  vulnerabilityScore: number;
  checkpoints: {
    red: number;
    yellow: number;
    green: number;
    na: number;
  };
}

export interface Checkpoint {
  id: string;
  sectionId: string;
  description: string;
  sequence: number;
  effortsRequired: string;
  rating: 'red' | 'yellow' | 'green' | 'na';
  isMandatory: boolean;
  artifactAvailable: boolean;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  recommendation: string;
  deliveryResponse?: string;
  auditorComments?: string;
  createdAt: string;
  updatedAt: string;
}

export const mockProjects: Record<string, Project> = {
  'PRJ-2026-001': {
    id: 'PRJ-2026-001',
    name: 'Enterprise Banking Portal',
    totalCheckpoints: {
      red: 23,
      yellow: 45,
      green: 67,
      na: 10,
    },
  },
  'PRJ-2026-002': {
    id: 'PRJ-2026-002',
    name: 'Healthcare Management System',
    totalCheckpoints: {
      red: 15,
      yellow: 32,
      green: 89,
      na: 8,
    },
  },
};

export const mockAuditTypes: AuditType[] = [
  {
    id: 'AUD-001',
    projectId: 'PRJ-2026-001',
    name: 'Security Architecture Review',
    sequence: 1,
    approach: 'hybrid',
    rating: 'red',
    status: 'in-progress',
    totalSections: 8,
    checkpoints: { red: 12, yellow: 15, green: 20, na: 3 },
    date: '2026-03-15',
    closureDate: null,
  },
  {
    id: 'AUD-002',
    projectId: 'PRJ-2026-001',
    name: 'Code Quality Assessment',
    sequence: 2,
    approach: 'automated',
    rating: 'yellow',
    status: 'in-progress',
    totalSections: 6,
    checkpoints: { red: 5, yellow: 18, green: 25, na: 2 },
    date: '2026-03-20',
    closureDate: null,
  },
  {
    id: 'AUD-003',
    projectId: 'PRJ-2026-001',
    name: 'Performance Testing',
    sequence: 3,
    approach: 'manual',
    rating: 'yellow',
    status: 'completed',
    totalSections: 5,
    checkpoints: { red: 3, yellow: 8, green: 15, na: 2 },
    date: '2026-03-10',
    closureDate: '2026-03-28',
  },
  {
    id: 'AUD-004',
    projectId: 'PRJ-2026-001',
    name: 'Compliance Validation',
    sequence: 4,
    approach: 'manual',
    rating: 'green',
    status: 'completed',
    totalSections: 4,
    checkpoints: { red: 0, yellow: 2, green: 5, na: 1 },
    date: '2026-02-25',
    closureDate: '2026-03-15',
  },
  {
    id: 'AUD-005',
    projectId: 'PRJ-2026-001',
    name: 'API Security Audit',
    sequence: 5,
    approach: 'hybrid',
    rating: 'red',
    status: 'pending',
    totalSections: 7,
    checkpoints: { red: 3, yellow: 2, green: 2, na: 2 },
    date: '2026-04-01',
    closureDate: null,
  },
  {
    id: 'AUD-006',
    projectId: 'PRJ-2026-001',
    name: 'Data Privacy Assessment',
    sequence: 6,
    approach: 'manual',
    rating: 'yellow',
    status: 'pending',
    totalSections: 5,
    checkpoints: { red: 0, yellow: 0, green: 0, na: 0 },
    date: '2026-04-10',
    closureDate: null,
  },
];

export const mockCheckpointSections: CheckpointSection[] = [
  {
    id: 'SEC-001',
    auditId: 'AUD-001',
    name: 'Authentication & Authorization',
    sequence: 1,
    vulnerabilityScore: 8.5,
    checkpoints: { red: 4, yellow: 5, green: 8, na: 1 },
  },
  {
    id: 'SEC-002',
    auditId: 'AUD-001',
    name: 'Data Encryption',
    sequence: 2,
    vulnerabilityScore: 7.2,
    checkpoints: { red: 3, yellow: 4, green: 6, na: 0 },
  },
  {
    id: 'SEC-003',
    auditId: 'AUD-001',
    name: 'Network Security',
    sequence: 3,
    vulnerabilityScore: 6.8,
    checkpoints: { red: 2, yellow: 3, green: 3, na: 1 },
  },
  {
    id: 'SEC-004',
    auditId: 'AUD-001',
    name: 'Input Validation',
    sequence: 4,
    vulnerabilityScore: 5.5,
    checkpoints: { red: 1, yellow: 2, green: 2, na: 0 },
  },
  {
    id: 'SEC-005',
    auditId: 'AUD-001',
    name: 'Session Management',
    sequence: 5,
    vulnerabilityScore: 6.0,
    checkpoints: { red: 1, yellow: 1, green: 1, na: 1 },
  },
  {
    id: 'SEC-006',
    auditId: 'AUD-001',
    name: 'Error Handling',
    sequence: 6,
    vulnerabilityScore: 4.2,
    checkpoints: { red: 1, yellow: 0, green: 0, na: 0 },
  },
];

export const mockCheckpoints: Checkpoint[] = [
  {
    id: 'CHK-001',
    sectionId: 'SEC-001',
    description: 'Verify that multi-factor authentication (MFA) is implemented for all user accounts with administrative privileges',
    sequence: 1,
    effortsRequired: '2-3 days',
    rating: 'red',
    isMandatory: true,
    artifactAvailable: false,
    priority: 'critical',
    status: 'open',
    recommendation: 'Implement MFA using industry-standard protocols like TOTP or WebAuthn. Consider using authentication libraries such as Auth0, Okta, or AWS Cognito for quick implementation. Priority should be given to admin accounts first, then roll out to all users.',
    deliveryResponse: 'MFA implementation planned for next sprint',
    auditorComments: 'Critical security gap identified',
    createdAt: '2026-03-15T10:00:00Z',
    updatedAt: '2026-04-01T14:30:00Z',
  },
  {
    id: 'CHK-002',
    sectionId: 'SEC-001',
    description: 'Ensure password policies enforce minimum length of 12 characters with complexity requirements',
    sequence: 2,
    effortsRequired: '1 day',
    rating: 'yellow',
    isMandatory: true,
    artifactAvailable: true,
    priority: 'high',
    status: 'in-progress',
    recommendation: 'Update password validation logic to enforce: minimum 12 characters, at least one uppercase, one lowercase, one number, and one special character. Implement password strength meter on the UI and reject commonly used passwords using a blocklist.',
    deliveryResponse: 'Currently implementing new password policy',
    auditorComments: 'Current minimum is only 8 characters',
    createdAt: '2026-03-15T10:15:00Z',
    updatedAt: '2026-04-02T09:20:00Z',
  },
  {
    id: 'CHK-003',
    sectionId: 'SEC-001',
    description: 'Validate that session tokens are generated using cryptographically secure random number generators',
    sequence: 3,
    effortsRequired: '3-4 days',
    rating: 'red',
    isMandatory: true,
    artifactAvailable: false,
    priority: 'critical',
    status: 'open',
    recommendation: 'Replace any custom token generation with crypto.randomBytes() in Node.js or equivalent secure libraries. Ensure tokens are at least 256 bits in length. Implement token rotation on privilege escalation and regular intervals.',
    auditorComments: 'Using Math.random() detected in session module',
    createdAt: '2026-03-15T10:30:00Z',
    updatedAt: '2026-03-15T10:30:00Z',
  },
  {
    id: 'CHK-004',
    sectionId: 'SEC-001',
    description: 'Confirm that role-based access control (RBAC) is properly implemented with principle of least privilege',
    sequence: 4,
    effortsRequired: '1-2 weeks',
    rating: 'yellow',
    isMandatory: true,
    artifactAvailable: true,
    priority: 'high',
    status: 'in-progress',
    recommendation: 'Review and document all user roles and their permissions. Create a permission matrix and implement middleware to check permissions before each protected route. Consider using libraries like CASL or accesscontrol for managing complex permission logic.',
    deliveryResponse: 'RBAC refactoring in progress, 60% complete',
    auditorComments: 'Some endpoints lack proper role checks',
    createdAt: '2026-03-15T11:00:00Z',
    updatedAt: '2026-04-03T16:45:00Z',
  },
  {
    id: 'CHK-005',
    sectionId: 'SEC-001',
    description: 'Verify that account lockout mechanisms are in place after 5 failed login attempts',
    sequence: 5,
    effortsRequired: '2 days',
    rating: 'green',
    isMandatory: true,
    artifactAvailable: true,
    priority: 'medium',
    status: 'resolved',
    recommendation: 'Maintain current implementation. Consider adding progressive delays (exponential backoff) before lockout to balance security and user experience. Ensure lockout notifications are sent to account owners.',
    deliveryResponse: 'Implemented with 15-minute lockout period',
    auditorComments: 'Implementation verified and working as expected',
    createdAt: '2026-03-15T11:15:00Z',
    updatedAt: '2026-03-25T10:00:00Z',
  },
  {
    id: 'CHK-006',
    sectionId: 'SEC-001',
    description: 'Check that OAuth 2.0 implementation follows security best practices including PKCE for public clients',
    sequence: 6,
    effortsRequired: '3 days',
    rating: 'yellow',
    isMandatory: false,
    artifactAvailable: false,
    priority: 'medium',
    status: 'open',
    recommendation: 'Implement PKCE (Proof Key for Code Exchange) for all OAuth flows involving public clients (mobile apps, SPAs). Use short-lived access tokens (15 minutes) with refresh token rotation. Validate redirect URIs strictly against a whitelist.',
    deliveryResponse: 'OAuth review scheduled for next month',
    createdAt: '2026-03-15T11:30:00Z',
    updatedAt: '2026-03-15T11:30:00Z',
  },
  {
    id: 'CHK-007',
    sectionId: 'SEC-001',
    description: 'Ensure biometric authentication is properly implemented with fallback mechanisms',
    sequence: 7,
    effortsRequired: '1 week',
    rating: 'na',
    isMandatory: false,
    artifactAvailable: false,
    priority: 'low',
    status: 'closed',
    recommendation: 'Not applicable as the application does not currently support biometric authentication. Consider for future mobile app development.',
    auditorComments: 'Feature not in scope for current platform',
    createdAt: '2026-03-15T11:45:00Z',
    updatedAt: '2026-03-20T09:00:00Z',
  },
  {
    id: 'CHK-008',
    sectionId: 'SEC-001',
    description: 'Validate that API keys and secrets are not hardcoded in the source code or configuration files',
    sequence: 8,
    effortsRequired: '2-3 days',
    rating: 'red',
    isMandatory: true,
    artifactAvailable: false,
    priority: 'critical',
    status: 'open',
    recommendation: 'Immediately move all API keys, secrets, and credentials to environment variables or a secure secrets manager (AWS Secrets Manager, Azure Key Vault, HashiCorp Vault). Rotate all exposed credentials. Implement pre-commit hooks to prevent future commits of secrets using tools like git-secrets or truffleHog.',
    auditorComments: 'Found hardcoded API keys in 3 config files',
    createdAt: '2026-03-15T12:00:00Z',
    updatedAt: '2026-03-15T12:00:00Z',
  },
];

export function getProjectData(projectId: string): Project | null {
  return mockProjects[projectId] || null;
}

export function getAuditsByProject(projectId: string): AuditType[] {
  return mockAuditTypes.filter((audit) => audit.projectId === projectId);
}

export function getAuditById(auditId: string): AuditType | null {
  return mockAuditTypes.find((audit) => audit.id === auditId) || null;
}

export function getSectionsByAudit(auditId: string): CheckpointSection[] {
  return mockCheckpointSections.filter((section) => section.auditId === auditId);
}

export function getSectionById(sectionId: string): CheckpointSection | null {
  return mockCheckpointSections.find((section) => section.id === sectionId) || null;
}

export function getCheckpointsBySection(sectionId: string): Checkpoint[] {
  return mockCheckpoints.filter((checkpoint) => checkpoint.sectionId === sectionId);
}
