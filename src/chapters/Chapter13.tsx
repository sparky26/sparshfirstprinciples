import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Alert from '../components/content/Alert'
import Card from '../components/content/Card'
import Callout from '../components/content/Callout'
import Badge from '../components/content/Badge'
import Matrix from '../components/content/Matrix'
import Comparison from '../components/content/Comparison'
import JourneyMap from '../components/content/JourneyMap'

export default function Chapter13() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={2}
        title="The Thesis"
        subtitle="Why this guide exists. The uncomfortable truth about AI in audit that nobody talks about."
      />

      {/* Section 1: Model Differences */}
      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">1. Model Differences Don't Matter Much Anymore</h2>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Every few weeks there's a new "best" model. GPT-4o vs Claude vs Gemini vs the latest open-source drop. People argue endlessly about benchmark scores — "this one got 46, that one got 53."
        </p>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          Here's the thing:
        </p>

        <div className="space-y-4 mb-6">
          <Alert variant="success" icon="✓" title="All Frontier Models Are Competent">
            <p>Every major model can draft memos, summarise policy documents, analyse data patterns, and explain complex standards. The capability gap between them is shrinking every month.</p>
          </Alert>

          <Alert variant="success" icon="✓" title="They Produce Real Work Product">
            <p>Claude, ChatGPT, Gemini — any of them can generate control narratives, draft risk assessments, summarise board minutes, and structure working papers. The "which model" debate is mostly noise at this point.</p>
          </Alert>

          <Alert variant="success" icon="✓" title="Same Capability Band">
            <p>They all sit in roughly the same performance band for practical audit tasks. One might be slightly better at financial analysis, another at document summarisation. It barely matters for real work.</p>
          </Alert>
        </div>

        <Callout label="Bottom Line">
          <p>Benchmarks ≠ real productivity. Arguing over which model scores 3% higher on a reasoning test is like arguing over which calculator is "best." The auditor's judgement matters more than the tool.</p>
        </Callout>
      </ScrollReveal>

      {/* Section 2: AI Is a Multiplier */}
      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">2. AI Is NOT a Skill Upgrade — It's a Multiplier</h2>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          This is the core idea behind everything in this guide. Most people think of AI as:
        </p>

        <Comparison
          doTitle="Right Mental Model"
          dontTitle="Wrong Mental Model"
          doContent={
            <div>
              <p className="font-mono text-base font-semibold mb-2">your skill × AI = actual output</p>
              <p>AI <strong>multiplies</strong> whatever you already are. Good or bad.</p>
            </div>
          }
          dontContent={
            <div>
              <p className="font-mono text-base font-semibold mb-2">your skill + AI boost = better output</p>
              <p>This assumes AI adds a fixed amount of quality. It doesn't.</p>
            </div>
          }
        />

        <div className="mt-6 mb-4">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Here's what that looks like in practice:</p>
        </div>

        <Matrix
          headers={['Auditor Profile', 'Skill Level', 'Without AI', 'With AI (multiplied)']}
          rows={[
            [
              <span key="q1" className="flex items-center gap-2"><Badge variant="danger">Skips verification</Badge></span>,
              '−0.2',
              'Missed risks',
              'Missed risks, faster',
            ],
            [
              <span key="q2" className="flex items-center gap-2"><Badge variant="orange">Box-ticker</Badge></span>,
              '0.3',
              'Surface-level work',
              'Surface-level work, faster',
            ],
            [
              <span key="q3" className="flex items-center gap-2"><Badge variant="success">Diligent</Badge></span>,
              '0.8',
              'Solid audit work',
              'Solid audit work, faster',
            ],
            [
              <span key="q4" className="flex items-center gap-2"><Badge variant="purple">First-principles thinker</Badge></span>,
              '1.0',
              'Exceptional judgement',
              <strong key="r4" className="text-brand-700 dark:text-brand-300">Scary productive</strong>,
            ],
          ]}
        />

        <div className="mt-6">
          <Alert variant="warning" icon="⚠" title="The Uncomfortable Truth">
            <p>AI doesn't make careless auditors diligent. It just amplifies whatever you already are. An auditor who doesn't verify sources will now produce more unverified work, faster. An auditor who skips the "does this actually make sense?" question will now skip it at scale.</p>
          </Alert>
        </div>
      </ScrollReveal>

      {/* Section 3: Real Leverage */}
      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">3. Real Leverage = Grunt Work Automation</h2>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          The true wins from AI aren't about hype. They're not about:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card variant="bordered" icon="✗" title="Bigger Models">
            <p>Adding more parameters doesn't solve your professional judgement gaps.</p>
          </Card>
          <Card variant="bordered" icon="✗" title="Better Benchmarks">
            <p>A model that scores 2% higher won't catch a misstatement you weren't looking for.</p>
          </Card>
          <Card variant="bordered" icon="✗" title="Latest Model Drop">
            <p>The newest release won't teach you how to assess going-concern risk.</p>
          </Card>
        </div>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          The real wins are the boring stuff that eats your hours:
        </p>

        <div className="space-y-4 mb-6">
          <Alert variant="success" icon="✓">
            <p><strong>"Summarise these 200 pages of policy documents and flag inconsistencies"</strong> — Instead of manually reading every page, AI gives you a structured summary in minutes. You verify the critical sections.</p>
          </Alert>

          <Alert variant="success" icon="✓">
            <p><strong>"Draft the control narrative for this process walkthrough"</strong> — The repetitive documentation that takes hours — AI drafts it in minutes. You review, adjust, and verify against source evidence.</p>
          </Alert>

          <Alert variant="success" icon="✓">
            <p><strong>"Compare this year's disclosures against last year's and IFRS requirements"</strong> — Mechanical comparison work that's tedious but essential. Perfect AI task.</p>
          </Alert>

          <Alert variant="success" icon="✓">
            <p><strong>"Explain this accounting standard and how it applies to this transaction"</strong> — Instead of 30 minutes searching through guidance, get a targeted explanation with the relevant paragraphs identified.</p>
          </Alert>
        </div>

        <Callout label="Real Leverage">
          <p>That's where AI saves massive time. Not in replacing your professional judgement, but in eliminating the grunt work so you can focus on the decisions that actually matter — risk assessment, evidence evaluation, and the questions that only an experienced auditor knows to ask.</p>
        </Callout>
      </ScrollReveal>

      {/* Section 4: Why This Guide Exists */}
      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">So Why Does This Guide Exist?</h2>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          If AI just multiplies your ability, then the path to "scary productive" is clear:
        </p>

        <JourneyMap
          steps={[
            {
              marker: '1',
              title: 'Raise your professional skill',
              description: 'Understand evidence standards, risk assessment, verification methods, and professional scepticism. The higher your base skill, the more AI amplifies it.',
              status: 'completed',
            },
            {
              marker: '2',
              title: 'Learn to ask the right questions',
              description: 'AI is only as good as what you ask for. Vague requests get vague outputs. Specific, well-structured prompts get work product you can actually rely on.',
              status: 'completed',
            },
            {
              marker: '3',
              title: 'Know what "good work" looks like',
              description: "If you can't evaluate AI output, you can't use AI effectively. This guide teaches you what to look for so you can spot fabrications before they reach the audit file.",
              status: 'active',
            },
            {
              marker: '4',
              title: 'Build verification instincts',
              description: 'Things will go wrong. AI will hallucinate. The auditor who can systematically verify and challenge AI output will always outperform the one who just accepts it.',
              status: 'pending',
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Card variant="purple" icon="💡" title="What Really Matters">
          <p className="text-base leading-relaxed">
            What really matters isn't which model you use — it's your professional judgement, because AI just multiplies your ability, not replaces it.
          </p>
        </Card>

        <div className="mt-6">
          <Alert variant="success" icon="✓" title="This Guide Is the Multiplier Upgrade">
            <p>Every chapter that follows is designed to sharpen your first-principles thinking — so that when you pair it with any AI tool, the output is work you'd stake your professional reputation on.</p>
          </Alert>
        </div>
      </ScrollReveal>
    </div>
  )
}
