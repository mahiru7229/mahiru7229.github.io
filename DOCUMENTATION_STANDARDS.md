---
document_id: DOCUMENTATION_STANDARDS
title: Documentation Standards
version: 1.0.0
status: proposed
category: governance
last_updated: 2026-12-26
---

# Documentation Standards

## 1. Purpose

This document defines the standards for authoring, maintaining, and modifying Markdown documentation (`.md`) in this project.

It is intended for human authors, developers, technical writers, and AI agents.

The primary objective is to preserve the accuracy, consistency, traceability, and integrity of project documentation.

## 2. Governing Principles

Documentation MUST prioritize the following principles:

1. **Source fidelity:** Preserve the meaning, scope, and level of detail established by the source.
2. **Explicitness:** State requirements, conditions, and expected behavior clearly.
3. **Consistency:** Use standardized terminology and formatting.
4. **Traceability:** Make the origin of important claims and requirements identifiable.
5. **Verifiability:** Make normative requirements testable where applicable.
6. **Maintainability:** Keep documents modular and easy to update.
7. **Minimality:** Include information relevant to the document's stated purpose.

Documentation fidelity takes precedence over completeness. Missing information MUST remain missing or be explicitly identified as unknown; it MUST NOT be invented to make a document appear complete.

## 3. Documentation Types

Use the Diátaxis categories to identify a document's primary purpose.

| Type | Purpose | Example |
|---|---|---|
| Tutorial | Teach through a guided learning experience. | First Plugin Setup |
| How-to | Explain how to accomplish a specific task. | Adding a Quest |
| Reference | Record authoritative facts and specifications. | Combat Rules |
| Explanation | Explain concepts, rationale, or design context. | Combat Architecture |

A document MUST have one primary purpose. Different types MAY coexist in separate, clearly labeled sections when necessary.

Normative system specifications SHOULD primarily use reference-style documentation.

## 4. Markdown Style

### 4.1 Headings

- Use ATX headings (`#`, `##`, `###`).
- Each document MUST have exactly one H1 heading.
- Use H2 for major sections and H3 for subsections.
- Do not skip heading levels.
- Headings SHOULD be concise, descriptive, and unique.
- Do not use heading levels only to obtain a visual font size.

### 4.2 Paragraphs and Lists

- Each paragraph SHOULD communicate one main idea.
- Prefer concise paragraphs over dense blocks of text.
- Use unordered lists for independent items.
- Use numbered lists for ordered procedures or sequences.
- Do not use a list when a short sentence is clearer.
- Avoid repeating information already defined in an authoritative location.

### 4.3 Tables

Use tables for compact, consistently structured information, such as:

- Configuration fields.
- Item statistics.
- State transitions.
- Comparisons.
- Requirement summaries.

Do not put long explanations, complex nested logic, or entire procedures inside table cells. Use prose or lists instead.

### 4.4 Code Blocks

- Fenced code blocks MUST declare their language when it is known.
- Examples MUST be distinguishable from active production configuration.
- Placeholder values MUST be clearly marked.
- Code examples MUST NOT be presented as implemented behavior unless verified.

Example:

```yaml
heater:
  amount: 1
```

### 4.5 Links and References

- Use descriptive link text.
- Prefer stable relative paths for links within the repository.
- Identify the relevant section when linking to a long document.
- Correct broken or outdated references when within the authorized scope.
- Historical documents MUST be labeled as historical and MUST NOT be treated as active specifications by default.

### 4.6 General Formatting

- Use consistent capitalization and punctuation.
- Avoid unnecessary HTML and decorative formatting.
- Keep Markdown source readable and portable.
- Follow the repository's established line-wrapping convention.
- Do not introduce a new formatting convention in a localized edit without authorization.

## 5. Normative Language

The following keywords have specific meanings and MUST be used consistently.

| Keyword | Meaning |
|---|---|
| MUST | An absolute requirement. |
| MUST NOT | An absolute prohibition. |
| SHOULD | A recommendation that may be departed from for a documented reason. |
| SHOULD NOT | A practice that is discouraged unless there is a documented reason. |
| MAY | An optional behavior or permitted choice. |
| ONLY IF | Permitted exclusively when the stated condition is satisfied. |
| DEFAULT | The value or behavior used when no override is specified. |
| UNDEFINED | The source does not establish a value or behavior. |

Do not use these keywords as stylistic emphasis. A requirement using MUST or MUST NOT SHOULD have a clear subject and an objectively understandable condition or behavior.

## 6. Strict Source Fidelity

### 6.1 Core Rule

The Agent MUST preserve the original scope, meaning, and level of detail of the authorized source.

