import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Alert from '../components/content/Alert'
import Card from '../components/content/Card'
import Flow from '../components/content/Flow'
import Matrix from '../components/content/Matrix'
import Checklist from '../components/content/Checklist'
import Badge from '../components/content/Badge'
import Accordion from '../components/widgets/Accordion'
import Quiz from '../components/widgets/Quiz'
import DragSort from '../components/widgets/DragSort'
import FormBuilder from '../components/widgets/FormBuilder'

export default function Chapter09() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={10}
        title="Controls That Actually Work"
        subtitle="AI doesn’t eliminate the need for controls. It creates the need for new ones."
      />

      <ScrollReveal>
        <Alert variant="info" icon="💡" title="A Framework You Already Know">
          <p>The control categories below — input, process, output, and data — are the same categories you evaluate in your clients’ systems every day. The difference is that now you’re applying them to your own use of AI tools. You already know how to assess controls. Now assess your own.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Four Control Categories</h2>

        <Flow
          steps={[
            {
              label: 'Input Control',
              description: 'Govern what enters the AI: sanitised data, structured prompts, approved tools, explicit boundaries.',
            },
            {
              label: 'Process Control',
              description: 'Define how AI outputs are handled: named reviewers, approval thresholds, escalation paths, documentation.',
            },
            {
              label: 'Output Control',
              description: 'Validate what AI produces: cross-check facts, test consistency, verify references, assess evidence support.',
            },
            {
              label: 'Data Control',
              description: 'Manage the lifecycle: version history, access restrictions, retention policies, auditability of AI interactions.',
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Why These Controls? Mapping Controls to Failure Modes</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Controls exist for a reason. Each one below targets a specific way AI fails — the failure modes you encountered on Page 7. A control that does not address a known failure mode is theatre. A failure mode without a corresponding control is an unmitigated risk. This mapping connects them.</p>

        <Matrix
          headers={['Failure Mode', 'What Goes Wrong', 'Control Category', 'Why This Control Works']}
          rows={[
            [
              <strong>Hallucination</strong>,
              'AI fabricates facts, references, data points, or citations that do not exist',
              <Badge variant="purple">Output</Badge>,
              'Independent verification catches fabricated claims by checking every specific assertion against source material. The AI cannot verify itself — only a human comparing output to source can detect what was invented.',
            ],
            [
              <strong>Omission</strong>,
              'AI silently drops critical information without flagging what is missing',
              <><Badge variant="purple">Output</Badge>{' '}<Badge variant="teal">Process</Badge></>,
              'Structural comparison against the source document ensures nothing material is silently dropped. A human reviewer who knows the engagement context will spot gaps that AI cannot — because AI does not know what it does not know.',
            ],
            [
              <strong>Drift</strong>,
              'AI produces different results from the same input on different runs',
              <Badge variant="purple">Output</Badge>,
              'Reperformance testing — running the same task twice and comparing results — detects inconsistency before you rely on the output. If it changes when nothing else has changed, it cannot serve as evidence.',
            ],
            [
              <strong>Data leakage</strong>,
              'Confidential data enters unapproved tools or leaves the firm’s perimeter',
              <><Badge variant="orange">Input</Badge>{' '}<Badge variant="teal">Data</Badge></>,
              'Pre-submission review and approved tool lists prevent sensitive data from leaving your control. Once data enters an unapproved tool, you cannot retrieve it, restrict its use, or guarantee its deletion.',
            ],
            [
              <strong>Scope creep</strong>,
              'AI adds unsupported claims, recommendations, or conclusions beyond what was asked',
              <Badge variant="orange">Input</Badge>,
              'Structured prompts with explicit boundaries prevent the AI from going beyond its remit. Without clear constraints, the model will fill silence with content — and that content may sound authoritative while being entirely unsupported.',
            ],
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">What Each Control Looks Like in Practice</h2>

        <Accordion
          allowMultiple
          items={[
            {
              id: 'ch9-input',
              title: 'Input Controls — Before You Prompt',
              content: (
                <div>
                  <Checklist
                    interactive
                    items={[
                      { text: 'Remove or redact client-identifying information before submitting prompts' },
                      { text: 'Use structured prompt templates (see CLEAR format, Page 11)' },
                      { text: 'Specify the desired output format explicitly' },
                      { text: 'Include only relevant context — more isn’t always better' },
                      { text: 'Confirm the tool is on the firm’s approved list for this data classification' },
                    ]}
                  />
                  <Alert variant="info" icon="💡" title="Why input controls matter">
                    <p>Input controls prevent two failure modes: data leakage (sensitive information leaving your control) and scope creep (AI producing outputs beyond what you asked for). The tighter your input, the more predictable your output.</p>
                  </Alert>
                </div>
              ),
            },
            {
              id: 'ch9-process',
              title: 'Process Controls — During the Workflow',
              content: (
                <div>
                  <Checklist
                    interactive
                    items={[
                      { text: 'Assign a named reviewer for all AI-assisted outputs' },
                      { text: 'Define approval thresholds (manager sign-off for client-facing content)' },
                      { text: 'Establish escalation path when output quality is uncertain' },
                      { text: 'Document the prompt, tool used, and version of the model' },
                      { text: 'Log significant edits made to AI-generated content with rationale' },
                    ]}
                  />
                  <Alert variant="info" icon="💡" title="Why process controls matter">
                    <p>Process controls catch omissions. A human reviewer who knows the engagement context will spot gaps that AI cannot — because AI doesn’t know what it doesn’t know.</p>
                  </Alert>
                </div>
              ),
            },
            {
              id: 'ch9-output',
              title: 'Output Controls — After AI Responds',
              content: (
                <div>
                  <Checklist
                    interactive
                    items={[
                      { text: 'Cross-check all factual claims against source documents (catches hallucination)' },
                      { text: 'Re-run the same prompt to test for consistency (catches drift)' },
                      { text: 'Verify any numbers, dates, or regulatory references independently' },
                      { text: 'Assess whether conclusions are supported by the evidence provided' },
                      { text: 'Confirm the output does not introduce unsupported recommendations' },
                    ]}
                  />
                  <Alert variant="warning" icon="⚠" title="Why output controls matter">
                    <p>Output controls are your last line of defence. They catch all three failure modes: hallucination (fabricated facts), omission (missing information), and drift (inconsistent results). Skip these and you’re signing off on work you can’t defend.</p>
                  </Alert>
                </div>
              ),
            },
            {
              id: 'ch9-data',
              title: 'Data Controls — Ongoing Governance',
              content: (
                <div>
                  <Checklist
                    interactive
                    items={[
                      { text: 'Maintain version history of AI-generated content used in work products' },
                      { text: 'Restrict AI tool access based on engagement sensitivity classification' },
                      { text: 'Apply the firm’s retention policy to AI interaction logs' },
                      { text: 'Ensure AI-processed data does not leave approved storage' },
                      { text: 'Periodically review which AI tools are being used across the engagement' },
                    ]}
                  />
                  <Alert variant="info" icon="💡" title="Why data controls matter">
                    <p>Data controls maintain auditability. If your regulator asks “how was this conclusion reached?” six months from now, your data controls determine whether you can answer that question.</p>
                  </Alert>
                </div>
              ),
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Match the Control to the Failure Mode</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Each control addresses a specific AI failure mode. Can you identify which one?</p>

        <div className="space-y-6">
          <Quiz
            id="ch9-match-1"
            question="Control: You require every AI-generated reference, citation, and factual claim to be verified against the original source document before it enters the working paper. Which failure mode does this primarily address?"
            options={[
              { text: 'Hallucination — fabricated facts and references', correct: true },
              { text: 'Omission — missing critical information', correct: false },
              { text: 'Drift — inconsistent outputs across runs', correct: false },
            ]}
            correctFeedback="Correct. Source verification is the primary control against hallucination. If the AI fabricates a reference, verifying it against the original document will catch it. This is an output control — it checks the truthfulness of what the AI produced."
            incorrectFeedback="This control primarily addresses hallucination. By verifying every factual claim against source documents, you catch fabricated references and invented facts. While this control may incidentally catch some omissions, its primary purpose is detecting content the AI made up."
          />

          <Quiz
            id="ch9-match-2"
            question="Control: You run the same dataset through the AI tool twice on different days and compare the two outputs for consistency before relying on either. Which failure mode does this primarily detect?"
            options={[
              { text: 'Hallucination — fabricated facts and references', correct: false },
              { text: 'Omission — missing critical information', correct: false },
              { text: 'Drift — inconsistent outputs across runs', correct: true },
            ]}
            correctFeedback="Correct. Running the same input twice and comparing results is a reperformability test — the primary control against drift. If the outputs differ, you know the tool is non-deterministic for this task and cannot be relied upon for consistent evidence."
            incorrectFeedback="This control primarily detects drift. By running identical inputs twice and comparing, you test whether the tool produces consistent results. If the outputs differ, the tool is unreliable for this task. This is a reperformability check — a foundational audit evidence requirement."
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Prioritise Controls for a High-Risk Task</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">You’re about to use AI on a high-risk audit task. Drag these controls into priority order — which do you implement first (1) through last (6)?</p>

        <DragSort
          id="control-priority"
          items={[
            { id: 'cp-1', text: 'Verify every factual claim against source documents', correctPosition: 1 },
            { id: 'cp-2', text: 'Redact all client-identifying information before submission', correctPosition: 2 },
            { id: 'cp-3', text: 'Assign a named reviewer for all AI output', correctPosition: 3 },
            { id: 'cp-4', text: 'Run the same input twice to check for consistency', correctPosition: 4 },
            { id: 'cp-5', text: 'Document the AI tool version and configuration used', correctPosition: 5 },
            { id: 'cp-6', text: 'Save raw AI output before any edits', correctPosition: 6 },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Minimum Viable Control Set</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">What is the absolute minimum you need before using AI output in working papers? This is the bright line — non-negotiable regardless of risk level.</p>

        <Card variant="purple">
          <Checklist
            interactive
            items={[
              { text: 'You know which tool was used and what version/model it runs' },
              { text: 'You have a copy of the input (prompt) and the full output' },
              { text: 'At least one named person has reviewed the output against source material' },
              { text: 'Any factual claims in the output have been verified independently' },
              { text: 'The output is labelled as AI-assisted in the working paper' },
            ]}
          />
          <Alert variant="danger" icon="⚠">
            <p>If you can’t meet all five, the AI output does not enter the audit file. Full stop.</p>
          </Alert>
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">When Controls Aren’t Enough</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Some use cases cannot be controlled to an acceptable level. Name them honestly:</p>

        <div className="space-y-4">
          <Alert variant="danger" icon="⚠" title="Anything involving professional judgment calls">
            <p>Going-concern assessments, fraud risk evaluation, materiality determinations — AI can inform your thinking but cannot replace your judgment, and no control framework changes this. Professional judgment requires accountability. AI cannot be held accountable.</p>
          </Alert>

          <Alert variant="danger" icon="⚠" title="Anything requiring legal interpretation">
            <p>AI is not qualified to interpret law and cannot be held accountable for doing so. A confident-sounding legal analysis from AI carries the same evidentiary weight as a confident-sounding legal analysis from a stranger on the street — none.</p>
          </Alert>

          <Alert variant="danger" icon="⚠" title="Anything where the consequence of error is material misstatement">
            <p>If the only thing standing between your client and a restatement is an AI output, your control environment has failed regardless of how many checklists you’ve completed. Controls mitigate risk — they do not eliminate it. When the stakes are existential, the work must be human-owned from start to finish.</p>
          </Alert>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Interactive: Build Your Control Checklist</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Select your task parameters and primary risk concern to generate a tailored control checklist.</p>

        <FormBuilder
          id="control-builder"
          title="AI Control Checklist Generator"
          fields={[
            {
              type: 'select',
              label: 'Risk Level of the Task',
              variable: 'riskLevel',
              placeholder: '-- Select risk level --',
              options: [
                { value: 'Low', label: 'Low — internal, non-client-facing, no sensitive data' },
                { value: 'Medium', label: 'Medium — feeds into work products, some sensitivity' },
                { value: 'High', label: 'High — client-impacting, auditable, or involves confidential data' },
              ],
            },
            {
              type: 'select',
              label: 'AI Use Case',
              variable: 'useCase',
              placeholder: '-- Select use case --',
              options: [
                { value: 'Summarising', label: 'Summarising documents or reports' },
                { value: 'Drafting', label: 'Drafting memos, findings, or correspondence' },
                { value: 'Reformatting', label: 'Reformatting or restructuring data' },
                { value: 'Brainstorming', label: 'Brainstorming alternatives or approaches' },
                { value: 'Extracting', label: 'Extracting themes or patterns from text' },
              ],
            },
            {
              type: 'select',
              label: 'Primary Failure Mode Concern',
              variable: 'failureMode',
              placeholder: '-- Select primary concern --',
              options: [
                { value: 'Hallucination', label: 'Hallucination — AI may fabricate facts or references' },
                { value: 'Omission', label: 'Omission — AI may silently drop critical information' },
                { value: 'Drift', label: 'Drift — AI may produce inconsistent results across runs' },
                { value: 'Data leakage', label: 'Data leakage — confidential data may enter unapproved tools' },
                { value: 'Multiple', label: 'Multiple — more than one failure mode is a concern' },
              ],
            },
            {
              type: 'select',
              label: 'Will the output be included in working papers?',
              variable: 'workingPapers',
              placeholder: '-- Select --',
              options: [
                { value: 'Yes', label: 'Yes' },
                { value: 'No', label: 'No' },
              ],
            },
          ]}
          template={`Recommended Controls: {{riskLevel}} Risk | {{useCase}} | Primary Concern: {{failureMode}}

INPUT CONTROLS
{{#if riskLevel == 'High'}}Use formal prompt templates with explicit scope boundaries. Redact all client-identifying data before submission. Obtain pre-approval for the AI tool and use case. Confirm the tool is approved for this data classification level.{{/if}}{{#if riskLevel == 'Medium'}}Use structured prompts with clear task boundaries. Sanitise client-identifying information. Confirm the tool is on the firm's approved list.{{/if}}{{#if riskLevel == 'Low'}}Use approved tools only. Ensure no client PII is included in prompts. Define scope clearly in your prompt.{{/if}}

PROCESS CONTROLS
{{#if riskLevel == 'High'}}Assign a named reviewer. Require manager approval before use in any deliverable. Document prompt, tool, model version, and all edits with rationale. Establish escalation path for uncertain output quality.{{/if}}{{#if riskLevel == 'Medium'}}Assign a peer reviewer. Document the prompt and tool used. Log significant edits made to AI output.{{/if}}{{#if riskLevel == 'Low'}}Perform self-review before incorporating output. Record the tool used.{{/if}}

OUTPUT CONTROLS (tailored to {{failureMode}})
{{#if failureMode == 'Hallucination'}}Cross-check every factual claim, citation, and reference against source documents. Verify all numbers, dates, and regulatory references independently. If you cannot trace a claim to its source, remove it.{{/if}}{{#if failureMode == 'Omission'}}Compare AI output against the structure of the source document section by section. Check for completeness, not just accuracy. Ask: what is missing that should be here?{{/if}}{{#if failureMode == 'Drift'}}Re-run the same prompt at least twice. Compare results for material differences. If outputs diverge, the result cannot be relied upon as evidence.{{/if}}{{#if failureMode == 'Data leakage'}}Verify no confidential data appears in the AI output that could indicate ingestion of sensitive input. Confirm data did not leave the approved environment.{{/if}}{{#if failureMode == 'Multiple'}}Cross-check all factual claims against sources (hallucination). Compare output against source structure (omission). Re-run the prompt and compare results (drift). Verify data remained within approved boundaries (leakage).{{/if}}

DATA CONTROLS
{{#if riskLevel == 'High'}}Maintain full version history and audit trail. Restrict access based on engagement sensitivity. Apply secure retention and disposal protocols. Periodically review tool usage across the engagement.{{/if}}{{#if riskLevel == 'Medium'}}Track versions of AI-generated content. Log access to AI materials. Apply firm retention policy.{{/if}}{{#if riskLevel == 'Low'}}Apply standard firm retention policy to any saved AI outputs.{{/if}}

{{#if workingPapers == 'Yes'}}WORKING PAPERS REQUIREMENT: Before this output enters the audit file, confirm the minimum viable control set is met: (1) tool and model version documented, (2) input and full output retained, (3) named reviewer has verified against source, (4) factual claims independently verified, (5) output labelled as AI-assisted. All five are non-negotiable.{{/if}}{{#if workingPapers == 'No'}}NOTE: Even though this output will not enter working papers, maintain a record of the tool used and the output produced. Internal outputs can still create risk if they inform decisions that do enter the audit file.{{/if}}`}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="success" icon="✅" title="The Takeaway">
          <p>AI does not eliminate the need for controls — it creates a need for new ones. The same rigour you expect from your clients’ control environments should apply to your own use of AI. When controls are in place and the minimum viable set is met, probabilistic tools become professionally defensible.</p>
        </Alert>
      </ScrollReveal>
    </div>
  )
}
