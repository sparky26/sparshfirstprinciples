import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Alert from '../components/content/Alert'
import Card from '../components/content/Card'
import Comparison from '../components/content/Comparison'
import Accordion from '../components/widgets/Accordion'
import Quiz from '../components/widgets/Quiz'
import FlipCards from '../components/widgets/FlipCards'

export default function Chapter07() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={8}
        title="What GenAI Can and Cannot Do"
        subtitle="It will never say “I don’t know.” That’s your problem, not its limitation."
      />

      <ScrollReveal>
        <Alert variant="danger" icon="⚠" title="Confident ≠ Correct">
          <p>Generative AI is designed to produce fluent, authoritative-sounding text. It will never say “I don’t know” on its own. A polished answer and a correct answer are two entirely different things. The gap between them is where your professional risk lives.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Strengths and Weaknesses at a Glance</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Not every task is suited to GenAI. The grid below separates tasks where GenAI adds genuine value from tasks where it introduces unacceptable risk without additional controls.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="teal" icon="✅" title="Great For">
            <ul className="list-disc pl-5 space-y-1">
              <li>Summarising long documents into key points</li>
              <li>Drafting first versions of memos or reports</li>
              <li>Reformatting data from one structure to another</li>
              <li>Brainstorming alternative explanations or approaches</li>
              <li>Extracting themes and patterns from large text sets</li>
              <li>Translating technical language into plain English</li>
            </ul>
          </Card>
          <Card variant="purple" icon="❌" title="Risky For">
            <ul className="list-disc pl-5 space-y-1">
              <li>Performing calculations or financial arithmetic</li>
              <li>Providing traceable sources or citations</li>
              <li>Guaranteeing consistent results across runs</li>
              <li>Making judgments requiring professional accountability</li>
              <li>Processing confidential data without controls</li>
              <li>Replacing independent verification of material facts</li>
            </ul>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Three Failure Modes of GenAI</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Every time you use GenAI, the output can fail in one of three distinct ways. Each failure mode requires a different control. Knowing these categories turns vague scepticism into actionable verification.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="elevated" icon="⚠" title="Hallucination">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Fabricates facts, references, data points, or citations that do not exist. The AI invents plausible-sounding details with complete confidence. This is the most dangerous failure mode because it creates false evidence.</p>
            <Alert variant="danger" icon="⚠" title="Audit example">
              <p>An AI summarising a going-concern disclosure invents a reference to a board risk committee meeting that never occurred. The summary reads as authoritative. The meeting does not exist.</p>
            </Alert>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>Your control:</strong> Verify every specific claim — dates, document names, section references — against source material. If you cannot trace it, do not trust it.</p>
          </Card>
          <Card variant="elevated" icon="🚫" title="Omission">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Misses critical information or gives incomplete summaries. Silently drops important details without flagging what is missing. You do not know what you do not know.</p>
            <Alert variant="warning" icon="⚠" title="Audit example">
              <p>An AI summarising a 200-page policy document omits the section on IT access controls because it was not “central” to the narrative it generated. The summary looks complete. It is not.</p>
            </Alert>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>Your control:</strong> Compare AI output against a structural overview of the source. Check for completeness, not just accuracy.</p>
          </Card>
          <Card variant="elevated" icon="🔄" title="Drift">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Gives different answers to the same question on different days or runs. The output varies even when the input has not changed. This undermines reperformability.</p>
            <Alert variant="info" icon="💡" title="Audit example">
              <p>An AI classifying journal entries as high/medium/low risk produces different classifications when you re-run it a week later with the same data. Your sampling strategy is now based on results that cannot be reproduced.</p>
            </Alert>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>Your control:</strong> Run the same task twice. Compare results. If they differ materially, the output cannot be relied upon as evidence.</p>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Professional Scepticism Isn’t Enough</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">You cannot just “be sceptical” of AI output the way you are sceptical of a client representation. Client representations are usually directionally correct but may have bias. AI outputs can be completely fabricated while sounding perfectly reasonable. You need <strong>specific verification protocols</strong> because the failure modes are different from human failures.</p>

        <Comparison
          doTitle="✅ Specific AI Verification"
          dontTitle="❌ Generic Scepticism (Not Enough)"
          doContent={
            <ul className="list-disc pl-5 space-y-1">
              <li>Check every cited source actually exists</li>
              <li>Compare AI summary against source document structure</li>
              <li>Run the same input twice and compare outputs</li>
              <li>Ask: what would I need to see to know this is wrong?</li>
            </ul>
          }
          dontContent={
            <ul className="list-disc pl-5 space-y-1">
              <li>“I’ll review it carefully” (but what are you looking for?)</li>
              <li>“It looks about right” (how would you know if it wasn’t?)</li>
              <li>“I trust this tool” (based on what evidence?)</li>
              <li>“The output is well-written” (so are the best fabrications)</li>
            </ul>
          }
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Three Uncomfortable Examples</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">These are not hypothetical. Expand each to see how fluent AI output masked serious problems.</p>

        <Accordion
          allowMultiple
          items={[
            {
              id: 'ch7-uncomfortable-1',
              title: 'When AI Omitted the Most Material Risk',
              content: (
                <div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">An audit team used AI to summarise a client’s annual report disclosures. The AI produced a well-structured overview covering revenue recognition, lease accounting, and goodwill impairment.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>What it omitted: the going-concern paragraph.</strong></p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The most material disclosure in the document was simply absent from the summary. The team initially used the AI summary as their orientation to the disclosures and only discovered the omission when a senior reviewer asked about going concern specifically.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The AI did not flag the omission. It did not say “I’ve skipped something.” It produced a complete-looking document that was not complete.</p>
                  <Alert variant="danger" icon="⚠" title="The lesson">
                    <p>A summary that looks comprehensive is not the same as a summary that is comprehensive. Always compare AI output against the structure of the source document — not just its content.</p>
                  </Alert>
                </div>
              ),
            },
            {
              id: 'ch7-uncomfortable-2',
              title: 'When AI Referenced a Standard That Doesn’t Exist',
              content: (
                <div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">A team member asked GenAI to draft test procedures for revenue recognition under IFRS 15. The AI produced detailed, professional-sounding test steps — and referenced “IFRS 15.B72(c)” as the basis for one procedure.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>The problem: IFRS 15 Appendix B does not have a paragraph B72(c).</strong></p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The AI generated a plausible-sounding paragraph reference that does not exist in the actual standard. It looked right. It sounded right. A junior team member might never have checked.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">This is hallucination at its most dangerous: specific, authoritative, and wrong.</p>
                  <Alert variant="danger" icon="⚠" title="The lesson">
                    <p>Every citation, every paragraph reference, every standard number in AI-generated output must be verified against the actual source. Specificity is not the same as accuracy. The more precise a fabricated reference sounds, the more dangerous it becomes.</p>
                  </Alert>
                </div>
              ),
            },
            {
              id: 'ch7-uncomfortable-3',
              title: 'When AI Changed Its Mind Between Monday and Thursday',
              content: (
                <div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">An engagement team used an AI tool to classify 15,000 journal entries by risk level on Monday. They designed their sampling approach based on the results.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">On Thursday, a team member re-ran the same classification as a consistency check.</p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>340 entries had changed categories — including 12 that moved from “low risk” to “high risk.”</strong></p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The sampling approach designed on Monday no longer covered the Thursday risk profile. The tool had not been updated. The data had not changed. The AI simply produced different probability-weighted results on the second run.</p>
                  <Alert variant="warning" icon="⚠" title="The lesson">
                    <p>If the output changes when nothing else has changed, the output cannot serve as audit evidence. Reperformability is not optional — it is a fundamental requirement. Always run the same task at least twice before relying on the results.</p>
                  </Alert>
                </div>
              ),
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Name That Failure Mode</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">For each scenario, identify whether the AI failure is hallucination, omission, or drift.</p>

        <div className="space-y-6">
          <Quiz
            id="ch7-failure-1"
            question="AI summarises a 30-page lease agreement for your review. The summary covers payment terms, escalation clauses, and renewal options — but doesn’t mention the early termination penalty clause on page 22. Which failure mode is this?"
            options={[
              { text: 'Hallucination', correct: false },
              { text: 'Omission', correct: true },
              { text: 'Drift', correct: false },
            ]}
            correctFeedback="Correct. This is omission — the AI silently dropped critical information without flagging that something was missing. The danger: the summary reads as complete. You would never know the penalty clause existed unless you read the original. This is why AI summaries require verification against source documents, not just a review of the summary itself."
            incorrectFeedback="This is omission. The AI didn’t fabricate anything (not hallucination) and it produced a consistent output (not drift). It simply failed to include material information. The summary looks complete — that’s what makes omission the most insidious failure mode."
          />

          <Quiz
            id="ch7-failure-2"
            question="AI generates a technical memo on lease classification and cites “IFRS 16.B42(d)” as authority for a specific treatment. You check: paragraph B42 of IFRS 16 only goes up to subparagraph (c). Which failure mode is this?"
            options={[
              { text: 'Hallucination', correct: true },
              { text: 'Omission', correct: false },
              { text: 'Drift', correct: false },
            ]}
            correctFeedback="Correct. This is hallucination — the AI fabricated a reference that does not exist. The citation looks specific, authoritative, and perfectly formatted. That’s precisely what makes it dangerous. The AI generated the most statistically likely next sequence of words, and “IFRS 16.B42(d)” fit the pattern. There is no internal fact-checking."
            incorrectFeedback="This is hallucination. The AI invented a reference that doesn’t exist. It didn’t omit something real or produce inconsistent results — it fabricated content with false specificity. This is the failure mode that can put fabricated “evidence” into your working papers."
          />

          <Quiz
            id="ch7-failure-3"
            question="You run the same 50 invoices through an AI classification tool on Monday. You run the identical 50 invoices through the same tool on Thursday. Eight invoices receive different category assignments. Which failure mode is this?"
            options={[
              { text: 'Hallucination', correct: false },
              { text: 'Omission', correct: false },
              { text: 'Drift', correct: true },
            ]}
            correctFeedback="Correct. This is drift — the same input producing different outputs across runs. This undermines reproducibility, which is a foundational requirement for audit evidence. If you cannot reperform the procedure and get the same result, you cannot rely on the output. Your control: run the same input twice and compare before trusting the results."
            incorrectFeedback="This is drift. The AI didn’t fabricate anything (not hallucination) and didn’t miss information (not omission). It produced inconsistent results from identical inputs. This breaks reperformability — a core audit evidence requirement."
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Can AI Reliably Do This?</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Flip each card to see whether AI can reliably handle this audit task — and what controls you need if it can. Tap or click to flip.</p>

        <FlipCards
          cards={[
            {
              front: <span>Summarise a 40-page policy document</span>,
              back: <span>Yes, but verify for omissions. AI may produce a fluent, convincing summary that silently drops the most important clause. Always verify against the source — never review only the summary.</span>,
            },
            {
              front: <span>Calculate depreciation on 500 assets</span>,
              back: <span>No. Use a deterministic tool (spreadsheet, ERP module). AI may approximate instead of calculating, introduce rounding variations, or apply the wrong method to specific assets. Calculations need rules, not predictions.</span>,
            },
            {
              front: <span>Draft initial audit procedures from a risk assessment</span>,
              back: <span>Yes, as a starting point only. Every procedure must be reviewed for completeness, relevance, and appropriateness. The AI may omit procedures for risks it doesn’t ‘recognise’ or generate generic procedures that don’t fit your engagement.</span>,
            },
            {
              front: <span>Determine whether a transaction is a related-party transaction</span>,
              back: <span>No. This requires professional judgment, legal interpretation, knowledge of beneficial ownership, and context that AI cannot reliably provide. AI might flag candidates, but the determination is yours.</span>,
            },
            {
              front: <span>Reformat data from PDF tables into Excel</span>,
              back: <span>Yes, with verification. Check for OCR errors, merged cells, missing rows, and misaligned columns. PDF table extraction is prone to silent errors that compound downstream. Verify a sample before trusting the full output.</span>,
            },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="info" icon="💡" title="The Bottom Line">
          <p>GenAI works best when used for language tasks with human verification against every failure mode: hallucination, omission, and drift. It fails when used for precision tasks or when verification is skipped because the output “looks right.” Your role is to be the quality control that AI cannot provide for itself.</p>
        </Alert>
      </ScrollReveal>
    </div>
  )
}
