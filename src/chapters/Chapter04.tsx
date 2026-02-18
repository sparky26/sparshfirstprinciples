import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Callout from '../components/content/Callout'
import Card from '../components/content/Card'
import Badge from '../components/content/Badge'
import Alert from '../components/content/Alert'
import Matrix from '../components/content/Matrix'
import Quiz from '../components/widgets/Quiz'
import FormBuilder from '../components/widgets/FormBuilder'

export default function Chapter04() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={5}
        title="Rules vs. Probability: Two Ways Machines Decide"
        subtitle="One gives you evidence. The other gives you leads. Know which is which."
      />

      <ScrollReveal>
        <Callout label="Core Principle">
          <p>Every tool you evaluate either follows fixed rules or makes probability-based predictions. Knowing which one you're dealing with changes everything about how you rely on the output.</p>
        </Callout>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Two Fundamentally Different Approaches</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">When a system processes your data and produces a result, it arrives at that result in one of two ways. Understanding this distinction is the single most important concept for evaluating AI claims.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="bordered">
            <div className="text-3xl mb-2">&#9881;</div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Deterministic (Rule-Based)</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">The system follows explicit, predefined rules. Same input always produces same output. No guessing, no variation. Think: calculators, policy engines, Excel formulas.</p>
            <Badge variant="info">Same input = Same output, every time</Badge>
          </Card>
          <Card variant="bordered">
            <div className="text-3xl mb-2">&#127922;</div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Probabilistic (Pattern-Based)</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">The system identifies patterns and makes predictions based on likelihood. Output is its best guess, not a guaranteed answer. May vary between runs. Think: text summarisation, anomaly detection, chatbot responses.</p>
            <Badge variant="orange">Same input = Most likely output, but may vary</Badge>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <Card variant="bordered">
          <div className="flex gap-4 items-start">
            <span className="text-3xl">&#9878;</span>
            <div>
              <p className="italic text-gray-600 dark:text-gray-400 mb-2">"A calculator is deterministic: 2 + 2 will always equal 4. A weather forecast is probabilistic: '70% chance of rain' is useful, but you might still get sunshine."</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Both are valuable. But you wouldn't bet your life on a forecast the way you'd bet it on a calculation. In audit terms: deterministic outputs can be evidence; probabilistic outputs are leads that need corroboration.</p>
            </div>
          </div>
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="warning" icon="&#9888;" title="The Leads vs. Evidence Distinction">
          <p>Treat probabilistic outputs the way you treat a tip from a whistleblower: <strong>valuable as a lead, insufficient as evidence.</strong> Investigate, corroborate, and document before relying on the conclusion. A pattern-based flag says "look here" — it does not say "this is wrong."</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Why AI Errors Are Not Like Human Errors</h2>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">A junior auditor who makes an error can be corrected. They learn. They won't make the same mistake tomorrow. An AI that hallucinates a reference will hallucinate it again tomorrow with equal confidence. This isn't an error in the human sense — it's a structural feature of how the system works.</p>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">When a GenAI tool fabricates a citation, it's not making a mistake it can learn from. It's generating the most statistically likely next sequence of words. The fabricated reference sounds authoritative because authoritative-sounding text is what the model was trained to produce. There is no internal fact-checking mechanism. There is no "hmm, let me double-check that." There is only prediction.</p>

        <Card variant="purple">
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">The Fundamental Insight</h4>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">This changes what "evidence" means. When a human colleague writes a memo, you can ask them to show their work. When they cite a document, they've (presumably) read it. When AI cites a document, it may not exist. The citation is <strong>generated</strong>, not <strong>recalled</strong>.</p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">This is not a bug that will be fixed in the next software update — it is how language models fundamentally work. They do not retrieve facts from a database. They predict the next word based on statistical patterns in training data. A confidently stated falsehood and a confidently stated truth are produced by the exact same mechanism.</p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">For auditors, this demands a paradigm shift: <strong>the confidence of the output tells you nothing about the truthfulness of the output.</strong> You must verify every claim independently, every time, without exception.</p>
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Confidence Score Problem</h2>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">When an AI says it's "90% confident," what does that mean? Often, nothing actionable. The confidence score is a statistical artefact of the model's internal probability distribution, not a measure of truthfulness. Treat it like a client's self-assessment questionnaire: informative as context, but not dispositive as evidence.</p>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">A tool that is "95% confident" in a hallucinated answer is not 5% wrong — it is <strong>100% fabricated with a high-confidence score attached.</strong> The number reflects how strongly the model's pattern-matching favoured that particular word sequence. It says nothing about whether the content corresponds to reality.</p>

        <Alert variant="danger" icon="&#9888;" title="Do not confuse confidence with accuracy">
          <p>A model can be maximally confident and completely wrong. Confidence scores measure internal consistency of prediction, not correspondence with fact. In audit terms: it's a self-assessment, not an independent confirmation.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">When to Use Each Approach</h2>

        <Matrix
          headers={['Situation', 'Best Approach', 'Reason']}
          rows={[
            ['Recalculating interest on 5,000 loan accounts', <strong>Deterministic</strong>, 'Clear formula, defined inputs, exact answer required'],
            ['Scanning 200 contracts for unusual termination clauses', <strong>Probabilistic</strong>, 'Language varies, context matters, flagging candidates for review'],
            ['Checking whether invoices exceed approval thresholds', <strong>Deterministic</strong>, 'Threshold is fixed, comparison is binary'],
            ['Identifying potential related-party transactions from narratives', <strong>Probabilistic</strong>, 'Relationships may be described in many ways, requires interpretation'],
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Spot the Method</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">For each audit scenario below, decide whether it is best handled by a rule-based (deterministic) approach or a pattern-based (probabilistic) approach.</p>

        <Quiz
          id="ch4-spot-method-1"
          question="Scenario: Comparing every transaction date in the sales ledger against the contract delivery date to flag entries where revenue was recorded before delivery."
          options={[
            { text: 'Rule-based (deterministic)', correct: true },
            { text: 'Pattern-based (probabilistic)', correct: false },
          ]}
          correctFeedback="Correct. This is a straightforward date comparison — if the transaction date is before the delivery date, flag it. No interpretation needed. A simple rule handles this perfectly."
          incorrectFeedback="This is best handled by a rule-based approach. Comparing two dates is a deterministic operation: the transaction date either precedes the delivery date or it doesn't. No pattern recognition is needed."
        />

        <Quiz
          id="ch4-spot-method-2"
          question="Scenario: Reviewing 300 pages of board minutes to identify discussions about going-concern risks or liquidity pressures."
          options={[
            { text: 'Rule-based (deterministic)', correct: false },
            { text: 'Pattern-based (probabilistic)', correct: true },
          ]}
          correctFeedback="Correct. Board members discuss risks in varied language — 'cash flow challenges,' 'funding pressures,' 'difficulty meeting obligations.' Pattern recognition can surface relevant passages, but each must be reviewed by the auditor."
          incorrectFeedback="This requires a pattern-based approach. Going-concern language varies widely across documents. A simple keyword search would miss nuanced phrasing, while pattern recognition can identify thematic relevance."
        />

        <Quiz
          id="ch4-spot-method-3"
          question="Scenario: Verifying that all fixed assets above the capitalisation threshold of $5,000 are included in the fixed-asset register."
          options={[
            { text: 'Rule-based (deterministic)', correct: true },
            { text: 'Pattern-based (probabilistic)', correct: false },
          ]}
          correctFeedback="Correct. The threshold is a fixed number. The check is binary: is the asset value at or above $5,000, and is it in the register? This is a deterministic comparison with no ambiguity."
          incorrectFeedback="This is a rule-based task. You are comparing a value against a fixed threshold — a deterministic operation that produces a definitive yes-or-no answer every time."
        />

        <Quiz
          id="ch4-spot-method-4"
          question="Scenario: Analysing the tone and sentiment of management's discussion and analysis (MD&A) to assess whether disclosures are consistent with financial results."
          options={[
            { text: 'Rule-based (deterministic)', correct: false },
            { text: 'Pattern-based (probabilistic)', correct: true },
          ]}
          correctFeedback="Correct. Sentiment and tone analysis requires interpreting language in context. There are no fixed rules for what constitutes 'optimistic' or 'cautious' phrasing — this is inherently probabilistic and requires professional judgment to validate."
          incorrectFeedback="This is a pattern-based task. Tone and sentiment are subjective qualities of language that cannot be captured by fixed rules. AI can provide useful indicators, but the auditor must exercise judgment on the final assessment."
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Classify Your Own Audit Tasks</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Apply the rules vs. probability framework to a real task from your current engagement. This classification determines your control requirements.</p>

        <FormBuilder
          id="task-classify"
          title="Task Classification Card"
          fields={[
            {
              type: 'textarea',
              label: 'Describe the audit task',
              variable: 'taskDesc',
              placeholder: 'e.g., Reviewing 150 vendor contracts to identify those with automatic renewal clauses that could create unrecorded liabilities.',
              rows: 3,
            },
            {
              type: 'select',
              label: 'Is the expected answer binary/exact or interpretive?',
              variable: 'answerType',
              options: [
                { value: '', label: 'Select…' },
                { value: 'Binary/Exact — there is one correct answer (points toward rule-based)', label: 'Binary/Exact' },
                { value: 'Interpretive — the answer requires judgment or context (points toward pattern-based)', label: 'Interpretive' },
                { value: 'Mixed — some parts are exact, some require interpretation', label: 'Mixed' },
              ],
            },
            {
              type: 'select',
              label: 'Does the input vary in format or language?',
              variable: 'inputVariation',
              options: [
                { value: '', label: 'Select…' },
                { value: 'No — inputs are standardised and consistent (points toward rule-based)', label: 'No — standardised inputs' },
                { value: 'Yes — inputs vary significantly in format, wording, or structure (points toward pattern-based)', label: 'Yes — variable inputs' },
              ],
            },
            {
              type: 'select',
              label: 'Your classification',
              variable: 'classification',
              options: [
                { value: '', label: 'Select…' },
                { value: 'Rule-based (deterministic) — output is evidence', label: 'Rule-based (deterministic)' },
                { value: 'Pattern-based (probabilistic) — output is a lead', label: 'Pattern-based (probabilistic)' },
                { value: 'Hybrid — rule-based core with pattern-based elements', label: 'Hybrid' },
              ],
            },
            {
              type: 'textarea',
              label: 'What controls does this classification imply? (See Page 9)',
              variable: 'controls',
              placeholder: 'e.g., If pattern-based: require human review of every flagged item, verify a sample against source documents, document the AI tool used and its limitations.',
              rows: 3,
            },
          ]}
          template={`Your Task Classification

Task: {{taskDesc}}
Answer Type: {{answerType}}
Input Variation: {{inputVariation}}
Classification: {{classification}}
Control Implications: {{controls}}`}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="success" icon="&#9989;" title="The Takeaway">
          <p>When someone says "AI can do this," your first question should be: "Is this a rules problem or a patterns problem?" The answer determines your level of reliance, your controls, and whether the output qualifies as evidence or merely as a lead worth investigating.</p>
        </Alert>
      </ScrollReveal>
    </div>
  )
}
