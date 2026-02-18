import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Alert from '../components/content/Alert'
import Card from '../components/content/Card'
import Callout from '../components/content/Callout'
import Matrix from '../components/content/Matrix'
import JourneyMap from '../components/content/JourneyMap'
import Quiz from '../components/widgets/Quiz'
import Accordion from '../components/widgets/Accordion'
import FormBuilder from '../components/widgets/FormBuilder'

export default function Chapter02() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={3}
        title="What “First Principles” Actually Means"
        subtitle="Strip away assumptions until only facts remain. Then rebuild."
      />

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Pattern Behind the Profession’s Costliest Failures</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          The profession’s costliest failures share a pattern: assumptions treated as facts. Wirecard’s €1.9 billion didn’t vanish overnight — it was never there. The documentation looked right. The representations sounded right. The confirmations appeared to check out. What was missing was the most basic question: <em>“Is this actually true?”</em>
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          First-principles thinking is the discipline of asking that question before it’s too late. Not after the restatement. Not during the regulatory inquiry. Before you sign.
        </p>

        <Callout label="Core Definition">
          <p>First-principles thinking means questioning every assumption until you reach statements that are undeniably, verifiably true — then building your approach from there. Not from analogy. Not from convention. From facts.</p>
        </Callout>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Assumption Trap</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Most decisions in professional services are made by analogy: “This is how we’ve always done it,” “Other firms do it this way,” “The vendor recommended this approach.” These aren’t wrong — but they’re not foundations. They’re conventions. And conventions fail when the landscape shifts beneath them.
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          AI has shifted the landscape. Tools that didn’t exist two years ago are now embedded in audit workflows. Vendors promise speed, accuracy, and confidence. But the same professional instinct that should make you question a client’s too-clean trial balance should make you question a tool’s too-confident output. The starting point is the same: separate what you <strong>know</strong> from what you <strong>believe</strong> from what you <strong>prefer</strong>.
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Fact / Assumption / Preference Matrix</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Every belief in your work sits at one of three levels. Knowing which level you’re operating on is the difference between rigour and recklessness.
        </p>

        <Card variant="purple">
          <Matrix
            headers={['Layer', 'Definition', 'Audit Example']}
            rows={[
              [<strong>Fact</strong>, 'Verifiable, evidence-backed, true regardless of opinion', '“This general ledger has 50,000 entries for FY2025.”'],
              [<strong>Assumption</strong>, 'Believed true but not verified for this context', '“AI can accurately classify all 50,000 entries.”'],
              [<strong>Preference</strong>, 'A choice based on comfort, habit, or convention', '“We should use AI because it’s faster.”'],
            ]}
          />
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Rebuild Step</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Stripping away assumptions is only half the work. The other half is rebuilding — deliberately, from verified ground up. Here’s the sequence:
        </p>

        <JourneyMap
          steps={[
            {
              marker: '1',
              title: 'State what you know (facts only)',
              description: '“What is objectively, verifiably true?” — Not what the client told you. Not what the prior year file says. What you can independently confirm right now.',
              status: 'completed',
            },
            {
              marker: '2',
              title: 'Identify what you’ve assumed',
              description: '“What are you taking for granted?” — That the tool works as described. That the data is complete. That last year’s approach still fits. Name every assumption explicitly.',
              status: 'active',
            },
            {
              marker: '3',
              title: 'Design the simplest reliable approach',
              description: '“Given only the facts, what’s the most direct path?” — If the facts alone don’t support a defensible conclusion, no amount of tooling will bridge the gap.',
              status: 'pending',
            },
            {
              marker: '4',
              title: 'Add complexity only where justified',
              description: '“Layer in tools, automation, or AI only where they demonstrably improve the outcome.” — Every addition must earn its place with evidence, not enthusiasm.',
              status: 'pending',
            },
          ]}
        />

        <Alert variant="warning" icon="⚠" title="The Cost Equation">
          <p>The cost of first-principles thinking is time. The cost of <em>not</em> doing it is your signature on a flawed opinion.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Interactive: Classify the Statement</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">For each statement, decide: is it a fact, an assumption, or a preference? Tap your answer to check.</p>

        <Quiz
          id="ch2-classify-1"
          question={'“Our AI tool has been tested by the vendor and performs well.”'}
          options={[
            { text: 'Fact', correct: false },
            { text: 'Assumption', correct: true },
            { text: 'Preference', correct: false },
          ]}
          correctFeedback="Correct. The vendor’s test conditions, data, and success criteria may differ from yours. Until you’ve validated it on your data, under your conditions, it’s an assumption wearing the clothes of a fact."
          incorrectFeedback="This is an assumption. “Performs well” by whose measure? On what data? Under what conditions? The vendor’s test may not reflect your reality."
        />

        <Quiz
          id="ch2-classify-2"
          question={'“The client’s trial balance contains 12,400 journal entries for the audit period.”'}
          options={[
            { text: 'Fact', correct: true },
            { text: 'Assumption', correct: false },
            { text: 'Preference', correct: false },
          ]}
          correctFeedback="Correct. This is a verifiable, objective statement. You can count the entries and confirm it."
          incorrectFeedback="This is a fact — a specific, verifiable data point that can be confirmed by counting entries in the system."
        />

        <Quiz
          id="ch2-classify-3"
          question={'“We should use the AI summarisation tool because it will save time on document reviews.”'}
          options={[
            { text: 'Fact', correct: false },
            { text: 'Assumption', correct: false },
            { text: 'Preference', correct: true },
          ]}
          correctFeedback="Correct. “We should” signals a preference. The time-saving claim is an untested assumption. The desire to use AI is a choice, not a necessity."
          incorrectFeedback="This is a preference. “We should” expresses a desire. The time-saving claim embedded in it is also an untested assumption."
        />

        <Accordion
          allowMultiple
          items={[
            {
              id: 'dd-analogy-fails',
              title: 'Deep Dive: Why Analogy Fails in the AI Age',
              content: (
                <>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Analogy works when the new situation is genuinely similar to the old one. “We used this sampling approach on a similar engagement” is reasonable because the underlying statistical principles haven’t changed. But “other firms are using this AI tool” is a dangerous analogy because:</p>
                  <ol className="list-decimal list-inside space-y-1 text-gray-700 dark:text-gray-300 mb-4">
                    <li>Their data may be structurally different from yours.</li>
                    <li>Their risk tolerance may differ.</li>
                    <li>Their controls may be stronger or weaker.</li>
                    <li>The tool’s performance on their data tells you nothing about its performance on yours.</li>
                  </ol>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">First-principles thinking replaces “what are others doing?” with “what does our specific situation require?” That shift — from external reference to internal evidence — is the foundation of professional judgment in an age where the tools change faster than the guidance.</p>
                </>
              ),
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Your Engagement’s Assumption Audit</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Apply the Fact/Assumption/Preference framework to your own engagement. Document one AI-related assumption your team currently makes.</p>

        <FormBuilder
          id="assumption-audit"
          title="Assumption Audit Card"
          fields={[
            {
              type: 'textarea',
              label: 'What is one AI-related assumption your team currently makes?',
              variable: 'assumption',
              placeholder: 'e.g., Our AI summarisation tool accurately captures all material controls from policy documents.',
              rows: 3,
            },
            {
              type: 'textarea',
              label: 'What evidence supports this assumption?',
              variable: 'evidence',
              placeholder: 'e.g., The vendor demo showed accurate results on sample documents. We haven’t tested it on our client’s actual data.',
              rows: 3,
            },
            {
              type: 'textarea',
              label: 'What would disprove this assumption?',
              variable: 'disprove',
              placeholder: 'e.g., Running the tool on 10 client policy documents and finding it missed material controls in more than 2.',
              rows: 3,
            },
            {
              type: 'select',
              label: 'Classification',
              variable: 'classification',
              options: [
                { value: '', label: 'Select…' },
                { value: 'Fact — verified and objectively true', label: 'Fact' },
                { value: 'Assumption — believed but not yet tested', label: 'Assumption' },
                { value: 'Preference — a choice, not an evidence-based conclusion', label: 'Preference' },
              ],
            },
          ]}
          template="**Assumption:** {{assumption}}\n\n**Supporting Evidence:** {{evidence}}\n\n**What Would Disprove It:** {{disprove}}\n\n**Classification:** {{classification}}\n\n**Next Step:** If this is an assumption, design a test. If it’s a preference, acknowledge it. If it’s a fact, document the evidence."
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="success" icon="✅" title="The Takeaway">
          <p>Before evaluating any tool, approach, or AI output: separate facts from assumptions from preferences. Then build your approach from facts up, not from preferences down. This is the foundation everything else in this booklet builds on.</p>
        </Alert>
      </ScrollReveal>
    </div>
  )
}
