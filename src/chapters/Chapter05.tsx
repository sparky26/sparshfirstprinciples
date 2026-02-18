import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Callout from '../components/content/Callout'
import JourneyMap from '../components/content/JourneyMap'
import Comparison from '../components/content/Comparison'
import Alert from '../components/content/Alert'
import Accordion from '../components/widgets/Accordion'
import Quiz from '../components/widgets/Quiz'
import FormBuilder from '../components/widgets/FormBuilder'

export default function Chapter05() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={6}
        title="The 6-Step Decomposition"
        subtitle="If you can’t explain the problem cleanly, no tool will save you."
      />

      <ScrollReveal>
        <Callout label="Core Principle">
          <p>Every failed AI initiative we’ve reviewed shares a common root cause: the problem was never properly defined. The tool wasn’t wrong — the question was.</p>
        </Callout>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Why Decomposition Matters</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">In audit, we scope before we test. We define materiality before we sample. We identify risks before we design procedures. The same discipline applies to AI: define the problem completely before choosing any tool.</p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">You now have two frameworks in your toolkit. Page 3 gave you data classification — structured or unstructured, versioned or unversioned. Page 4 gave you method types — rules, patterns, or hybrids. This page puts those frameworks to work inside a structured decomposition that forces clarity before action.</p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The 6-Step Template</h2>

        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Problem Decomposition — The 6 Steps</h3>
        </div>

        <JourneyMap
          steps={[
            {
              marker: '1',
              title: 'Problem Statement',
              description: 'What exactly are you trying to solve? One sentence, no jargon, no solution embedded. If you can’t state the problem without naming a tool, you haven’t found the problem yet.',
              status: 'completed',
            },
            {
              marker: '2',
              title: 'Current Approach',
              description: 'How is this handled today? What works, what doesn’t, and what are the pain points? Be honest about the current state — not the idealised version of it.',
              status: 'completed',
            },
            {
              marker: '3',
              title: 'Expected End Goal',
              description: 'What does “done well” look like? Define the output, not the method. If you catch yourself describing how instead of what, step back.',
              status: 'completed',
            },
            {
              marker: '4',
              title: 'Data Type',
              description: 'Is the information structured or unstructured? Versioned or unversioned? You covered this in Page 3. Apply the data classification matrix here — the answer directly shapes what tools are viable.',
              status: 'active',
            },
            {
              marker: '5',
              title: 'Method Type',
              description: 'Is this best solved with rules or patterns? Or a combination? You covered this in Page 4. A deterministic task paired with a probabilistic tool is a mismatch — catch it here, not after deployment.',
              status: 'active',
            },
            {
              marker: '6',
              title: 'Risk Controls',
              description: 'If pattern-based: what review, validation, or override controls are needed? If the method involves any probabilistic element, this step is not optional — it’s where professional defensibility lives.',
              status: 'pending',
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Good vs. Bad Problem Statements</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The problem statement in Step 1 is where most decompositions succeed or fail. A well-written problem statement is specific, measurable, and free of embedded solutions.</p>

        <Comparison
          doTitle="Do — Specific, Measurable, Solution-Free"
          dontTitle="Don’t — Vague, Tool-Driven, Undefined"
          doContent={
            <ul className="space-y-2">
              <li>“We need to identify journal entries posted outside normal business hours that exceed our materiality threshold.”</li>
              <li>“We need to compare the client’s revenue recognition timing against contract delivery dates for 3,200 transactions.”</li>
              <li>“We need to extract key terms from 140 lease agreements and map them to the disclosure checklist.”</li>
            </ul>
          }
          dontContent={
            <ul className="space-y-2">
              <li>“We want to use AI to improve our journal entry testing.”</li>
              <li>“We need a tool to help with revenue.”</li>
              <li>“Can AI read our lease contracts?”</li>
            </ul>
          }
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="warning" icon="&#9888;" title="Watch for Embedded Solutions">
          <p>If your problem statement already names a tool or technology, you’ve skipped the thinking. “We need AI to classify transactions” is a solution disguised as a problem. The real problem might be: “We need to classify 50,000 transactions by risk category within two days.” The decomposition tells you whether AI is the right path — the problem statement should never assume it.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">When Decomposition Reveals “Don’t Use AI”</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Sometimes the decomposition shows your data is unstructured, unversioned, and the task needs deterministic certainty. The answer in that case is: AI isn’t the right tool. Walking away is a valid outcome — and often the most professionally rigorous one.</p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">If your decomposition reveals that Steps 4 and 5 point away from AI, that’s not a failure of the template. That’s the template doing its job. You’ve saved your team from investing hours in a tool that was never going to deliver defensible results. The data classification from Page 3 told you the input was unreliable. The method framework from Page 4 told you the task demands determinism. The decomposition simply brought those findings together into a clear decision.</p>

        <Alert variant="info" icon="&#128161;" title="A Finding, Not a Failure">
          <p>The best outcome of a decomposition exercise is sometimes: “Don’t automate this.” That finding is worth more than any tool demo.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Decomposition Failure Modes</h2>

        <Accordion
          allowMultiple
          items={[
            {
              id: 'ch5-failure-modes',
              title: 'When the Decomposition Itself Is Wrong',
              content: (
                <div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">What if the problem is genuinely irreducible? What if you’ve decomposed it into the wrong sub-problems? Two warning signs:</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>(1) You can’t fill in Steps 4–5 clearly</strong> — the data types and methods keep shifting depending on which angle you take. This usually means the problem needs to be broken into multiple smaller problems, each with its own decomposition. A single problem that requires both structured rule-checking <em>and</em> unstructured pattern-matching is likely two problems wearing one name.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed"><strong>(2) Your problem statement keeps changing as you work through the steps.</strong> This usually means you haven’t found the real problem yet — you’re decomposing a symptom. Go back to Step 1. Talk to the people closest to the work. The real problem is usually one layer deeper than the one you started with.</p>
                </div>
              ),
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Test Your Problem Statements</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">A good problem statement is specific, scoped, and solution-neutral. A bad one embeds assumptions or skips straight to tools. Can you tell the difference?</p>

        <Quiz
          id="ch5-problem-1"
          question="Evaluate this problem statement: “We need to use AI to review contracts faster.”"
          options={[
            { text: 'Good — it identifies the task and the tool', correct: false },
            { text: 'Bad — it embeds the solution in the problem', correct: true },
          ]}
          correctFeedback="Correct. This statement assumes AI is the answer before defining the problem. It has no scope (which contracts?), no success criteria (what does “faster” mean?), and no output definition. A better version: “Determine which of the 200 procurement contracts contain change-of-control clauses that could be triggered by the proposed acquisition.”"
          incorrectFeedback="This is a bad problem statement. It embeds the solution (“use AI”) in the problem definition. It has no scope, no success criteria, and no defined output. Step 1 of decomposition requires a solution-neutral problem statement — describe what you need to know, not what tool to use."
        />

        <Quiz
          id="ch5-problem-2"
          question="Evaluate this problem statement: “Identify which of the 200 procurement contracts contain change-of-control clauses that could be triggered by the proposed acquisition, and flag any clauses with notification requirements under 30 days.”"
          options={[
            { text: 'Good — specific scope, defined output, clear success criteria', correct: true },
            { text: 'Bad — too detailed for a problem statement', correct: false },
          ]}
          correctFeedback="Correct. This statement defines: the scope (200 procurement contracts), the target (change-of-control clauses), the context (proposed acquisition), and a secondary criterion (30-day notification). It tells you exactly what “done” looks like without prescribing how to get there. This is a problem statement you can decompose."
          incorrectFeedback="This is actually a good problem statement. Detail is not the same as over-engineering. It has a defined scope (200 contracts), a clear target (change-of-control clauses), relevant context (the acquisition), and a measurable secondary criterion (30-day notification). A good problem statement is as specific as the task requires."
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Build Your Decomposition</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Use this builder to work through the 6-step decomposition for a specific problem on your engagement. Complete all six steps, then generate a summary you can share with your team or include in your planning documentation.</p>

        <FormBuilder
          id="decomposition-template"
          title="6-Step Problem Decomposition Builder"
          fields={[
            {
              type: 'textarea',
              label: '1. Problem Statement — What exactly are you trying to solve?',
              variable: 'problemStatement',
              placeholder: 'e.g., We need to identify related-party transactions across 12 subsidiaries where the counterparty name does not exactly match the known related-party list.',
              rows: 3,
            },
            {
              type: 'textarea',
              label: '2. Current Approach — How is this handled today?',
              variable: 'currentApproach',
              placeholder: 'e.g., Manual review of transaction listings by two team members, cross-referencing against a static list. Takes approximately 4 days per subsidiary.',
              rows: 3,
            },
            {
              type: 'textarea',
              label: '3. Expected End Goal — What does a good outcome look like?',
              variable: 'endGoal',
              placeholder: 'e.g., A complete list of transactions flagged as potential related-party items, with match confidence and the specific related party identified, ready for senior review.',
              rows: 3,
            },
            {
              type: 'select',
              label: '4. Data Type (See Page 3)',
              variable: 'dataType',
              options: [
                { value: '', label: 'Select data type...' },
                { value: 'Structured & Versioned', label: 'Structured & Versioned' },
                { value: 'Structured & Unversioned', label: 'Structured & Unversioned' },
                { value: 'Unstructured & Versioned', label: 'Unstructured & Versioned' },
                { value: 'Unstructured & Unversioned', label: 'Unstructured & Unversioned' },
                { value: 'Mixed types', label: 'Mixed types' },
              ],
            },
            {
              type: 'select',
              label: '5. Method Type (See Page 4)',
              variable: 'methodType',
              options: [
                { value: '', label: 'Select method type...' },
                { value: 'Rule-based (deterministic)', label: 'Rule-based (deterministic)' },
                { value: 'Pattern-based (probabilistic)', label: 'Pattern-based (probabilistic)' },
                { value: 'Hybrid approach', label: 'Hybrid approach' },
              ],
            },
            {
              type: 'textarea',
              label: '6. Risk Controls — What safeguards are needed?',
              variable: 'riskControls',
              placeholder: 'e.g., All flagged transactions reviewed by a senior team member before inclusion in the workpaper. False positives documented. AI confidence scores below 80% escalated for manual review.',
              rows: 3,
            },
          ]}
          template={`PROBLEM DECOMPOSITION SUMMARY — Generated {{today}}

1. PROBLEM STATEMENT
{{problemStatement}}

2. CURRENT APPROACH
{{currentApproach}}

3. EXPECTED END GOAL
{{endGoal}}

4. DATA TYPE
{{dataType}}

5. METHOD TYPE
{{methodType}}

6. RISK CONTROLS
{{riskControls}}

ASSESSMENT: Based on the data type ({{dataType}}) and method type ({{methodType}}), review whether the proposed approach is defensible. If either field points away from automation, document that finding and revisit the approach before proceeding.`}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="info" icon="&#128161;" title="Use This Before Every Tool Evaluation">
          <p>Use this template before any tool evaluation, vendor conversation, or automation proposal. If you can’t complete all six steps clearly, the initiative isn’t ready — and that’s a finding in itself.</p>
        </Alert>
      </ScrollReveal>
    </div>
  )
}