The Agent MUST NOT expand documentation using contextual knowledge, previous conversations, implementation assumptions, inferred requirements, or general technical knowledge unless the task explicitly authorizes that expansion.

### 6.2 Information Provenance

Distinguish information by its origin:

| Classification | Definition |
|---|---|
| EXPLICIT | Directly stated by an authorized source. |
| INFERRED | Derived through reasoning but not directly stated. |
| EXTERNAL | Obtained from an external source. |
| HISTORICAL | Obtained from previous or deprecated documentation. |
| UNKNOWN | Not established by the available sources. |

Only EXPLICIT information from an authorized source MAY be inserted into normative documentation by default.

INFERRED, EXTERNAL, and HISTORICAL information MAY be included only when the task explicitly requests analysis, research, comparison, or contextual enrichment. Such information MUST be labeled and MUST NOT be presented as an established project requirement.

### 6.3 No Unrequested Elaboration

Unless explicitly requested, the Agent MUST NOT:

1. Expand short descriptions into detailed technical requirements.
2. Add implementation constraints that are not documented in the authorized source.
3. Convert visual descriptions into gameplay rules.
4. Convert previous discussion into current requirements without verification.
5. Add restrictions because they appear technically reasonable.
6. Introduce additional behavior to make documentation appear more complete.
7. Add explanatory details that change the source's scope or level of detail.

**Technical correctness does not grant documentation modification authority.**

Example:

Authorized source:

```text
1× Heater
```

Faithful result:

```text
1× Heater
```

Unauthorized expansion:

```text
1× Heater (3D model; visible while held and placed;
maximum inventory quantity of one; floor placement only)
```

The additional details MUST NOT be inserted unless they are explicitly established by an authorized source and the requested task permits their inclusion.

### 6.4 Separate Suggestions from Source Content

If the Agent identifies useful additional information, it MUST present that information separately as a suggestion, review note, or proposed change.

It MUST NOT silently insert suggestions into the authoritative document.

## 7. Scope Control and Change Isolation

### 7.1 Minimum Necessary Modification

The Agent MUST modify only the information necessary to complete the requested task.

Unless explicitly requested, the Agent MUST NOT:

- Rewrite unrelated sections.
- Rename established terminology.
- Change the document's level of detail.
- Add explanatory paragraphs.
- Introduce new requirements.
- Restructure the entire document.
- Perform unrelated cleanup or stylistic normalization.

### 7.2 Editing Procedure

When modifying an existing document, the Agent SHOULD:

1. Identify the requested task and target document.
2. Determine the authorized modification scope.
3. Inspect the relevant source section and its dependencies.
4. Preserve unrelated content.
5. Apply only the authorized changes.
6. Review the diff for unintended modifications.
7. Report unresolved ambiguity or conflicts.

### 7.3 Ambiguity

If a requested change cannot be completed without making an unsupported assumption, the Agent MUST ask for clarification or leave the affected information unchanged and report the ambiguity.

## 8. Specification Structure

Use only sections relevant to the document's purpose. A template is a guide, not a requirement to invent missing content.

Recommended sections for a system specification:

| Section | Purpose |
|---|---|
| Metadata | Document identity and status. |
| Purpose | Why the document exists. |
| Scope | What is and is not covered. |
| Terminology | Standardized definitions. |
| Overview | High-level description. |
| Requirements | Normative rules. |
| Lifecycle | States and transitions. |
| Data Specification | Fields, types, defaults, validation. |
| Integration | Interfaces and dependencies. |
| Exceptions | Edge cases and failure behavior. |
| Acceptance Criteria | Verifiable expected outcomes. |
| References | Related authoritative documents. |
| Change History | Revision history. |

### 8.1 Metadata

Use YAML front matter when supported by the repository:

```yaml
---
document_id: system_name
title: System Name
version: 1.0.0
status: draft
category: system
last_updated: YYYY-MM-DD
dependencies: []
---
```

Do not invent metadata values. If a value is unknown, omit it or use the repository's defined unknown-value convention.

### 8.2 Requirements

Use stable IDs for requirements when traceability is useful.

```markdown
### RULE-001: Rule Name

**Requirement:** MUST

**Condition:**
- Explicit condition.

**Behavior:**
- Explicit expected behavior.

**Constraints:**
- Established restrictions.

**Failure Behavior:**
- Defined failure behavior.
```

Do not create a failure behavior, constraint, or condition if the source does not define one. Mark it as UNDEFINED or omit the field according to repository convention.

### 8.3 State Transitions

Represent established state transitions explicitly.

| Current State | Event | Next State |
|---|---|---|
| IDLE | Valid event | ACTIVE |
| ACTIVE | Completion | IDLE |

