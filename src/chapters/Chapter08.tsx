import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Alert from '../components/content/Alert'
import Card from '../components/content/Card'
import Callout from '../components/content/Callout'
import Matrix from '../components/content/Matrix'
import Badge from '../components/content/Badge'
import DecisionTree from '../components/widgets/DecisionTree'
import FormBuilder from '../components/widgets/FormBuilder'

export default function Chapter08() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={9}
        title="The Decision Tree: Should You Use AI Here?"
        subtitle="Decide based on risk, evidence needs, and controllability — not excitement."
      />

      <ScrollReveal>
        <Callout label="Core Principle">
          <p>Before using AI for any task, run it through a structured decision process. Five questions can separate appropriate use from unnecessary risk.</p>
        </Callout>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Five Decision Questions</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Each question targets a different dimension of risk. The combination of answers determines the level of caution required — or whether AI should be used at all.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="bordered" icon="⚠" title="1. Risk & Impact">
            <p className="text-sm text-gray-500 dark:text-gray-400">Is the task high-risk or client-impacting? Could an error lead to material misstatement, reputational harm, or regulatory consequence?</p>
          </Card>
          <Card variant="bordered" icon="📄" title="2. Traceability">
            <p className="text-sm text-gray-500 dark:text-gray-400">Do you need traceable, auditable sources? Will this output form part of working papers or be subject to quality review?</p>
          </Card>
          <Card variant="bordered" icon="🔍" title="3. Validation">
            <p className="text-sm text-gray-500 dark:text-gray-400">Can you independently validate the AI's output? Do you have the data, knowledge, or resources to verify what AI produces?</p>
          </Card>
          <Card variant="bordered" icon="🔒" title="4. Data Sensitivity">
            <p className="text-sm text-gray-500 dark:text-gray-400">Does the task involve sensitive or confidential client data? Would entering this information into an AI tool create a data-handling risk?</p>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <Card variant="purple" icon="✏" title="5. Personal Accountability">
          <p className="text-sm text-gray-500 dark:text-gray-400">Are you prepared to take personal accountability if this output is wrong? If someone challenges this work, can you explain and defend every conclusion — including the ones AI generated?</p>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-3">This is the question no one asks and everyone should. If the answer is “no,” that tells you something important about how much you trust the tool — and how much you should.</p>
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Interactive: Walk Through the Decision Tree</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Answer each question to receive a recommendation for your specific situation.</p>

        <DecisionTree
          id="ai-use-decision"
          steps={[
            {
              id: 'q1',
              question: 'Is this task high-risk or client-impacting?',
              choices: [
                { label: 'Yes — errors could have material or reputational consequences', next: 'q1-yes' },
                { label: 'No — this is an internal, low-stakes task', next: 'q1-no' },
              ],
            },
            {
              id: 'q1-yes',
              question: 'Do you need traceable, auditable sources for this output?',
              choices: [
                { label: 'Yes — this output will be part of working papers or deliverables', next: 'q1y-q2-yes' },
                { label: 'No — this is for internal reference or brainstorming only', next: 'q1y-q2-no' },
              ],
            },
            {
              id: 'q1y-q2-yes',
              question: 'Can you independently validate the AI’s output?',
              choices: [
                { label: 'Yes — I have access to source data and can verify', next: 'q1y-q2y-q3-yes' },
                { label: 'No — I would be relying on the AI’s output without independent checks', next: 'q1y-q2y-q3-no' },
              ],
            },
            {
              id: 'q1y-q2y-q3-no',
              result: true,
              message: 'Do not use AI for this task. The output is high-risk and auditable, but you cannot independently validate it. Using AI here creates unacceptable risk of undetected errors in material work products.',
            },
            {
              id: 'q1y-q2y-q3-yes',
              question: 'Does this task involve sensitive or confidential client data?',
              choices: [
                { label: 'Yes — confidential or personally identifiable information is involved', next: 'q1y-q2y-q3y-q4-yes' },
                { label: 'No — only non-sensitive information', next: 'q1y-q2y-q3y-q4-no' },
              ],
            },
            {
              id: 'q1y-q2y-q3y-q4-yes',
              question: 'Are you personally prepared to defend this output if challenged?',
              choices: [
                { label: 'Yes — I can explain my verification process', next: 'r-enhanced-data' },
                { label: 'No — I have reservations about defensibility', next: 'r-dont-comfort' },
              ],
            },
            {
              id: 'q1y-q2y-q3y-q4-no',
              question: 'Are you personally prepared to defend this output if challenged?',
              choices: [
                { label: 'Yes — I can explain my verification process', next: 'r-enhanced' },
                { label: 'No — I have reservations about defensibility', next: 'r-dont-comfort' },
              ],
            },
            {
              id: 'r-enhanced-data',
              result: true,
              message: 'Use AI with enhanced controls and data safeguards. This is high-risk with auditable outputs. Apply full input, process, output, and data controls. Use only approved tools. Document every step. Your verification process IS the evidence.',
            },
            {
              id: 'r-enhanced',
              result: true,
              message: 'Use AI with enhanced controls. High-risk and auditable, but verifiable. Apply thorough input review, structured prompting, and mandatory output validation. Document your verification.',
            },
            {
              id: 'r-dont-comfort',
              result: true,
              message: 'Do not use AI for this task. If you are not prepared to personally defend the output, that is your professional judgment speaking. Listen to it.',
            },
            {
              id: 'q1y-q2-no',
              question: 'Can you independently validate the AI’s output?',
              choices: [
                { label: 'Yes — I can verify before acting on it', next: 'q1y-q2n-q3-yes' },
                { label: 'No — validation not practical', next: 'q1y-q2n-q3-no' },
              ],
            },
            {
              id: 'q1y-q2n-q3-yes',
              result: true,
              message: 'Use with controls. High-risk but internal and verifiable. Validate output against source data. Keep a record of prompts and outputs for transparency.',
            },
            {
              id: 'q1y-q2n-q3-no',
              result: true,
              message: 'Do not use AI. High-risk task that you cannot validate creates unacceptable exposure. Use traditional methods or consult with your engagement leader.',
            },
            {
              id: 'q1-no',
              question: 'Does this task involve sensitive or confidential client data?',
              choices: [
                { label: 'Yes — confidential data involved', next: 'q1n-data-yes' },
                { label: 'No — non-sensitive, internal use', next: 'q1n-data-no' },
              ],
            },
            {
              id: 'q1n-data-yes',
              result: true,
              message: 'Use with data controls. Low risk but data sensitivity means approved tools only. No client PII in unapproved tools. Apply data-handling safeguards even when the task itself is straightforward.',
            },
            {
              id: 'q1n-data-no',
              result: true,
              message: 'Use AI freely. Low-risk, internal, no data concerns. Apply normal professional judgment. This is where AI adds the most value with the least friction.',
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Governance Gap</h2>

        <Callout label="From Personal Decision to Firm Policy">
          <p>Your personal decision tree is complete. But does your firm have a policy on this?</p>
        </Callout>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">If not, you have just identified a governance gap. The decision tree tells you what is appropriate for this task. Your firm's policy tells you what is <em>permitted</em>. When these diverge — when the tree says “use with controls” but there is no firm policy defining what those controls are — flag it. That gap is a risk.</p>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Individual auditors making sound personal decisions is necessary but not sufficient. Without firm-level governance, you have inconsistency across engagements, no standardised documentation, no quality assurance framework for AI-assisted work, and no clear escalation path when something goes wrong. The decision tree helps you act responsibly today. Governance ensures the firm acts responsibly at scale.</p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Liability Question</h2>

        <Alert variant="warning" icon="⚠" title="Professional Indemnity and AI-Assisted Work">
          <p>If an AI-assisted finding reaches the client and it is wrong, your professional indemnity insurance may not cover it the way it covers traditional human error. This area is evolving rapidly. If your firm has not addressed AI-related professional liability explicitly, that is worth raising with your risk team — before you rely on AI output in a deliverable.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Document Your Governance Gap</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Your personal decision tree is complete. But does your firm have a policy that supports it? Answer these questions to identify governance gaps.</p>

        <FormBuilder
          id="governance-gap"
          title="Governance Gap Assessment"
          fields={[
            {
              type: 'select',
              label: 'Does your firm have an AI usage policy?',
              variable: 'hasPolicy',
              placeholder: 'Select…',
              options: [
                { value: 'Yes — formal policy exists and is current', label: 'Yes' },
                { value: 'Partial — informal guidance exists but no formal policy', label: 'Partial' },
                { value: 'No — no policy or guidance exists', label: 'No' },
                { value: 'Don’t know — which is itself a governance gap', label: 'Don’t know' },
              ],
            },
            {
              type: 'select',
              label: 'Does the policy explicitly cover AI output in audit working papers?',
              variable: 'coversWP',
              placeholder: 'Select…',
              options: [
                { value: 'Yes — specific requirements for AI output in working papers', label: 'Yes' },
                { value: 'No — the policy does not address working papers specifically', label: 'No' },
                { value: 'Not applicable — no policy exists', label: 'Not applicable' },
              ],
            },
            {
              type: 'textarea',
              label: 'Who at your firm approves the adoption of new AI tools?',
              variable: 'approver',
              placeholder: 'e.g., IT department, practice leader, risk management committee, or nobody — individuals choose their own tools.',
              rows: 2,
            },
            {
              type: 'textarea',
              label: 'What happens if AI output is wrong and reaches the client?',
              variable: 'wrongOutput',
              placeholder: 'e.g., There is a defined escalation process / There is no process / I don’t know what would happen.',
              rows: 3,
            },
          ]}
          template={`**AI Usage Policy:** {{hasPolicy}}

**Working Papers Coverage:** {{coversWP}}

**Tool Adoption Approval:** {{approver}}

**Error Escalation Process:** {{wrongOutput}}

**Action Required:** Any “No,” “Don’t know,” or blank answer above represents a governance gap. Raise it with your engagement manager or practice leader. You have just identified something that matters.`}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Summary of Outcomes</h2>

        <Matrix
          headers={['Outcome', 'When It Applies', 'What It Means']}
          rows={[
            [<Badge variant="success">Use AI Freely</Badge>, 'Low risk, no audit trail needed, no sensitive data', 'Normal professional judgment'],
            [<Badge variant="info">Use with Controls</Badge>, 'Moderate concerns on one or two dimensions', 'Validate, document, use approved tools'],
            [<Badge variant="orange">Enhanced Controls</Badge>, 'High risk or auditability needs', 'Full review, dual verification, documented evidence'],
            [<Badge variant="danger">Do Not Use AI</Badge>, 'Cannot validate, or not prepared to defend', 'Traditional methods; AI creates unacceptable risk'],
          ]}
        />
      </ScrollReveal>
    </div>
  )
}
