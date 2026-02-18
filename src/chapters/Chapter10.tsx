import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Callout from '../components/content/Callout'
import Terminal from '../components/content/Terminal'
import Card from '../components/content/Card'
import Alert from '../components/content/Alert'
import Scenario from '../components/widgets/Scenario'
import Quiz from '../components/widgets/Quiz'

export default function Chapter10() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={11}
        title="When It Goes Wrong: Failure Anatomy"
        subtitle="A detailed walkthrough of how an AI-assisted engagement unravelled — decision by decision."
      />

      <ScrollReveal>
        <Callout label="This Chapter Is Different">
          <p>Instead of frameworks and checklists, you are going to walk through a detailed scenario — decision by decision — and see how choices compound. Some paths lead to a defensible outcome. Others lead to a finding that reaches the client. The question at the end: at which step could you have caught this?</p>
        </Callout>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Engagement</h2>
        <Terminal title="engagement-briefing.txt">
{`Client:         Mid-market manufacturing company
Engagement:     Annual financial statement audit
Task:           Control narrative draft — five control areas
Source:         200 pages of client internal policy documents
                — IT general controls
                — Financial reporting procedures
                — Access management
                — Segregation of duties
                — Incident response
Tool:           AI summarisation tool (firm-approved)
Deadline:       Friday. It is currently Tuesday.
Estimate:       3 full days manual reading and drafting
AI estimate:    First draft in under 1 hour`}
        </Terminal>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Walk Through It</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Navigate the decision points below. Every choice has consequences. Some compound. Try to find the path that catches everything.</p>

        <Scenario
          id="failure-anatomy"
          scenes={[
            {
              id: 'start',
              narrative: 'You have received the 200 pages. Your manager wants a control narrative covering all five control areas by Friday. You estimate this would take three full days of manual reading and drafting. The AI tool could produce a first draft in under an hour.\n\nHow do you begin?',
              choices: [
                { label: 'Upload all 200 pages to the approved AI tool and request a structured control narrative with section references', next: 'ai-full' },
                { label: 'Read the executive summary and table of contents manually first, then use AI for the dense technical sections', next: 'hybrid-start' },
                { label: 'Read all 200 pages manually — you don’t fully trust AI for this', next: 'manual-all' }
              ]
            },
            {
              id: 'ai-full',
              consequence: { type: 'neutral', text: 'Practical approach. The AI tool processes all 200 pages and produces a 15-page control narrative in 40 minutes. It is well-structured, organised by control area, and includes section references. It looks impressive.' },
              narrative: 'You now have a 15-page draft. It covers IT access controls, change management, financial reporting procedures, segregation of duties, and incident response. The section references look specific — page numbers, policy names, even dates.\n\nWhat do you do next?',
              choices: [
                { label: 'Read the full AI draft alongside the original 200 pages, verifying every material claim', next: 'verify-full' },
                { label: 'Spot-check 5 of the 15 pages against the source, focusing on the highest-risk areas', next: 'spot-check' },
                { label: 'The draft looks comprehensive and the references are specific — send it to your manager for review', next: 'send-unreviewed' }
              ]
            },
            {
              id: 'hybrid-start',
              consequence: { type: 'positive', text: 'Smart start. By reading the executive summary and table of contents first, you have a structural understanding of what the documents contain. You know the five control areas and roughly where each is discussed. This gives you a baseline to evaluate the AI output against.' },
              narrative: 'You have spent 90 minutes reading the overview sections. You now know the document structure. You upload the full 200 pages to the AI tool and request a control narrative organised by the five areas you have identified. The AI produces a 15-page draft in 40 minutes.\n\nHow do you review it?',
              choices: [
                { label: 'Compare the AI draft section-by-section against the source documents, using your structural overview as a guide', next: 'verify-structured' },
                { label: 'Scan the AI draft for anything that doesn’t match your overview understanding', next: 'scan-quick' }
              ]
            },
            {
              id: 'manual-all',
              consequence: { type: 'neutral', text: 'Thorough but time-intensive. You spend Tuesday and Wednesday reading all 200 pages and taking detailed notes. Your understanding is deep, but the clock is running.' },
              narrative: 'By Wednesday evening, you have read 180 pages. You have 20 pages of dense IT general controls left, and you need to produce the narrative draft by Friday. You are running short on time.\n\nWhat do you do?',
              choices: [
                { label: 'Use the AI tool for the remaining 20 pages of IT controls, then verify its output against the source', next: 'hybrid-late' },
                { label: 'Push through manually — submit what you have and note the IT controls section as incomplete', next: 'manual-incomplete' }
              ]
            },
            {
              id: 'verify-full',
              consequence: { type: 'positive', text: 'Excellent practice. Full verification is time-intensive but thorough. You settle in with the 15-page draft on one screen and the 200-page source on the other.' },
              narrative: 'During your line-by-line review, you find two issues.\n\nFirst: the AI combined two separate access control procedures into one, making it sound like a single comprehensive process when the client actually has a gap between them. The AI smoothed over a real control deficiency and made it disappear.\n\nSecond: on page 11 of the draft, the AI states: “The Risk Governance Committee reviews all control exceptions quarterly, as established under the governance framework adopted in 2019.”\n\nYou search the source documents. All 200 pages. There is no Risk Governance Committee mentioned anywhere. There is no governance framework from 2019. There is no quarterly exception review process. The AI fabricated this entirely — a plausible-sounding committee, a specific year, a review frequency. It reads perfectly. It is completely invented.',
              choices: [
                { label: 'Remove the fabricated reference, flag both issues, document what you found, and submit the corrected draft', next: 'end-best' },
                { label: 'Remove the fabricated reference but don’t document the hallucination — just fix it and move on', next: 'end-good-undocumented' }
              ]
            },
            {
              id: 'spot-check',
              consequence: { type: 'neutral', text: 'Reasonable but incomplete. Your five-page sample covers the highest-risk areas: financial reporting procedures and segregation of duties. The pages you did not check include the incident response section and part of the access management narrative.' },
              narrative: 'Your spot-check finds one minor formatting issue but no factual errors in the five pages you reviewed. The remaining ten pages look consistent in style and structure. They read with the same confidence and specificity as the verified pages.\n\nDo you proceed?',
              choices: [
                { label: 'Submit the draft, noting that you verified 5 of 15 pages in detail', next: 'submit-partial' },
                { label: 'Extend your review to cover all pages — the spot-check gave you confidence but not certainty', next: 'verify-extend' }
              ]
            },
            {
              id: 'send-unreviewed',
              consequence: { type: 'negative', text: 'Dangerous shortcut. You have sent a 15-page AI-generated control narrative to your manager without verifying a single factual claim against the source documents. Every section reference, every committee name, every date — unverified.' },
              narrative: 'Your manager reads the draft and comments: “This is well-written. Good work.” They pass it to the partner for review.\n\nThe partner reads through methodically. She pauses on page 11 and asks about the Risk Governance Committee reference — she does not recall seeing that in prior-year files. You check the source documents.\n\nThe committee does not exist. The AI fabricated it. A plausible name, a specific year, a quarterly review cadence. None of it is real. Now your manager and partner both know you submitted unverified AI output as your own work product.',
              choices: [
                { label: 'Immediately disclose that you did not verify the AI output, and offer to re-review the entire document', next: 'end-disclose' },
                { label: 'Tell the partner the reference was an error and quietly verify the rest of the document', next: 'end-cover' }
              ]
            },
            {
              id: 'verify-structured',
              consequence: { type: 'positive', text: 'Strong approach. Your structural overview gives you a framework to compare against. You know what should be there — and, critically, you have a baseline for noticing what should not.' },
              narrative: 'You compare each section of the AI draft against your notes and the source documents. Two things stand out.\n\nOn page 11, you find a reference to a “Risk Governance Committee” that supposedly reviews control exceptions quarterly under a governance framework adopted in 2019. None of this appeared in your overview. You search the full source. It does not exist anywhere. The AI fabricated a committee, a year, and a review process — seamlessly woven into otherwise accurate text.\n\nYou also notice the AI omitted an entire section on physical access controls that appeared in the source documents. A real control, invisible in the draft.\n\nYou correct both issues, document the hallucination and the omission, and produce a verified draft.',
              outcome: (
                <Card variant="purple" title="Outcome: Verified and Documented">
                  <p>Your control narrative is submitted on time with a verification trail. You have documented what the AI produced, what you changed, and why. When the partner reviews it, every claim traces to a source. This becomes the team's template for AI-assisted document reviews.</p>
                </Card>
              )
            },
            {
              id: 'scan-quick',
              consequence: { type: 'neutral', text: 'Faster but less thorough than a section-by-section review. You are relying on your overview to flag discrepancies — but your overview was high-level, not line-by-line.' },
              narrative: 'A quick scan against your overview catches one issue — the AI missed the physical access controls section entirely. You add it manually from the source documents. Good catch.\n\nBut you do not catch the fabricated Risk Governance Committee reference on page 11. It is written in the same authoritative style as the verified sections. Your overview was not detailed enough to flag a committee that was never mentioned — because you were scanning for what was missing, not for what was invented.',
              choices: [
                { label: 'Submit the draft with your correction noted', next: 'end-missed-hallucination' }
              ]
            },
            {
              id: 'hybrid-late',
              consequence: { type: 'positive', text: 'Pragmatic adaptation. You are combining the depth of your manual reading with AI efficiency for the final section — and you are verifying the output.' },
              narrative: 'You use the AI tool for the IT controls section and verify its output against the source. You catch one issue: the AI fabricated a reference to a quarterly control exception review process attributed to a committee that does not exist in the source documents. You recognise it immediately because it introduces an entity you never encountered in your 180 pages of manual reading. You correct it and complete your narrative.',
              outcome: (
                <Card variant="purple" title="Outcome: Thorough and On Time">
                  <p>Your combined approach produces a thorough, verified narrative. The manual sections are detailed from your deep reading. The AI-assisted section is verified against source. Submitted on time. Your documentation shows the methodology clearly — which sections were manual, which were AI-assisted, and what corrections were made.</p>
                </Card>
              )
            },
            {
              id: 'manual-incomplete',
              consequence: { type: 'neutral', text: 'Honest but leaves a gap. You chose completeness of what you could verify over coverage of what you could not.' },
              narrative: 'You submit your narrative with a note that the IT general controls section requires further review. Your manager is disappointed in the incomplete coverage but appreciates the transparency. An additional half-day is allocated to complete the section.',
              outcome: (
                <Card variant="bordered" title="Outcome: Incomplete but Honest">
                  <p>The engagement is not harmed. The gap is flagged, addressed, and closed. No unverified content enters the audit file. But the outcome also demonstrates a missed opportunity — the AI tool, used with verification, could have closed the gap within the original deadline. Refusing to use available tools is not the same as rigour.</p>
                </Card>
              )
            },
            {
              id: 'end-best',
              consequence: { type: 'positive', text: 'This is the gold standard.' },
              narrative: 'Your corrected and documented narrative is submitted. The verification trail shows what AI produced, what was fabricated, what was corrected, and what human judgment confirmed. The partner commends the rigour. The hallucination documentation becomes a reference example for the firm’s AI use policy.\n\nYou have demonstrated exactly how to use AI responsibly: as a tool that accelerates work, verified by a professional who takes accountability for every word.',
              outcome: (
                <Card variant="purple" title="The Real Maths">
                  <p>The AI saved you approximately 6 hours of drafting. Your verification took 4 hours. Net time saved: 2 hours. But the real value was not the time — it was catching a fabrication that would have been indistinguishable from real evidence in the audit file. Two hours saved. One fabricated committee caught. One career-defining habit formed.</p>
                </Card>
              )
            },
            {
              id: 'end-good-undocumented',
              consequence: { type: 'neutral', text: 'You caught the hallucination — but by not documenting it, your team loses the learning.' },
              narrative: 'The corrected draft is accurate. Every claim now traces to a source. The partner review passes without issue.\n\nBut six months later, a colleague uses the same AI tool on a similar engagement. They upload a comparable set of policy documents. The AI generates a similar fabrication — a plausible committee, a specific year, a review cadence that sounds authoritative. Your colleague does not catch it. It enters the audit file.\n\nHad you documented the hallucination, it would have been flagged as a known risk in the team’s AI guidance. Your colleague would have known to look for exactly this kind of fabrication.\n\nCatching errors matters. Documenting them matters more.'
            },
            {
              id: 'submit-partial',
              consequence: { type: 'negative', text: 'The unverified pages contained the hallucination.' },
              narrative: 'The partner review catches the fabricated Risk Governance Committee reference on page 11 — one of the ten pages you did not verify. Questions are raised about your review process. If you only checked five pages, what gave you confidence in the other ten?\n\nThe entire narrative requires re-verification, taking more time than a full review would have taken originally. Your manager notes the process gap. The lesson: partial verification creates the illusion of rigour without the substance. A spot-check that misses a fabrication is worse than no check at all — because it gave you false confidence.'
            },
            {
              id: 'verify-extend',
              consequence: { type: 'positive', text: 'Good instinct. Extending your review catches what a spot-check cannot.' },
              narrative: 'On page 11, you find it. “The Risk Governance Committee reviews all control exceptions quarterly, as established under the governance framework adopted in 2019.” You search the source documents. No such committee. No such framework. No such year. The AI invented all of it — and it read with the same quiet authority as everything around it.\n\nYou correct it, document the finding, and submit a fully verified draft. Time well spent.',
              outcome: (
                <Card variant="purple" title="Outcome: Caught at the Last Check">
                  <p>Your initial instinct was to stop at five pages. Something told you that was not enough. That instinct — the professional scepticism that says <em>“consistent style does not mean consistent accuracy”</em> — is what separates a review from a glance.</p>
                </Card>
              )
            },
            {
              id: 'end-disclose',
              consequence: { type: 'positive', text: 'Painful but professional. Disclosure is never comfortable. It is always correct.' },
              narrative: 'Your manager is not pleased, but respects the disclosure. You re-verify the entire document, catching two more inaccuracies beyond the committee reference — a mischaracterised segregation of duties policy and a conflated access control procedure.\n\nThe engagement adds a rule: all AI-generated drafts require documented human verification before they enter the review chain. Your mistake becomes a process improvement. It costs you credibility in the short term but demonstrates integrity.\n\nThe partner tells you later: “I would rather hear about a problem from the person who found it than discover it myself and wonder who knew.”'
            },
            {
              id: 'end-cover',
              consequence: { type: 'negative', text: 'This compounds the original error. You have moved from a process failure to a conduct failure.' },
              narrative: 'You tell the partner it was “a typo” and quietly verify the rest of the document overnight. You find one more fabrication — a misattributed review frequency in the change management section. You correct it silently.\n\nBut you have now misrepresented your work process to the partner. You described a fabricated committee reference — an entity that never existed in any source document — as a typographical error. If either fabrication had made it to the final audit file and been discovered later, the issue would not just be an AI error. It would be a professional conduct concern. The question would shift from “why was this not caught?” to “why was this misrepresented?”\n\nCovering up a process failure is always worse than the original failure.'
            },
            {
              id: 'end-missed-hallucination',
              consequence: { type: 'negative', text: 'The fabricated reference makes it to the audit file.' },
              narrative: 'Your draft goes through manager and partner review. Neither catches the Risk Governance Committee reference because it is written in the same authoritative style as the verified content. It cites a specific year. It describes a specific frequency. It names a specific committee. It sounds like something a real organisation would have.\n\nThe control narrative goes into the final audit file.\n\nThree months later, the client’s internal audit team reviews the control documentation as part of their own assessment. They ask the engagement partner about the Risk Governance Committee. They have never heard of it. It does not exist. It has never existed.\n\nThe correction is minor — a paragraph removed, a section revised. But the credibility damage is not minor. The question the client asks: “What else in here wasn’t verified?”',
              outcome: (
                <Alert variant="danger" icon="⚠" title="This Is How AI-Assisted Failures Reach the Client">
                  <p>Not through obvious errors. Not through garbled text or nonsensical output. Through plausible fabrications that survive every review because they look exactly like real evidence. A committee that sounds real. A year that sounds right. A review frequency that sounds standard. The only reliable defence is systematic verification at the source — every claim, every reference, every entity that the AI names as though it exists.</p>
                </Alert>
              )
            }
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">At Which Step Could You Have Caught This?</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Every path through this scenario that ended badly shares one characteristic: a verification step was skipped, shortened, or assumed unnecessary. The AI did not fail. It did exactly what it does — generate plausible text. It does not know what is true. It knows what sounds true. And in a domain like audit, where authority and specificity are markers of quality, <em>“sounds true”</em> is indistinguishable from <em>“is true”</em> to anyone who does not check the source.
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          The failure was always human: the decision not to verify, or to verify incompletely, or to verify and then not document what was found.
        </p>
        <Card variant="bordered" title="Go Back and Try Again">
          <p>Find the path that catches everything. There are several that lead to a defensible outcome — but only one that is the gold standard. The difference between <em>“good”</em> and <em>“best”</em> is not whether you caught the error. It is whether you documented it so the next person catches it too.</p>
        </Card>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Turning Point</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">Reflect on the failure anatomy scenario. These questions test whether you identified the critical moments.</p>

        <Quiz
          id="ch10-turning-1"
          question="In the failure anatomy scenario, what was the single most critical decision point?"
          options={[
            { text: 'Whether to use AI at all', correct: false },
            { text: 'Whether to verify the full AI output or only spot-check', correct: true },
            { text: 'Whether to disclose the error to the partner', correct: false }
          ]}
          correctFeedback="Correct. The decision to spot-check rather than fully verify is where most failure paths originate. Using AI isn’t inherently risky — incomplete verification is. Every path that included full verification caught the fabrication. Every path that relied on spot-checking missed it. The lesson: the tool isn’t the risk. Your verification process is."
          incorrectFeedback="The most critical decision was whether to verify the full output or only spot-check. Using AI was a reasonable choice. Disclosure decisions came too late — the error was already in the file. The verification decision is where the path splits between catching the fabrication and missing it entirely."
        />
      </ScrollReveal>

      <ScrollReveal>
        <Quiz
          id="ch10-turning-2"
          question="The AI fabricated a reference to a “Risk Governance Committee meeting on 14 March.” Why was this hallucination particularly dangerous?"
          options={[
            { text: 'Because it mentioned a real committee', correct: false },
            { text: 'Because the date was plausible', correct: false },
            { text: 'Because its specificity (committee name + date) made it sound like a real reference the auditor had simply overlooked', correct: true }
          ]}
          correctFeedback="Correct. Specificity creates false credibility. A vague hallucination (“management discussed risks”) might trigger scepticism. But a specific one (“Risk Governance Committee meeting on 14 March”) sounds like something the auditor missed rather than something the AI invented. This is why AI hallucinations are more dangerous than human errors — they come with built-in false authority."
          incorrectFeedback="While the committee name and date were both plausible, the real danger is the combination of specificity. A specific committee name plus a specific date creates the impression of a real reference. An auditor reading this would assume they missed it, not that the AI invented it. Specificity is the hallucination’s camouflage."
        />
      </ScrollReveal>
    </div>
  )
}