Do not invent undefined transitions. State diagrams MAY supplement the table but MUST NOT replace precise definitions when transition behavior matters.

### 8.4 Acceptance Criteria

Use Given/When/Then when the source defines enough information to establish a test.

```markdown
### TC-001: Test Name

**Given:**
- Established initial conditions.

**When:**
- Established triggering event.

**Then:**
- Expected result derived from an approved requirement.
```

Acceptance criteria MUST be derived from established requirements. They MUST NOT introduce new requirements under the guise of testing.

## 9. Source of Truth and Conflict Resolution

### 9.1 Source Roles

Sources have different roles. Their authority MUST be evaluated for the specific subject being documented.

| Source | Typical role |
|---|---|
| Approved ADR | Approved architectural decision. |
| Active Specification | Normative system requirement. |
| Configuration | Configured values for a particular deployment. |
| Source Code | Evidence of implemented behavior. |
| Historical Documentation | Historical reference. |
| Conversation Context | Supporting context; not automatically authoritative. |
| External Knowledge | Research or reference material; not automatically a project requirement. |

No source automatically overrides all others for every subject.

### 9.2 Conflict Handling

When relevant sources conflict, the Agent MUST:

1. Identify the conflicting statements.
2. Identify each source and its version or status where available.
3. Preserve the distinction between intended and implemented behavior.
4. Report the conflict.
5. Request an authorized decision when necessary.

The Agent MUST NOT silently select an interpretation or rewrite one source to match another.

### 9.3 Implementation Drift

If source code differs from an active specification:

- The specification describes intended behavior.
- The source code provides evidence of implemented behavior.
- The discrepancy MUST be reported.
- Neither source MUST be silently rewritten to match the other.

## 10. AI Agent Operating Procedure

Before authoring or modifying documentation, the Agent SHOULD follow this procedure.

### Phase 1 — Understand

- Identify the requested task.
- Identify the target document.
- Determine the authorized modification scope.
- Determine whether the task requests transcription, editing, analysis, research, or specification authoring.

### Phase 2 — Inspect

- Read the relevant authorized source.
- Identify established terminology.
- Identify applicable requirements.
- Check for relevant conflicts.
- Do not treat unrelated context as authorization.

### Phase 3 — Modify

- Apply only authorized changes.
- Preserve established structure and meaning.
- Preserve the source's level of detail unless asked to change it.
- Keep suggestions separate from authoritative content.

### Phase 4 — Validate

- Check source fidelity.
- Check Markdown structure.
- Check terminology consistency.
- Check references.
- Check for unsupported claims.
- Review the diff for unauthorized changes.

### Phase 5 — Report

Report the files and sections modified, the scope of changes, unresolved ambiguities, and conflicts discovered. Do not claim validation that was not performed.

## 11. Quality Checklist

Before publishing or submitting a document, check the following:

- [ ] The document has a clear purpose.
- [ ] The document's scope is defined where necessary.
- [ ] Terminology is consistent.
- [ ] Heading hierarchy is valid.
- [ ] Markdown formatting is consistent.
- [ ] Normative requirements are explicit.
- [ ] Important claims have identifiable sources.
- [ ] Inferences are not presented as established facts.
- [ ] No unauthorized elaboration exists.
- [ ] No unrelated content was modified.
- [ ] References are valid.
- [ ] Metadata and status are accurate.
- [ ] Unresolved conflicts are disclosed.

A document MUST NOT be described as fully validated if critical conflicts remain unresolved.

## 12. Final Governing Rule

> The Agent is a documentation processor, not an independent specification author.
>
> It MUST preserve established information, follow authorized instructions, and maintain the integrity of the source.
>
> The Agent MUST NOT assume that additional information is desirable merely because it is technically correct, contextually relevant, or potentially useful.

**Documentation fidelity takes precedence over autonomous elaboration.**

## 13. Further Reading

These references inform the style and methodology of this standard. They do not automatically establish project-specific requirements.

- [Google Developer Documentation Style Guide — Markdown](https://google.github.io/styleguide/docguide/style.html)
- [Diátaxis Documentation Framework](https://diataxis.fr/)
- [Anthropic — Effective Context Engineering for AI Agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [OpenAI Model Spec](https://model-spec.openai.com/)
- [OpenAI — A Practical Guide to Building Agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)
- [Apache Flink — Documentation Style Guide](https://flink.apache.org/how-to-contribute/documentation-style-guide/)

---

**Document ID:** DOCUMENTATION_STANDARDS  
**Version:** 1.0.0  
**Status:** Proposed Standard
