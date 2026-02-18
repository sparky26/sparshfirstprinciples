import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Callout from '../components/content/Callout'
import Card from '../components/content/Card'
import Badge from '../components/content/Badge'
import Comparison from '../components/content/Comparison'
import Alert from '../components/content/Alert'
import Accordion from '../components/widgets/Accordion'
import Quiz from '../components/widgets/Quiz'
import FormBuilder from '../components/widgets/FormBuilder'

export default function Chapter11() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={12}
        title="The CLEAR Request + Vendor Accountability"
        subtitle="Better questions create better answers — whether you’re asking AI or asking the vendor who sold it to you."
      />

      <ScrollReveal>
        <Callout label="Core Principle">
          <p>The quality of any AI output is directly determined by the quality of your request. And the quality of any AI tool is directly determined by the quality of the questions you asked before buying it. This chapter covers both.</p>
        </Callout>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The CLEAR Framework</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">CLEAR is a five-part structure for making requests to AI tools. It mirrors how experienced auditors write information requests to clients — with precision, boundaries, and acceptance criteria built in.</p>

        <Card variant="bordered">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">The CLEAR Request Format</h3>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">C</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">Context</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">What is this about? Engagement type, industry, audit area, applicable standards.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">L</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">Limitations</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">What should the AI NOT do? Do not speculate, do not fabricate references, do not include client names.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">E</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">Expected Output</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">What format, depth, structure? Numbered list, table, narrative. State length and detail level.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">A</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">Acceptance Checks</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">How will you verify? Every claim must cite a source, output must cover all control areas.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">R</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">Risks</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">What data sensitivity or compliance constraints? No PII, output subject to regulatory review.</p>
              </div>
            </div>
          </div>
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Bad Request vs. Good Request</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">The difference between a useful AI output and a waste of time almost always traces back to the request itself. Compare these two approaches:</p>

        <Comparison
          dontTitle="❌ Vague Request"
          doTitle="✅ CLEAR Request"
          dontContent={
            <div>
              <p><em>“Summarise these policies for me.”</em></p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>No context about the engagement or audit area</li>
                <li>No boundaries on what to include or exclude</li>
                <li>No format or structure specified</li>
                <li>No verification criteria defined</li>
                <li>No consideration of data sensitivity</li>
              </ul>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Result: A generic summary that may miss critical controls, include irrelevant detail, and require complete rework.</p>
            </div>
          }
          doContent={
            <div>
              <p><em>“I am documenting the control environment for a manufacturing client’s financial statement audit (<strong>Context</strong>). Do not include any client names, figures, or speculative commentary (<strong>Limitations</strong>). Produce a structured control narrative organised by COSO component, with each control described in two to three sentences and a page reference to the source document (<strong>Expected Output</strong>). Every control statement must trace to a specific section in the source; flag any areas where the policy is ambiguous (<strong>Acceptance Checks</strong>). This output will be included in audit workpapers subject to PCAOB review; do not include any confidential client data in the request or response (<strong>Risks</strong>).”</em></p>
            </div>
          }
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="warning" icon="⚠" title="Why This Matters">
          <p>A vague request shifts the burden of quality to the review stage. A CLEAR request builds quality into the process from the start — exactly the same principle behind well-designed internal controls.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">CLEAR in Practice: Three Quick Examples</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="bordered" icon="📋" title="Policy Summarisation">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <strong>C:</strong> IT general controls review<br />
              <strong>L:</strong> No client data; no opinion on effectiveness<br />
              <strong>E:</strong> Table: Control, Description, Source Page<br />
              <strong>A:</strong> Every row cites a page number<br />
              <strong>R:</strong> Output goes into PCAOB workpapers
            </p>
          </Card>
          <Card variant="bordered" icon="📝" title="Meeting Notes to Test Steps">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <strong>C:</strong> Revenue cycle walkthrough notes<br />
              <strong>L:</strong> Do not add steps not discussed in the meeting<br />
              <strong>E:</strong> Numbered test procedures, grouped by assertion<br />
              <strong>A:</strong> Each step links to a specific meeting note<br />
              <strong>R:</strong> Notes contain client process details; anonymise
            </p>
          </Card>
          <Card variant="bordered" icon="🔬" title="Anomaly Hypothesis Generation">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <strong>C:</strong> 47 unusual journal entries in Q4<br />
              <strong>L:</strong> Do not conclude; only suggest hypotheses<br />
              <strong>E:</strong> Bulleted list of 5–8 plausible explanations<br />
              <strong>A:</strong> Each hypothesis must be testable<br />
              <strong>R:</strong> Do not include actual entry amounts or accounts
            </p>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Build Your Own CLEAR Request</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Use the form below to construct a CLEAR request for your own use case. Fill in each field, then generate a formatted request you can copy and use immediately.</p>

        <FormBuilder
          id="clear-request"
          title="CLEAR Request Builder"
          fields={[
            {
              type: 'textarea',
              label: 'Context — What is this about? What engagement, industry, or audit area?',
              variable: 'context',
              placeholder: 'e.g., I am performing a controls review for a retail client’s inventory management process as part of the annual financial statement audit.',
              rows: 3
            },
            {
              type: 'textarea',
              label: 'Limitations — What should the AI NOT do or include?',
              variable: 'limitations',
              placeholder: 'e.g., Do not include client names, specific financial figures, or speculative conclusions. Do not fabricate references.',
              rows: 3
            },
            {
              type: 'textarea',
              label: 'Expected Output — What format, structure, and level of detail?',
              variable: 'expected',
              placeholder: 'e.g., A numbered list of control activities, each described in 2-3 sentences, organised by process area, with source document references.',
              rows: 3
            },
            {
              type: 'textarea',
              label: 'Acceptance Checks — How will you verify the output?',
              variable: 'checks',
              placeholder: 'e.g., Every control must cite a specific source. No unsupported claims. Coverage of all five identified process areas.',
              rows: 3
            },
            {
              type: 'textarea',
              label: 'Risks — What data sensitivity or compliance constraints apply?',
              variable: 'risks',
              placeholder: 'e.g., Output will be included in workpapers subject to regulatory review. No PII or confidential client data in the request.',
              rows: 3
            }
          ]}
          template="Context: {{context}}\n\nLimitations: {{limitations}}\n\nExpected Output: {{expected}}\n\nAcceptance Checks: {{checks}}\n\nRisks & Constraints: {{risks}}"
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The 10 Questions to Ask Any AI Vendor</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Before your firm adopts any AI tool, someone needs to ask these questions. If the answers are vague, evasive, or unavailable, that tells you more about the tool than any demo ever will.</p>

        <Card variant="bordered">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Vendor Accountability Checklist</h3>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">1</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“What data was this model trained on?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">You need to know whether the training data is relevant to your industry, jurisdiction, and use case. A model trained on general web content will behave very differently from one trained on financial reporting standards.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">2</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“Was any client or engagement data used in training?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">If yes, this may create confidentiality and independence concerns. If they can’t answer definitively, treat the answer as “possibly yes.”</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">3</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“How do you measure accuracy, and against what benchmark?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">“High accuracy” is meaningless without knowing: accuracy at what task, measured on what data, compared to what baseline?</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">4</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“What is the hallucination rate?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">If the vendor doesn’t know this number or claims it’s zero, they either haven’t tested rigorously or aren’t being transparent. Neither is acceptable.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">5</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“Will the same input produce the same output tomorrow?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">If not, understand why. Non-deterministic outputs may be acceptable for brainstorming but not for evidence generation.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">6</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“Can you provide an audit trail of how outputs are generated?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">Explainability matters. If the tool is a black box, your ability to defend your reliance on it is limited.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">7</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“What happens to our data after we submit it?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">Is it stored? Used for further training? Shared? Deleted? This has direct implications for client confidentiality.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">8</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“How often is the model retrained, and how will we know?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">A model that changes underneath you can produce different results over time. You need to know when this happens.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">9</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“What is your liability if the output causes professional harm?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">Most vendor agreements explicitly exclude liability for output accuracy. Know this before you rely on the tool.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <Badge variant="purple">10</Badge>
              <div>
                <strong className="text-gray-900 dark:text-gray-100">“Can we test this on our own data before committing?”</strong>
                <p className="text-sm text-gray-500 dark:text-gray-400">A vendor that won’t let you test on your own data is asking you to buy based on their demo, not your evidence.</p>
              </div>
            </div>
          </div>
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="danger" icon="⚠" title="Vendor Red Flags — Non-Negotiable">
          <p>If a vendor cannot answer questions 1, 4, or 6 clearly and specifically, walk away. This is not negotiable. A tool you cannot evaluate is a tool you cannot trust. And a tool you cannot trust has no place in your audit methodology.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <Accordion
          allowMultiple={true}
          items={[
            {
              id: 'ch11-vendor-answers',
              title: 'What Good Vendor Answers Look Like',
              content: (
                <div className="space-y-6">
                  <div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>Question 1: “What data was this model trained on?”</strong></p>
                    <Comparison
                      doTitle="✅ Good Answer"
                      dontTitle="❌ Red Flag"
                      doContent={
                        <p>“Trained on publicly available financial reporting documents, SEC filings, and IFRS/GAAP guidance published before 2024. No client-specific data was used.”</p>
                      }
                      dontContent={
                        <div>
                          <p>“We use a proprietary training methodology.”</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Translation: we won’t tell you.</p>
                        </div>
                      }
                    />
                  </div>
                  <div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>Question 4: “What is the hallucination rate?”</strong></p>
                    <Comparison
                      doTitle="✅ Good Answer"
                      dontTitle="❌ Red Flag"
                      doContent={
                        <p>“In our testing on financial document summarisation, the hallucination rate is 8–12%, primarily in citation accuracy. We recommend independent verification of all specific references.”</p>
                      }
                      dontContent={
                        <div>
                          <p>“Our accuracy is 95%.”</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">95% of what? Measured how? On whose data?</p>
                        </div>
                      }
                    />
                  </div>
                  <div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4"><strong>Question 6: “Can you provide an audit trail of how outputs are generated?”</strong></p>
                    <Comparison
                      doTitle="✅ Good Answer"
                      dontTitle="❌ Red Flag"
                      doContent={
                        <p>“Every output includes a confidence score and a trace ID that maps to the input processing pipeline. We can provide logs on request.”</p>
                      }
                      dontContent={
                        <div>
                          <p>“The AI just works — you don’t need to understand how.”</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">If you can’t explain it, you can’t defend it.</p>
                        </div>
                      }
                    />
                  </div>
                </div>
              )
            }
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Vendor Red Flag or Acceptable Answer?</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">You’re evaluating an AI vendor for your firm. Assess each response — is it a red flag or an acceptable answer?</p>

        <Quiz
          id="ch11-vendor-1"
          question="You ask: “What data was this model trained on?” The vendor responds: “Our model is trained on proprietary data using our unique methodology. We can’t share specifics due to competitive reasons.”"
          options={[
            { text: 'Red flag — they won’t tell you what data was used', correct: true },
            { text: 'Acceptable — proprietary methods are normal in tech', correct: false }
          ]}
          correctFeedback="Correct. This is a red flag. “Proprietary methodology” is vendor-speak for “we won’t tell you.” You need to know whether the training data is relevant to your industry, jurisdiction, and use case. A model trained on general web content will behave very differently from one trained on financial reporting standards. If they can’t tell you what it was trained on, you can’t evaluate whether it’s fit for purpose."
          incorrectFeedback="This is a red flag. While proprietary methods are common in tech, audit firms need to evaluate whether the training data is relevant to their use case. “We can’t share specifics” means you can’t assess fitness for purpose. Question 1 is non-negotiable — if they won’t answer it, walk away."
        />
      </ScrollReveal>

      <ScrollReveal>
        <Quiz
          id="ch11-vendor-2"
          question="You ask: “What is the hallucination rate?” The vendor responds: “In our testing on financial document summarisation, the hallucination rate is 8–12%, primarily in citation accuracy. We recommend independent verification of all specific references.”"
          options={[
            { text: 'Red flag — 8–12% is too high', correct: false },
            { text: 'Acceptable — specific, honest, and includes a recommendation', correct: true }
          ]}
          correctFeedback="Correct. This is an acceptable answer — not because 8–12% is a low number, but because the vendor is being specific (financial document summarisation), honest (acknowledging the rate), transparent about where errors occur (citations), and responsible (recommending verification). This is a vendor you can work with, because they’re telling you exactly what controls you need to implement."
          incorrectFeedback="This is actually an acceptable answer. The hallucination rate itself (8–12%) matters less than the vendor’s transparency. They specified the task, acknowledged the limitation, identified where errors occur, and recommended a control. A vendor who tells you where their tool fails is more trustworthy than one who claims perfection."
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="success" icon="✅" title="The Takeaway">
          <p>CLEAR is not just for AI. It’s the same discipline you apply when writing an information request to a client: be specific, set boundaries, define what good looks like, and manage risk. And vendor accountability isn’t adversarial — it’s professional skepticism applied to your own supply chain. The better your questions, the more defensible your choices.</p>
        </Alert>
      </ScrollReveal>
    </div>
  )
}
