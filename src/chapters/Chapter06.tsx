import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Callout from '../components/content/Callout'
import Card from '../components/content/Card'
import Badge from '../components/content/Badge'
import Alert from '../components/content/Alert'
import Matrix from '../components/content/Matrix'
import Flow from '../components/content/Flow'
import JourneyMap from '../components/content/JourneyMap'
import Quiz from '../components/widgets/Quiz'
import DragSort from '../components/widgets/DragSort'
import FormBuilder from '../components/widgets/FormBuilder'

export default function Chapter06() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={7}
        title="What ‘Good’ Looks Like: Evidence Standards for AI"
        subtitle="What does ‘sufficient and appropriate’ mean when the source is a machine?"
      />

      <ScrollReveal>
        <Callout label="Core Principle">
          <p>You would never accept audit evidence without knowing what ‘sufficient and appropriate’ looks like. Apply the same standard to any AI-generated output. The bar does not lower because the source is a machine.</p>
        </Callout>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Question the Profession Is Dodging</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">What does ‘sufficient and appropriate’ mean for AI-generated evidence? The profession hasn’t fully answered this yet. But you can answer it for your engagement, right now, using frameworks you already know.</p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The answer starts with a simple question: <strong>how much are you relying on this output?</strong> The more you rely on it, the more controls you need around it. That principle — proportional controls to proportional reliance — is something every auditor already understands. What follows is a structured way to apply it to AI.</p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Three-Tier Evidence Hierarchy</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Not all AI outputs carry the same weight. The tier you assign determines the controls you must apply. Be honest about which tier you are operating in — because the wrong classification means either insufficient controls or wasted effort.</p>

        <JourneyMap
          steps={[
            {
              marker: '1',
              title: 'Tier 1 — AI Output as a Lead',
              description: 'AI points you toward something to investigate. You use it to scan, flag, or prioritise — but you don’t rely on it for any conclusion.',
              status: 'completed',
            },
            {
              marker: '2',
              title: 'Tier 2 — AI Output as Corroborative Evidence',
              description: 'AI supports something you’ve also verified through other means. It is one of multiple pieces of evidence, never the sole source.',
              status: 'active',
            },
            {
              marker: '3',
              title: 'Tier 3 — AI Output as Primary Evidence',
              description: 'You are relying on AI output directly as audit evidence. This is the riskiest tier and requires the most controls.',
              status: 'pending',
            },
          ]}
        />

        <div className="space-y-6 mt-6">
          <Card variant="bordered">
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
              <Badge variant="info">Tier 1</Badge>{' '}AI Output as a Lead
            </h4>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">AI points you toward something to investigate. You use it to scan, flag, or prioritise — but you don’t rely on it for any conclusion.</p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>Example:</strong> AI flags 47 journal entries as unusual. You investigate each one independently. The AI output never becomes your evidence — your independent investigation does.</p>
            <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Controls Needed: Minimal</div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Document the tool and parameters used. The AI output never appears in working papers as evidence — only your independent investigation does. The AI served as a compass, not a conclusion.</p>
          </Card>

          <Card variant="bordered">
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
              <Badge variant="orange">Tier 2</Badge>{' '}AI Output as Corroborative Evidence
            </h4>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">AI supports something you’ve also verified through other means. It is one of multiple pieces of evidence, never the sole source.</p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>Example:</strong> AI summarises a policy document, and you verify the summary against the original. The verified summary supports your walkthrough documentation.</p>
            <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Controls Needed: Moderate</div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Cross-reference every material claim. Document what AI produced, what you verified, and what you changed. The AI output appears in working papers <strong>with</strong> your verification trail attached.</p>
          </Card>

          <Card variant="bordered">
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
              <Badge variant="danger">Tier 3</Badge>{' '}AI Output as Primary Evidence
            </h4>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">You are relying on AI output directly as audit evidence. This is the riskiest tier and requires the most controls.</p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>Example:</strong> AI classifies all 50,000 transactions by risk category, and this classification drives your sampling approach.</p>
            <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Controls Needed: Full</div>
            <ul className="text-sm text-gray-500 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Independent validation of a statistically significant sample</li>
              <li>Consistency testing — run twice, compare results</li>
              <li>Source traceability for every classification</li>
              <li>Dual sign-off</li>
              <li>Document the model, version, prompt, and complete output</li>
            </ul>
            <Alert variant="warning" icon="&#9888;">
              <p><strong>If you cannot meet these controls, you cannot use AI output at Tier 3.</strong> Step down to Tier 2 or Tier 1, or do not use AI for this task.</p>
            </Alert>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <Matrix
          headers={[
            '',
            'Tier 1: Lead',
            'Tier 2: Corroborative',
            'Tier 3: Primary',
          ]}
          rows={[
            [
              <strong>Reliance level</strong>,
              'None — AI directs attention only',
              'Partial — AI supports other evidence',
              'Direct — AI output is the evidence',
            ],
            [
              <strong>Appears in working papers?</strong>,
              'No — only your investigation does',
              'Yes — with verification trail',
              'Yes — with full validation record',
            ],
            [
              <strong>Verification required</strong>,
              'Document tool and parameters',
              'Cross-reference all material claims',
              'Independent validation, consistency test, dual sign-off',
            ],
            [
              <strong>Audit parallel</strong>,
              'Tip from a whistleblower',
              'Corroborating inquiry response',
              'Third-party confirmation relied upon',
            ],
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Match the Output to the Tier</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">For each AI output scenario, identify which evidence tier applies.</p>

        <Quiz
          id="ch6-tier-match"
          question="Scenario: AI analyses 10,000 journal entries and flags 12 as potentially fraudulent based on pattern analysis. The flagged entries will be investigated by the audit team. What evidence tier is this AI output?"
          options={[
            { text: 'Tier 1 — Lead only', correct: true },
            { text: 'Tier 2 — Corroborative evidence', correct: false },
            { text: 'Tier 3 — Primary evidence', correct: false },
          ]}
          correctFeedback="Correct. The AI is pointing you toward something to investigate — it is not proving anything. The 12 flagged entries are leads, not conclusions. The audit team must independently verify each one. The AI output should not appear in the working papers as evidence of fraud; it should appear (if at all) as the method used to select items for testing."
          incorrectFeedback="This is Tier 1 — Lead only. The AI is flagging items for investigation, not proving they are fraudulent. Pattern-based flags are leads, not evidence. The auditor must independently verify each flagged entry before drawing any conclusion. Using this output as Tier 2 or Tier 3 evidence would mean relying on AI judgment for a high-risk assertion."
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Rank Evidence Strength</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Drag these evidence sources into order from strongest (1) to weakest (6). Think about what you would want in your working papers if a regulator asked “how do you know this?”</p>

        <DragSort
          id="evidence-rank"
          items={[
            { id: 'evidence-rank-1', text: 'Bank confirmation received directly by the auditor from the financial institution', correctPosition: 1 },
            { id: 'evidence-rank-2', text: 'AI output verified against source documents and reperformed by a second reviewer', correctPosition: 2 },
            { id: 'evidence-rank-3', text: 'Client-prepared schedule agreed to the general ledger by the audit team', correctPosition: 3 },
            { id: 'evidence-rank-4', text: 'AI summary cross-validated against the original document by the preparer', correctPosition: 4 },
            { id: 'evidence-rank-5', text: 'AI-generated control narrative spot-checked on 3 of 15 pages', correctPosition: 5 },
            { id: 'evidence-rank-6', text: 'Unverified AI output with a high confidence score', correctPosition: 6 },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The False Confidence Problem</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">How do you design acceptance criteria for output that sounds right but might not be? AI generates fluent, authoritative text regardless of whether the content is accurate. You need acceptance criteria that cut through the polish. Three requirements:</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="elevated">
            <div className="text-3xl mb-2">&#128269;</div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">1. Source Traceability</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Every claim in the output must trace to a specific location in the source data. If AI says “revenue recognition policy requires delivery confirmation,” you must be able to point to the exact paragraph in the policy that says so. No traceable source, no usable claim.</p>
          </Card>
          <Card variant="elevated">
            <div className="text-3xl mb-2">&#128260;</div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">2. Re-performability</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Someone else, using the same input and tool, should get the same (or very similar) result. If the output changes substantially each time the prompt is run, you are dealing with a prediction, not a finding. Predictions need corroboration; findings can stand alone.</p>
          </Card>
          <Card variant="elevated">
            <div className="text-3xl mb-2">&#9989;</div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">3. Cross-Validation</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Verify against a second method. If AI classified a transaction as high-risk, can you confirm that classification using a different approach? If the only evidence for a conclusion is the AI’s own output, you do not have sufficient evidence.</p>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Three Acceptance Checks</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Before any AI output enters your audit file, it must pass three checks. These map directly to procedures you already perform.</p>

        <Matrix
          headers={['Check', 'Question', 'Audit Parallel']}
          rows={[
            [<strong>Accuracy</strong>, 'Does the output correctly reflect the underlying data?', 'Vouching'],
            [<strong>Traceability</strong>, 'Can I follow how the output was derived?', 'Audit trail'],
            [<strong>Consistency</strong>, 'Does the same input produce the same output?', 'Reperformance'],
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Quality Gate Flow</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Every AI-assisted task should pass through this gate before the output is used. The acceptance checks are the gate — nothing passes without clearing them.</p>

        <Flow
          steps={[
            {
              label: 'Input',
              description: 'Source data, prompt design, tool selection, and parameters — documented before you begin.',
            },
            {
              label: 'Process',
              description: 'AI processes the input and generates output. Record the model, version, and timestamp.',
            },
            {
              label: 'Output',
              description: 'Raw AI-generated result. This is not yet evidence — it is a draft awaiting validation.',
            },
            {
              label: 'Acceptance Checks',
              description: 'Accuracy, traceability, and consistency. Only output that passes all three becomes usable evidence at the appropriate tier.',
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="danger" icon="&#9888;" title="Red Flag: The Black Box Justification">
          <p>If a tool cannot explain how it arrived at a result, you cannot rely on that result as evidence — regardless of how accurate it appears. “It works” is not an audit-quality justification. You would not accept “it works” from a client’s internal control system. Do not accept it from your own tools.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Interactive: Evidence Standards Builder</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Use this tool to define your evidence acceptance criteria for a specific AI output. Select the evidence tier and document your verification approach.</p>

        <FormBuilder
          id="evidence-criteria"
          title="Evidence Standards Builder"
          fields={[
            {
              type: 'textarea',
              label: 'What AI output are you evaluating?',
              variable: 'outputDescription',
              placeholder: 'e.g., AI-generated risk classification of 50,000 transactions for sampling purposes',
            },
            {
              type: 'select',
              label: 'Evidence Tier',
              variable: 'evidenceTier',
              options: [
                { value: '', label: '-- Select evidence tier --' },
                { value: 'Tier 1 — Lead only', label: 'Tier 1 — Lead only' },
                { value: 'Tier 2 — Corroborative', label: 'Tier 2 — Corroborative' },
                { value: 'Tier 3 — Primary evidence', label: 'Tier 3 — Primary evidence' },
              ],
            },
            {
              type: 'textarea',
              label: 'How will you verify accuracy?',
              variable: 'accuracyCheck',
              placeholder: 'e.g., Vouch a sample of 50 classified transactions back to source documents and recalculate risk scores manually',
            },
            {
              type: 'textarea',
              label: 'How will you ensure traceability?',
              variable: 'traceCheck',
              placeholder: 'e.g., Require the tool to cite specific data fields used in each classification; document the prompt and model version',
            },
            {
              type: 'textarea',
              label: 'How will you test consistency?',
              variable: 'consistCheck',
              placeholder: 'e.g., Re-run the classification with identical inputs and compare results; flag any items that changed category between runs',
            },
          ]}
          template={`Evidence Standards — {{evidenceTier}}

AI Output Under Evaluation: {{outputDescription}}
Evidence Tier: {{evidenceTier}}
Accuracy Verification: {{accuracyCheck}}
Traceability Assurance: {{traceCheck}}
Consistency Testing: {{consistCheck}}

Documentation Requirements: This form, along with the AI output, verification results, and reviewer sign-off, must be retained in the working papers. For Tier 2 and Tier 3, include the complete AI output alongside your verification trail. For Tier 3, obtain dual sign-off before relying on the output as primary evidence.`}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="success" icon="&#9989;" title="The Takeaway">
          <p>Define the finish line before you start running. The evidence tier determines your control requirements. Choose the tier honestly — and if you can’t meet the controls for the tier you need, step down to a lower one or don’t use AI for this task.</p>
        </Alert>
      </ScrollReveal>
    </div>
  )
}
