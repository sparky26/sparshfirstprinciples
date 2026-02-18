import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Callout from '../components/content/Callout'
import Card from '../components/content/Card'
import Alert from '../components/content/Alert'
import JourneyMap from '../components/content/JourneyMap'
import Checklist from '../components/content/Checklist'
import Quiz from '../components/widgets/Quiz'
import FormBuilder from '../components/widgets/FormBuilder'

export default function Chapter12() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={13}
        title="The Dare: Your Next 30 Days"
        subtitle="You’ve read the frameworks. Now the only question is what you do with them."
      />

      <ScrollReveal>
        <Callout label="The Dare">
          <p>This booklet gave you twelve tools. A decomposition template. An evidence hierarchy. A decision tree. A control framework. A vendor interrogation playbook. A failure anatomy that showed you exactly how things go wrong. None of it matters unless you use it. So here’s the dare.</p>
        </Callout>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The 30-Day Challenge</h2>

        <JourneyMap
          steps={[
            {
              marker: '1',
              title: 'Classify Every AI Claim',
              description: 'Apply the Fact/Assumption/Preference framework (Page 2) to every AI-related conversation you have this week. When someone says “AI can do this,” ask: fact, assumption, or preference? Don’t argue. Just classify — silently, in your own head. Notice how often assumptions masquerade as facts.',
              status: 'completed'
            },
            {
              marker: '2',
              title: 'Interrogate One Tool',
              description: 'Pick one AI tool your team currently uses. Run it through the first three questions of the decision tree (Page 8). Write down the answers. Don’t show anyone yet.',
              status: 'completed'
            },
            {
              marker: '3',
              title: 'Decompose a Real Task',
              description: 'Choose a real task from your current engagement. Complete the full 6-step decomposition (Page 5). If Step 4 or 5 points away from AI, document why. That documentation is valuable.',
              status: 'active'
            },
            {
              marker: '4',
              title: 'Run a Controlled Test',
              description: 'If the decomposition supports AI use, run the tool on a small test set. Apply the minimum viable control set from Page 9. Document what happened: what the AI produced, what was accurate, what wasn’t, and what you changed.',
              status: 'pending'
            },
            {
              marker: '5',
              title: 'Design a Control Framework',
              description: 'Design a control framework for one AI use case on your engagement. Map controls to failure modes (Page 9). Define which evidence tier applies (Page 6). Write it up as a one-page methodology note.',
              status: 'pending'
            },
            {
              marker: '6',
              title: 'Use CLEAR for Everything',
              description: 'Use the CLEAR request format (Page 11) for every AI interaction this week. Compare the quality of CLEAR-structured outputs versus your previous unstructured requests. Keep notes.',
              status: 'pending'
            },
            {
              marker: '7',
              title: 'Teach One Colleague',
              description: 'Teach one colleague the Fact/Assumption/Preference framework. Walk them through one decomposition. Share the decision tree. You don’t need to be an expert — you need to start the conversation.',
              status: 'pending'
            },
            {
              marker: '8',
              title: 'Present One Insight',
              description: 'Present one insight from your 30-day experience to your practice group, team meeting, or engagement debrief. It doesn’t need to be polished. It needs to be honest.',
              status: 'pending'
            }
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Quick Actions for Tomorrow</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">For those who want to start immediately. No excuses. No waiting for the right moment.</p>

        <Checklist
          interactive={true}
          items={[
            { text: 'Identify one AI tool you’ve used in the last month. Can you explain how it arrived at its output? If not, that’s your first investigation.', checked: false },
            { text: 'Write down one assumption your team makes about AI that hasn’t been tested. Just write it down. Awareness is the first step.', checked: false },
            { text: 'Open Page 5 (decomposition template) and fill it in for a real task. Time yourself. It takes less than 15 minutes.', checked: false },
            { text: 'Ask your engagement manager: “Do we have a policy on using AI output in working papers?” The answer tells you where your firm stands.', checked: false }
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Final Assessment: Key Concepts</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Before you commit to your 30-day plan, test yourself on the key concepts from this booklet. Four questions. No shortcuts.</p>

        <Quiz
          id="ch12-final-1"
          question="An AI tool produces a confident, well-written summary of a client’s revenue recognition policy. The summary includes specific section references and reads as authoritative. What is your FIRST action?"
          options={[
            { text: 'Verify every factual claim and reference against the source document', correct: true },
            { text: 'Check the AI’s confidence score to assess reliability', correct: false },
            { text: 'Ask a colleague if the summary looks reasonable', correct: false },
            { text: 'Accept it — the tool is approved by the firm', correct: false }
          ]}
          correctFeedback="Correct. Confidence of output tells you nothing about truthfulness of output (Page 4). Every reference could be fabricated. Every claim could be a hallucination. Verification against the source document is non-negotiable — regardless of how authoritative the output sounds."
          incorrectFeedback="Your first action must be to verify every factual claim against the source document. Confidence scores measure internal consistency, not truth (Page 4). Colleague review doesn’t catch hallucinated references. Firm approval of a tool doesn’t validate specific outputs. Only source verification catches fabrication."
        />
      </ScrollReveal>

      <ScrollReveal>
        <Quiz
          id="ch12-final-2"
          question="Your firm is evaluating a new AI tool. The vendor claims “95% accuracy.” What is the FIRST question you should ask?"
          options={[
            { text: '“Is that good enough for our needs?”', correct: false },
            { text: '“95% accuracy at what specific task, measured on what data, compared to what baseline?”', correct: true },
            { text: '“What do other firms using this tool report?”', correct: false },
            { text: '“Can we negotiate a better price?”', correct: false }
          ]}
          correctFeedback="Correct. “95% accuracy” is meaningless without context (Page 11). Accuracy at what task? Measured on what data? Compared to what baseline? A tool that’s 95% accurate at formatting but 60% accurate at summarisation is not a “95% accurate tool.” First-principles thinking demands you decompose the claim."
          incorrectFeedback="The first question is “95% accuracy at what specific task, measured on what data?” This is first-principles thinking applied to vendor claims (Page 2). “Is that good enough?” accepts the claim without examination. “What do others report?” is analogy-based reasoning. Decompose the claim before evaluating it."
        />
      </ScrollReveal>

      <ScrollReveal>
        <Quiz
          id="ch12-final-3"
          question="You’ve used AI to draft audit procedures for a revenue cycle engagement. The output will go into working papers that may be reviewed by regulators. What evidence tier applies?"
          options={[
            { text: 'Tier 1 — Lead only', correct: false },
            { text: 'Tier 2 — Corroborative evidence', correct: false },
            { text: 'Tier 3 — Primary evidence (requires full controls)', correct: true }
          ]}
          correctFeedback="Correct. If AI output goes directly into working papers as the basis for audit procedures, you are relying on it as primary evidence (Page 6). This requires the full control set: source verification, reperformance, cross-validation, named reviewer sign-off, and complete documentation of the AI tool and process used."
          incorrectFeedback="This is Tier 3 — Primary evidence. The AI output is going directly into regulatory-reviewed working papers as audit procedures. This is not a lead (Tier 1) or supporting evidence (Tier 2) — it is the primary deliverable. Tier 3 requires full controls: verification, reperformance, cross-validation, and documentation."
        />
      </ScrollReveal>

      <ScrollReveal>
        <Quiz
          id="ch12-final-4"
          question="A colleague says: “AI will replace auditors within 5 years.” Using first-principles thinking, this statement is a:"
          options={[
            { text: 'Fact — supported by industry trends', correct: false },
            { text: 'Assumption — an untested belief presented as inevitability', correct: true },
            { text: 'Preference — they want AI to replace auditors', correct: false }
          ]}
          correctFeedback="Correct. This is an assumption — it sounds authoritative, references a timeframe, and implies inevitability, but it is not verifiable, not evidence-based, and not a stated preference. It is a prediction treated as a fact. First-principles thinking (Page 2) requires you to classify it honestly: this is something believed, not something known."
          incorrectFeedback="This is an assumption. It is not a verifiable fact (no one can prove a 5-year prediction). It is not a preference (the colleague isn’t expressing a wish). It is an untested belief presented with the confidence of a fact. This is exactly the pattern the Fact/Assumption/Preference framework (Page 2) is designed to catch."
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Your 30-Day Professional Commitment</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Don’t just read this. Write it down. A commitment you don’t record is a wish you’ll forget.</p>

        <FormBuilder
          id="commitment-plan"
          title="Your 30-Day Professional Commitment"
          fields={[
            {
              type: 'textarea',
              label: 'What is the first AI-related assumption you will test?',
              variable: 'firstAssumption',
              placeholder: 'e.g., That our document summarisation tool accurately captures all material controls from policy documents.',
              rows: 3
            },
            {
              type: 'textarea',
              label: 'What engagement task will you decompose using the 6-step template?',
              variable: 'decompositionTask',
              placeholder: 'e.g., Reviewing 150 pages of client procurement policies to identify segregation of duties controls.',
              rows: 3
            },
            {
              type: 'text',
              label: 'Who will you teach the framework to by Day 30?',
              variable: 'teachWho',
              placeholder: 'e.g., A fellow senior on my engagement team'
            },
            {
              type: 'text',
              label: 'What is your Day 1 start date?',
              variable: 'startDate',
              placeholder: 'YYYY-MM-DD'
            },
            {
              type: 'textarea',
              label: 'What insight will you share with your team?',
              variable: 'insightToShare',
              placeholder: 'e.g., How the decomposition process changed my assessment of whether AI was appropriate for our lease abstraction task.',
              rows: 3
            }
          ]}
          template="Assumption I Will Test: {{firstAssumption}}\n\nTask I Will Decompose: {{decompositionTask}}\n\nPerson I Will Teach: {{teachWho}}\n\nDay 1 Start Date: {{startDate}}\n\nInsight I Will Share: {{insightToShare}}"
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Uncomfortable Truth</h2>

        <Card variant="purple">
          <p>You will face pressure to use AI to hit deadlines. Your manager will expect it. Your client will ask about it. And in those moments, the question won’t be “is this tool approved?” It will be “can I defend this work if it’s challenged?”</p>
          <p className="mt-4">This booklet taught you how to answer that question. Don’t skip the answer because the deadline is close. Don’t skip the verification because the output looks right. Don’t skip the documentation because it takes time. The shortcuts are where the failures live.</p>
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <Card variant="elevated" title="The Profession Is Splitting in Two">
          <p>On one side: auditors who understand what AI actually does — how it works, where it fails, and what controls make it safe. They ask first-principles questions. They verify. They document. They can defend every word in their working papers.</p>
          <p className="mt-4">On the other side: auditors who are told what AI does — by vendors, by headlines, by colleagues who also haven’t checked. They adopt tools because everyone else is. They skip verification because the output looks right. They can’t explain how a conclusion was reached because they never asked.</p>
          <p className="mt-4">This booklet gave you the foundation to be in the first group. What you do with it determines which group you’re in.</p>
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="success" icon="⚡" title="Start Today">
          <p>The first auditor at your firm who develops genuine competence with AI — who can evaluate tools, design controls, and defend their work — becomes indispensable. That could be you. Or it could be someone who read this booklet and went deeper. Start today.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <Card variant="elevated">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">About the Author</h3>
            <h4 className="text-lg font-semibold">Sparsh Gupta</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Product Manager @Grant Thornton · AI Strategist · Co-Founder, EonLex Technologies</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <p className="text-sm text-gray-700 dark:text-gray-300"><strong>Grant Thornton</strong> — PM, AI-driven Audit Transformation</p>
                <p className="text-sm text-gray-700 dark:text-gray-300"><strong>EonLex Technologies</strong> — Co-Founder, GenAI + Legal Tech</p>
                <p className="text-sm text-gray-700 dark:text-gray-300"><strong>Northvolt AB</strong> — Gen AI Procurement &amp; Supply Chain</p>
                <p className="text-sm text-gray-700 dark:text-gray-300"><strong>GreyB Services</strong> — Patent Analytics &amp; IP Strategy</p>
                <p className="text-sm text-gray-700 dark:text-gray-300"><strong>Kyushu University</strong> — AI/ML Research</p>
              </div>
              <div>
                <p className="text-sm text-gray-700 dark:text-gray-300">5+ years across AI product management, generative AI implementation, and innovation strategy. This research draws on firsthand experience building and deploying AI-driven products across audit, legal tech, procurement, and IP — observing how organisations adopt, over-correct, and eventually stabilise around new technology paradigms.</p>
              </div>
            </div>
          </div>
        </Card>
      </ScrollReveal>
    </div>
  )
}
