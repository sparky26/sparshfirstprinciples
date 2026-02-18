import ScrollReveal from '../components/ui/ScrollReveal'
import ChapterHeader from '../components/content/ChapterHeader'
import Alert from '../components/content/Alert'
import Card from '../components/content/Card'
import Callout from '../components/content/Callout'
import Matrix from '../components/content/Matrix'
import Checklist from '../components/content/Checklist'
import Quiz from '../components/widgets/Quiz'
import FormBuilder from '../components/widgets/FormBuilder'
import DragSort from '../components/widgets/DragSort'

export default function Chapter03() {
  return (
    <div className="space-y-8">
      <ChapterHeader
        pageNumber={4}
        title="Data: The Foundation Beneath Every AI Claim"
        subtitle="The single question that predicts AI success: what does your data actually look like?"
      />

      <ScrollReveal>
        <Callout label="Core Principle">
          <p>The single biggest predictor of whether an AI tool will work for your engagement is not the tool itself — it’s the nature and quality of the data you feed it. Get this wrong and everything that follows is unreliable.</p>
        </Callout>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Structured vs. Unstructured</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          All information in an audit engagement falls somewhere on a spectrum from highly structured to highly unstructured. Understanding where your data sits determines what tools can reliably work with it — and where you need to tighten controls before you even open an AI application.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="bordered" icon="📊" title="Structured Data">
            <p className="text-sm text-gray-500 dark:text-gray-400">Organised in rows and columns with consistent fields. Each piece of data has a defined type, format, and location. Examples: trial balances, general ledgers, bank statements in standard formats, fixed-asset registers.</p>
          </Card>
          <Card variant="bordered" icon="📄" title="Unstructured Data">
            <p className="text-sm text-gray-500 dark:text-gray-400">Free-form content without a fixed schema. Information is embedded in natural language, images, or mixed formats. Examples: board minutes, legal opinions, policy documents, client emails, scanned contracts.</p>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Versioned vs. Unversioned</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          In audit, “which version?” is not a convenience question — it’s a <strong>defensibility</strong> question. If you cannot confirm you tested the same document that existed at the reporting date, your evidence may be challenged.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="purple" icon="🔒" title="Versioned">
            <p className="text-sm text-gray-500 dark:text-gray-400">A fixed snapshot at a point in time. You can return to the same version later and confirm what you tested. Examples: signed financial statements, extracted trial balance at period end, archived board minutes.</p>
          </Card>
          <Card variant="purple" icon="🔄" title="Unversioned">
            <p className="text-sm text-gray-500 dark:text-gray-400">Data that changes over time without preserving its prior state. If you query it today and again tomorrow, results may differ. Examples: live ERP databases, cloud-based policy documents, shared spreadsheets without version history.</p>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Data Classification Matrix</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Combining these two dimensions creates four categories. Each has different implications for AI suitability, reliability, and the controls you need.
        </p>

        <Matrix
          headers={['', 'Versioned (Fixed Snapshot)', 'Unversioned (Changing)']}
          rows={[
            [
              <strong>Structured</strong>,
              <><strong>Highest AI suitability.</strong> Trial balance extract, fixed-asset register at period end. Clean rows and columns with a locked-in version — ideal for rule-based processing and pattern analysis.</>,
              <><strong>Suitable with controls.</strong> Live ERP transaction feeds, real-time dashboards. Structured format helps, but you must snapshot and timestamp before processing.</>,
            ],
            [
              <strong>Unstructured</strong>,
              <><strong>Possible with validation.</strong> Signed contracts, archived board minutes. Version is fixed, but extracting information requires interpretation — verify AI readings against source.</>,
              <><strong>Highest risk.</strong> Live emails, draft documents, web-based policy manuals. Both format and content are moving targets. AI outputs here require the most scrutiny.</>,
            ],
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">What Happens When Your Data Is Hybrid?</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Most real audit data doesn’t fit neatly into one box. A typical engagement might involve:
        </p>
        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 mb-4">
          <li><strong>60% structured data</strong> — general ledger, trial balance, bank feeds</li>
          <li><strong>30% semi-structured data</strong> — SOC reports, standardised templates with narrative sections</li>
          <li><strong>10% unstructured data</strong> — emails, meeting notes, policy narratives</li>
        </ul>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          The question isn’t “which box does my data fit in?” It’s “what controls do I need for <em>each</em> data type I’m feeding to AI?” A single AI task that combines structured transaction data with unstructured policy text inherits the risk profile of the weakest input.
        </p>

        <Alert variant="warning" icon="⚠" title="The chain is only as strong as its weakest data">
          <p>If your AI pipeline combines structured and unstructured sources, your controls must address the highest-risk data type in the mix. One unreliable input contaminates the entire output.</p>
        </Alert>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">The Version Control Problem</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          If you extract data, transform it, and feed it to AI, at what point do you lose auditability? Consider this sequence: you pull a trial balance from the client’s ERP, clean it in Excel, format it for the AI tool, and receive output. If someone challenges your conclusion, can you reproduce every step? If the answer is “probably, if I remember what I did,” your evidence has a version control problem.
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Every transformation is a potential break in your evidence chain. The fix is not to avoid transformation — it’s to document it as you go, not after the fact.
        </p>

        <Checklist
          items={[
            { text: 'Source system and extraction date/time' },
            { text: 'File name, format, and hash (or unique identifier) of the raw extract' },
            { text: 'Every transformation applied — filtering, reformatting, column mapping' },
            { text: 'The exact version of the file fed into the AI tool' },
            { text: 'AI tool name, version, and configuration settings used' },
            { text: 'Raw AI output before any manual edits' },
            { text: 'Final output after review, with reviewer sign-off' },
          ]}
          interactive
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Data Quality: The Four Lenses</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Even within the right category, data quality determines whether AI output is trustworthy. Apply these four lenses before relying on any result.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="elevated" title="Completeness">
            <p className="text-sm text-gray-500 dark:text-gray-400">Does the dataset cover the full population? Are there gaps, missing periods, or excluded accounts? An AI tool processing 80% of transactions gives conclusions about 80% of the picture.</p>
          </Card>
          <Card variant="elevated" title="Accuracy">
            <p className="text-sm text-gray-500 dark:text-gray-400">Does the data correctly reflect reality? Garbage in, garbage out applies doubly to AI — models amplify errors in source data rather than correcting them.</p>
          </Card>
          <Card variant="elevated" title="Timeliness">
            <p className="text-sm text-gray-500 dark:text-gray-400">Is the data current enough for the decision at hand? A trial balance from three months ago may lead to stale conclusions.</p>
          </Card>
          <Card variant="elevated" title="Lineage">
            <p className="text-sm text-gray-500 dark:text-gray-400">Where did this data come from, and how was it transformed? Can you trace the path from the client’s system to the file the AI processed? Breaks in lineage mean breaks in reliability.</p>
          </Card>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Rank by AI Suitability</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Drag these common audit data sources into order from most suitable for AI processing (top) to least suitable (bottom). Consider data structure, versioning, and quality.</p>

        <DragSort
          id="data-classify"
          items={[
            { id: 'ds-1', text: 'Trial balance export (structured, versioned, complete)', correctPosition: 1 },
            { id: 'ds-2', text: 'Bank confirmations (structured, versioned, external)', correctPosition: 3 },
            { id: 'ds-3', text: 'Excel financial models (structured, versioned, formulaic)', correctPosition: 2 },
            { id: 'ds-4', text: 'SOC reports (unstructured, versioned, standardised format)', correctPosition: 5 },
            { id: 'ds-5', text: 'Board minutes (unstructured, versioned, formal language)', correctPosition: 4 },
            { id: 'ds-6', text: 'Policy PDFs (unstructured, may be unversioned, variable format)', correctPosition: 6 },
            { id: 'ds-7', text: 'Client emails (unstructured, unversioned, informal language)', correctPosition: 7 },
            { id: 'ds-8', text: 'Screenshots of system screens (unstructured, unversioned, no metadata)', correctPosition: 8 },
          ]}
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Data Quality Traps</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Test your ability to identify the real data quality risk in each scenario.</p>

        <Quiz
          id="ch3-quality-1"
          question="Your client provides a PDF scan of handwritten inventory counts from three warehouses. You plan to use AI to extract and tabulate the data. What is your primary data quality concern?"
          options={[
            { text: 'Timeliness — the counts may be outdated', correct: false },
            { text: 'Accuracy — OCR errors on handwritten text are common and hard to detect', correct: true },
            { text: 'Completeness — some warehouses may be missing', correct: false },
          ]}
          correctFeedback="Correct. Handwritten text is notoriously difficult for OCR and AI extraction tools. Misread digits (6 vs 0, 1 vs 7) can silently corrupt your data. This is an accuracy problem that requires manual verification of a sample before trusting any AI-extracted totals."
          incorrectFeedback="The primary concern here is accuracy. Handwritten text creates significant OCR error risk — misread digits can silently corrupt data. While timeliness and completeness matter, the fundamental risk of AI misreading handwriting is the first problem to solve."
        />

        <Quiz
          id="ch3-quality-2"
          question="The client’s ERP export shows 50,000 transactions, but you discover the date range filter was set incorrectly and includes prior-year data. You plan to use AI for anomaly detection. What data quality dimension failed?"
          options={[
            { text: 'Accuracy — the data contains errors', correct: false },
            { text: 'Lineage — you can’t trace the data source', correct: false },
            { text: 'Completeness — wrong scope means the dataset is not what you think it is', correct: true },
          ]}
          correctFeedback="Correct. Completeness isn’t just about missing data — it’s about having the RIGHT data. A dataset with wrong-scope data is incomplete for your purpose, even if it contains more records than expected. If you feed this to an anomaly detection tool, prior-year patterns will contaminate your results."
          incorrectFeedback="This is a completeness problem. The data isn’t inaccurate (each record is real) and lineage is traceable (it came from the ERP). But the dataset doesn’t represent what you need — it includes out-of-scope records. Completeness means having the RIGHT data, not just having data."
        />
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Assess Your Engagement Data</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Before using any AI tool, evaluate the data you plan to feed it. Complete this assessment for your current engagement.</p>

        <FormBuilder
          id="data-assessment"
          title="Data Readiness Assessment"
          fields={[
            {
              type: 'textarea',
              label: 'What is the primary data source you plan to use with AI?',
              variable: 'dataSource',
              placeholder: 'e.g., Client-provided Excel export of the general ledger for FY2024.',
              rows: 2,
            },
            {
              type: 'select',
              label: 'Data Type',
              variable: 'dataType',
              options: [
                { value: '', label: 'Select…' },
                { value: 'Structured & Versioned (highest AI suitability)', label: 'Structured & Versioned' },
                { value: 'Structured & Unversioned (suitable with controls)', label: 'Structured & Unversioned' },
                { value: 'Unstructured & Versioned (possible with validation)', label: 'Unstructured & Versioned' },
                { value: 'Unstructured & Unversioned (highest risk)', label: 'Unstructured & Unversioned' },
                { value: 'Mixed (assess the weakest component)', label: 'Mixed' },
              ],
            },
            {
              type: 'select',
              label: 'Version Control Status',
              variable: 'versionStatus',
              options: [
                { value: '', label: 'Select…' },
                { value: 'Fully versioned — I can trace every transformation', label: 'Fully versioned' },
                { value: 'Partially versioned — some steps are undocumented', label: 'Partially versioned' },
                { value: 'Unversioned — no transformation history available', label: 'Unversioned' },
              ],
            },
            {
              type: 'textarea',
              label: 'What is the biggest data quality risk for this source?',
              variable: 'qualityRisk',
              placeholder: 'e.g., The export may include test transactions that weren’t filtered out.',
              rows: 2,
            },
          ]}
          template="**Data Source:** {{dataSource}}\n\n**Data Type:** {{dataType}}\n\n**Version Control:** {{versionStatus}}\n\n**Primary Quality Risk:** {{qualityRisk}}\n\n**Recommendation:** Address the identified quality risk before feeding this data to any AI tool. Remember: AI inherits every flaw in your data and may amplify it."
        />
      </ScrollReveal>

      <ScrollReveal>
        <Alert variant="success" icon="✅" title="The Takeaway">
          <p>Before asking “which AI tool should we use?”, ask “what kind of data are we working with?” The answer determines whether AI can help reliably — or whether it will create more risk than it resolves.</p>
        </Alert>
      </ScrollReveal>
    </div>
  )
}
