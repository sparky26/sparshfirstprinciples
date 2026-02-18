import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Alert from '../components/content/Alert'
import Card from '../components/content/Card'
import StatCard from '../components/content/StatCard'
import Callout from '../components/content/Callout'
import Quiz from '../components/widgets/Quiz'
import Accordion from '../components/widgets/Accordion'
import FlipCards from '../components/widgets/FlipCards'

export default function Chapter01() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={1}
        title="The Wake-Up Call"
        subtitle="The auditor who catches the fabrication and the one who signs off on it."
      />

      <ScrollReveal>
        <Alert variant="danger" icon="⚠" title="A Composite Failure">
          <p>In 2024, an audit team at a mid-market firm used an AI summarisation tool to review 200 pages of client policy documents. The tool produced a clean, confident control narrative. The team verified key sections but missed one: the tool had fabricated a reference to a risk committee review that never happened. It made it to the audit file. The client noticed.</p>
        </Alert>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          This isn’t hypothetical. Variations of this story are already happening across the profession. The question isn’t whether AI will change auditing — it’s whether you’ll be the auditor who catches the fabrication or the one who signs off on it.
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Numbers You Can’t Ignore</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="bordered">
            <StatCard value="78%" label="of professional services firms now use or pilot AI tools" />
          </Card>
          <Card variant="bordered">
            <StatCard value="15–30%" label="of GenAI professional outputs contain inaccurate or fabricated content in controlled tests" />
          </Card>
          <Card variant="bordered">
            <StatCard value="60%" label="of AI-generated outputs that “sound right” contain at least one unverifiable claim" />
          </Card>
        </div>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Read that middle number again. Up to nearly one in three professional AI outputs contains something that isn’t true. And the outputs don’t come with a warning label. They come with the same confident, well-structured prose as the accurate ones. That’s the problem.
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">What This Booklet Gives You</h2>

        <Callout label="The Promise">
          <p>Over 12 pages, you’ll build a repeatable method to catch what others miss. Not by becoming technical. By thinking like what you already are: an auditor who demands evidence.</p>
        </Callout>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          You won’t need to write code. You won’t need to understand neural networks. You will need to be willing to slow down at exactly the moment when the tool is telling you to speed up. That discomfort is the point. The auditors who learn to sit with it — to interrogate confidence instead of accepting it — are the ones whose signatures will still mean something in five years.
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Interactive: Spot the Hallucination</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">One of these AI-generated control narrative excerpts contains a fabricated detail. Can you identify which one?</p>

        <Quiz
          id="ch1-spot-hallucination"
          question="Below are three AI-generated excerpts from a controls narrative. One contains a fabricated detail that doesn’t exist in any source document. Which one?"
          options={[
            { text: 'A. “The entity maintains a quarterly access review process, as documented in Section 4.2 of the IT Security Policy.”', correct: false },
            { text: 'B. “Segregation of duties is enforced through the ERP’s role-based access module, with annual recertification by the IT Director.”', correct: false },
            { text: 'C. “The Risk Committee reviews all control exceptions bi-annually, with minutes recorded per the governance framework established in March 2019.”', correct: true },
          ]}
          correctFeedback="You caught it. There is no “governance framework established in March 2019” — the AI fabricated a plausible-sounding date and reference. This is exactly how hallucinations work: they sound authoritative, cite specific details, and pass a casual scan. The specificity is the trap."
          incorrectFeedback="That excerpt is actually verifiable against source documents. The fabricated one is Option C — “governance framework established in March 2019” doesn’t exist. The AI invented a plausible date and document name. Hallucinations are most dangerous when they’re specific, because specificity feels like evidence."
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Case Studies: When Nobody Asked the Right Question</h2>

        <Accordion
          allowMultiple
          items={[
            {
              id: 'dd-wirecard',
              title: 'Deep Dive: Wirecard — When Nobody Asked the First-Principles Question',
              content: (
                <>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">For years, Wirecard reported billions in revenue processed through third-party partners in Asia. Auditors relied on bank confirmations and trustee statements. The first-principles question that wasn’t asked: <strong>“Can we independently verify that these bank accounts exist and contain the reported balances?”</strong></p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">When investigators finally asked that question, they found €1.9 billion that didn’t exist. The controls looked right. The documentation looked right. The underlying reality was fabricated.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">First-principles thinking doesn’t start with “does the documentation support this?” It starts with <strong>“what would I need to see to know this is actually true?”</strong></p>
                </>
              ),
            },
            {
              id: 'dd-carillion',
              title: 'Deep Dive: Carillion — The Going-Concern Signal Everyone Saw and Nobody Acted On',
              content: (
                <>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Carillion’s accounts showed deteriorating cash flows, rising debt, and aggressive revenue recognition for years before its 2018 collapse. The signals were visible. The going-concern assessment was optimistic.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The first-principles question: <strong>“If we strip away management’s narrative and look only at the cash flows, does this business generate enough cash to meet its obligations in the next 12 months?”</strong></p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The answer was clearly no — but the assessment was built on management projections rather than observable cash reality.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">When AI tools generate going-concern assessments, they process the same management narrative. They don’t independently verify cash reality. The risk is that AI makes it easier to produce a well-written assessment that still misses the fundamental question.</p>
                </>
              ),
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">AI Marketing Claims vs. Audit Reality</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Flip each card to see the audit reality behind common AI marketing claims. Tap or click to flip.</p>

        <FlipCards
          cards={[
            {
              front: <>“99% Accuracy”</>,
              back: <>On what task? Measured on what data? Compared to what baseline? A 99% accuracy rate on training data may drop to 70% on your client’s messy, real-world documents. Always ask: accuracy at what, measured how?</>,
            },
            {
              front: <>“Saves 80% of Time”</>,
              back: <>On which step? Does that include the time you spend verifying the output? A tool that drafts in 10 minutes but requires 3 hours of verification hasn’t saved you 80% — it’s shifted the work from creation to review.</>,
            },
            {
              front: <>“Enterprise-Grade AI”</>,
              back: <>What does ‘enterprise-grade’ mean? Does it mean SOC 2 compliant? Data residency controls? Audit trail capability? Or is it just a marketing term for ‘expensive’? Ask for specifics or treat it as meaningless.</>,
            },
            {
              front: <>“Trusted by Leading Firms”</>,
              back: <>Which firms? For what use case? Under what controls? ‘Trusted by leading firms’ tells you nothing about whether it’s appropriate for YOUR engagement, YOUR data, or YOUR regulatory environment.</>,
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="success" icon="✏" title="Your Commitment Starts Here">
          <p>This booklet gives you twelve tools to ask the right questions — of AI, of vendors, of your own assumptions. The cost of reading it is an hour. The cost of not thinking this way is your signature on work you can’t defend.</p>
        </Alert>
      </ScrollReveal>
    </div>
  )
}
