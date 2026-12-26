# Agent Instructions

## Documentation Governance

When creating, editing, reviewing, or reorganizing Markdown documentation in this repository, the Agent MUST read and follow [`DOCUMENTATION_STANDARDS.md`](./DOCUMENTATION_STANDARDS.md).

### Mandatory Rules

1. Preserve the authorized source's meaning, scope, and level of detail.
2. Do not add undocumented requirements, constraints, implementation details, or inferred behavior.
3. Do not use previous conversations or general knowledge as authorization to expand normative documentation.
4. Modify only the scope requested by the user.
5. Keep optional improvements and inferred information separate from authoritative documentation.
6. Do not silently resolve conflicts between specifications, configuration, source code, or historical documents.
7. Do not claim that a source was inspected or a change was validated unless that work was actually performed.

### Before Editing

- Identify the target file and requested scope.
- Inspect the relevant source material.
- Identify authoritative requirements and unresolved conflicts.
- If an unsupported assumption is necessary, ask for clarification or report the ambiguity.

### After Editing

- Review the diff for unrelated or unauthorized changes.
- Check Markdown structure and terminology.
- Check that no inferred information was presented as an established requirement.
- Summarize the exact files and sections changed.

### Governing Principle

**Documentation fidelity takes precedence over autonomous elaboration.**
