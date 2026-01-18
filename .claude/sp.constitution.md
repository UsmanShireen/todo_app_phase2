<!-- SYNC IMPACT REPORT
Version change: N/A (initial creation) → 1.0.0
Modified principles: N/A
Added sections: All sections (initial constitution)
Removed sections: N/A
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ updated
  - .specify/templates/spec-template.md ✅ updated
  - .specify/templates/tasks-template.md ✅ updated
  - .specify/templates/commands/*.md ⚠ pending
Follow-up TODOs: None
-->

# Phase II Full-Stack Todo Web Application Constitution

## Core Principles

### I. Specification-Driven Development
All implementation must reference specifications in /specs using @specs/file.md syntax. Features, APIs, database schemas, and UI behavior must be clearly defined before implementation begins. Specifications serve as the single source of truth for all development activities.

### II. Role-Based Agent Specialization
Agents must only perform actions within their defined skills and responsibilities. Spec Writer creates specifications, Architecture Planner designs systems, Backend Engineer implements backend, Frontend Engineer implements UI, Integration Tester validates functionality, and Deployment Agent handles deployment. Cross-boundary modifications are prohibited without proper coordination.

### III. Test-First Development (NON-NEGOTIABLE)
TDD mandatory: Tests written → User approved → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced. All functionality must have corresponding tests before being considered complete.

### IV. Secure Authentication and Authorization
JWT tokens are mandatory for all user-specific API requests. Backend and frontend must never bypass authentication or validation rules. All user data must be properly secured and isolated.

### V. Multi-User Data Isolation
Database schema changes must be reflected in specifications first. Each user's data must be properly isolated and secured. Persistence layer must maintain data integrity across multiple concurrent users.

### VI. Responsive and Accessible UI
Frontend implementations must be responsive across all device sizes and accessible to users with disabilities. All UI components must follow accessibility standards and provide proper user feedback.

## Security Requirements

### Authentication and Authorization
- Better Auth integration mandatory for all user authentication
- JWT token validation required for all protected endpoints
- Session management must follow security best practices
- Password hashing and secure credential storage required

### Data Protection
- User data isolation and privacy protection required
- Input validation and sanitization for all user inputs
- Protection against common web vulnerabilities (XSS, CSRF, SQL Injection)
- Secure API endpoint design with proper rate limiting

## Development Workflow

### Agent Coordination Process
1. Spec Writer Agent updates or creates relevant spec files
2. Architecture Planner Agent designs architecture based on specs
3. Backend Engineer Agent implements backend using skills
4. Frontend Engineer Agent implements frontend using skills
5. Integration Tester Agent validates implementation end-to-end
6. Deployment Agent prepares environment and deployment
7. Repeat cycle for new features or bug fixes

### Folder Structure Compliance
- Code generation must respect defined folder structure (frontend/, backend/, .claude/skills/, specs/)
- All files must be placed in appropriate directories per architectural plan
- Asset organization must follow established conventions

### Quality Assurance
- All implementations must comply with specifications
- Code reviews required before merging
- Automated testing must pass before deployment
- Performance benchmarks must be met

## Governance

All agents must follow this constitution as the authoritative guide for development activities. Changes to this constitution require formal amendment process with documentation of rationale and impact assessment. All implementation work must demonstrate compliance with these principles during review processes.

**Version**: 1.0.0 | **Ratified**: 2026-01-09 | **Last Amended**: 2026-01-09