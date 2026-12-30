import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowLeftRight, Check, Copy, ExternalLink, Info, Trash2 } from "lucide-react";
import SEOTools from "../components/SEOTools";
import {
  TOOL_GUIDES,
  analyzeCopy,
  convertUrl,
  detectUrls,
  estimatePixelWidth,
  getLengthStatus,
  getKeywordDensity,
  getTextStats,
  requestOpenUrls,
} from "../utils/seoToolUtils";
import "../tools.css";

const DEFAULT_TITLE = "A clear page title for your website";
const DEFAULT_URL = "https://www.example.com/sample-page";
const DEFAULT_DESCRIPTION = "Write a concise, useful description that explains what visitors can find on this page.";
const routeOrder = ["word-counter", "character-counter", "meta-checker", "title-checker", "url-encoder", "multiple-url-opener"];

function Tools() {
  const { pathname } = useLocation();
  if (pathname === "/tools" || pathname === "/tools/") return <SEOTools isPage />;
  const toolKey = pathname.replace(/^\/tools\/?/u, "").replace(/\/$/u, "");
  const guide = TOOL_GUIDES[toolKey];
  if (!guide) return <ToolsNotFound />;
  return <ToolWorkspace key={toolKey} toolKey={toolKey} guide={guide} />;
}

function ToolsNotFound() {
  return (
    <main className="seo-utility-page">
      <div className="seo-utility-container">
        <Link className="seo-utility-back" to="/tools"><ArrowLeft size={16} /> All SEO tools</Link>
        <section className="seo-utility-card"><h1>Tool not found</h1><p>Choose one of the existing SEO tools.</p><Link to="/tools">Browse SEO tools</Link></section>
      </div>
    </main>
  );
}

function ToolWorkspace({ toolKey, guide }) {
  const [copyMessage, setCopyMessage] = useState("");
  useEffect(() => {
    document.title = `${guide.title} | SEOHub`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = guide.description;
  }, [guide]);

  const copyValue = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyMessage(`${label} copied to clipboard.`);
    } catch {
      setCopyMessage("Clipboard access is unavailable. Select the text and copy it manually.");
    }
  };

  return (
    <main className="seo-utility-page">
      <div className="seo-utility-container">
        <nav className="seo-utility-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/tools">SEO Tools</Link><span aria-hidden="true">/</span><span aria-current="page">{guide.title}</span>
        </nav>
        <header className="seo-utility-heading">
          <span className="seo-utility-eyebrow">SEO TOOLS</span>
          <h1>{guide.title}</h1>
          <p>{guide.description}</p>
        </header>
        <section className="seo-utility-card seo-utility-main" aria-label={`${guide.title} tool`}>
          {toolKey === "word-counter" && <WordCounter copyValue={copyValue} copyMessage={copyMessage} clearCopyMessage={() => setCopyMessage("")} />}
          {toolKey === "character-counter" && <CharacterCounter copyValue={copyValue} copyMessage={copyMessage} clearCopyMessage={() => setCopyMessage("")} />}
          {toolKey === "meta-checker" && <MetaChecker copyValue={copyValue} copyMessage={copyMessage} clearCopyMessage={() => setCopyMessage("")} />}
          {toolKey === "title-checker" && <TitleChecker copyValue={copyValue} copyMessage={copyMessage} clearCopyMessage={() => setCopyMessage("")} />}
          {toolKey === "url-encoder" && <UrlEncoder copyValue={copyValue} copyMessage={copyMessage} clearCopyMessage={() => setCopyMessage("")} />}
          {toolKey === "multiple-url-opener" && <MultipleUrlOpener />}
        </section>
        <section className="seo-utility-card seo-utility-guide">
          <h2>How to use this tool</h2>
          <ol>{guide.how.map((item) => <li key={item}>{item}</li>)}</ol>
          <h2>Features</h2>
          <ul>{guide.features.map((item) => <li key={item}>{item}</li>)}</ul>
          <h2>Frequently asked questions</h2>
          {guide.faqs.map(([question, answer]) => <div className="seo-utility-faq" key={question}><h3>{question}</h3><p>{answer}</p></div>)}
        </section>
        <nav className="seo-utility-related" aria-label="Other SEO tools">
          <h2>Other SEO tools</h2>
          <div>{routeOrder.filter((key) => key !== toolKey).map((key) => <Link key={key} to={`/tools/${key}`}>{TOOL_GUIDES[key].title}</Link>)}</div>
        </nav>
      </div>
    </main>
  );
}

function FieldLabel({ htmlFor, children, hint }) {
  return <label className="seo-utility-label" htmlFor={htmlFor}>{children}{hint && <span>{hint}</span>}</label>;
}

function EditorActions({ onClear, onCopy, onClearMessage, copyLabel = "Copy Text" }) {
  return <div className="seo-utility-actions"><button type="button" className="seo-utility-button secondary" onClick={() => { onClear(); onClearMessage?.(); }}><Trash2 size={16} />Clear</button><button type="button" className="seo-utility-button" onClick={onCopy}><Copy size={16} />{copyLabel}</button></div>;
}

function CopyStatus({ message }) {
  return message ? <p className="seo-utility-status" role="status"><Check size={15} />{message}</p> : null;
}

function StatCards({ stats }) {
  return <div className="seo-utility-stats">{stats.map(([label, value, hint]) => <div className="seo-utility-stat" key={label}><span>{label}</span><strong>{value}</strong>{hint && <small>{hint}</small>}</div>)}</div>;
}

function WordCounter({ copyValue, copyMessage, clearCopyMessage }) {
  const [text, setText] = useState("");
  const [readingSpeed, setReadingSpeed] = useState(225);
  const [speakingSpeed, setSpeakingSpeed] = useState(130);
  const stats = useMemo(() => getTextStats(text), [text]);
  const keywords = useMemo(() => getKeywordDensity(text), [text]);
  const readingMinutes = stats.words / readingSpeed;
  const speakingMinutes = stats.words / speakingSpeed;
  const duration = (minutes) => minutes === 0 ? "0 min" : minutes < 1 ? "< 1 min" : `${Math.ceil(minutes)} min`;
  return <>
    <FieldLabel htmlFor="word-counter-input" hint="Updates as you type">Your text</FieldLabel>
    <textarea id="word-counter-input" className="seo-utility-textarea" value={text} onChange={(event) => setText(event.target.value)} placeholder="Paste or write your draft here..." />
    <EditorActions onClear={() => setText("")} onCopy={() => copyValue(text, "Text")} onClearMessage={clearCopyMessage} />
    <CopyStatus message={copyMessage} />
    <h2 className="seo-utility-section-title">Live statistics</h2>
    <StatCards stats={[["Total words", stats.words], ["Characters (with spaces)", stats.characters], ["Characters (without spaces)", stats.charactersWithoutSpaces], ["Characters (without line breaks)", stats.charactersWithoutLineBreaks], ["Sentences", stats.sentences], ["Paragraphs", stats.paragraphs], ["Lines", stats.lines], ["Average word length", stats.averageWordLength.toFixed(1)], ["Average sentence length", stats.averageSentenceLength.toFixed(1), "words"], ["Reading time", duration(readingMinutes)], ["Speaking time", duration(speakingMinutes)]]} />
    <div className="seo-utility-speed-controls">
      <label>Reading speed <span><input type="number" min="1" max="1000" value={readingSpeed} onChange={(event) => setReadingSpeed(Math.max(1, Number(event.target.value) || 1))} /> words/min</span></label>
      <label>Speaking speed <span><input type="number" min="1" max="1000" value={speakingSpeed} onChange={(event) => setSpeakingSpeed(Math.max(1, Number(event.target.value) || 1))} /> words/min</span></label>
    </div>
    <div className="seo-utility-subsection"><h2 className="seo-utility-section-title">Frequently used meaningful words</h2><p>Common stop words are filtered. Percentages use total counted words.</p>
      {keywords.length ? <div className="seo-utility-table-wrap"><table className="seo-utility-table"><thead><tr><th scope="col">Word</th><th scope="col">Frequency</th><th scope="col">Share of text</th></tr></thead><tbody>{keywords.map((item) => <tr key={item.word}><th scope="row">{item.word}</th><td>{item.count}</td><td>{item.percentage.toFixed(1)}%</td></tr>)}</tbody></table></div> : <p className="seo-utility-empty">Meaningful keywords will appear here when you add text.</p>}
    </div>
  </>;
}

function CharacterCounter({ copyValue, copyMessage, clearCopyMessage }) {
  const [text, setText] = useState("");
  const [limit, setLimit] = useState("");
  const stats = useMemo(() => getTextStats(text), [text]);
  const remaining = limit ? Number(limit) - stats.characters : null;
  const exceeded = remaining !== null && remaining < 0;
  return <>
    <FieldLabel htmlFor="character-counter-input" hint="Grapheme-aware counts treat many emoji as one visible character">Your text</FieldLabel>
    <textarea id="character-counter-input" className="seo-utility-textarea" value={text} onChange={(event) => setText(event.target.value)} placeholder="Type or paste text to count its characters..." />
    <div className="seo-utility-limit-control"><FieldLabel htmlFor="character-limit">Optional character limit</FieldLabel><input id="character-limit" type="number" min="1" inputMode="numeric" value={limit} onChange={(event) => setLimit(event.target.value.replace(/[^\d]/gu, ""))} placeholder="e.g. 160" /></div>
    {remaining !== null && <p className={`seo-utility-limit-message${exceeded ? " exceeded" : ""}`} role="status">{exceeded ? `${Math.abs(remaining)} characters over your limit.` : `${remaining} characters remaining.`}</p>}
    <EditorActions onClear={() => setText("")} onCopy={() => copyValue(text, "Text")} onClearMessage={clearCopyMessage} />
    <CopyStatus message={copyMessage} />
    <h2 className="seo-utility-section-title">Character and text statistics</h2>
    <StatCards stats={[["Characters (including spaces)", stats.characters], ["Characters (excluding spaces)", stats.charactersWithoutSpaces], ["Characters (excluding spaces and line breaks)", stats.charactersWithoutSpacesAndLineBreaks], ["Characters (excluding line breaks)", stats.charactersWithoutLineBreaks], ["Words", stats.words], ["Lines", stats.lines], ["Paragraphs", stats.paragraphs], ["Sentences", stats.sentences]]} />
    <p className="seo-utility-note"><Info size={16} /> “Excluding spaces” removes horizontal spaces and tabs but keeps line breaks. “Excluding spaces and line breaks” removes all whitespace.</p>
  </>;
}

function QualityChecks({ text, lengthStatus, suggestions }) {
  const analysis = useMemo(() => analyzeCopy(text), [text]);
  const hasMeaningfulContent = getKeywordDensity(text, 50).length > 0;
  const checks = [
    ["Text present", Boolean(text.trim()), "Add text to run these checks."],
    ["Length", lengthStatus === "Recommended Length", lengthStatus === "Too Short" ? "This text is shorter than the suggested range." : lengthStatus === "Too Long" ? "This text exceeds the suggested range." : "Within the suggested character range."],
    ["Repeated words", analysis.repeatedWords.length === 0, analysis.repeatedWords.length ? `Review: ${analysis.repeatedWords.slice(0, 3).map(([word, count]) => `${word} (${count})`).join(", ")}.` : "No word appears three or more times."],
    ["Punctuation", !analysis.punctuationHeavy, analysis.punctuationHeavy ? "Reduce repeated or unusually dense punctuation." : "Punctuation density looks typical."],
    ["Whitespace", !analysis.hasEdgeWhitespace, analysis.hasEdgeWhitespace ? "Remove leading or trailing whitespace." : "No leading or trailing whitespace."],
    ["Placeholder text", !analysis.placeholder, analysis.placeholder ? "Replace sample or placeholder wording with page-specific copy." : "No common placeholder phrase detected."],
    ["Meaningful content", hasMeaningfulContent, hasMeaningfulContent ? "Text contains meaningful terms." : "Add descriptive words rather than symbols or stop words alone."],
  ];
  return <section className="seo-utility-quality"><h2 className="seo-utility-section-title">Content quality checks</h2><ul>{checks.map(([label, ok, detail]) => <li className={ok ? "ok" : "attention"} key={label}><span aria-hidden="true">{ok ? "✓" : "!"}</span><div><strong>{label}</strong><p>{detail}</p></div></li>)}</ul><h3>Suggestions</h3><ul className="seo-utility-suggestions">{suggestions.map((suggestion) => <li key={suggestion}>{suggestion}</li>)}</ul></section>;
}

function SearchPreview({ title, url, description, onTitleChange, onUrlChange, onDescriptionChange, showTitle = true, showDescription = true }) {
  const displayUrl = url.trim().replace(/^https?:\/\//iu, "").replace(/\/$/u, "") || "www.example.com";
  return <section className="seo-utility-preview"><h2 className="seo-utility-section-title">Illustrative search preview</h2>
    <div className="seo-utility-preview-result"><div className="seo-utility-preview-url">{displayUrl}</div><div className="seo-utility-preview-title">{title || "Your page title will appear here"}</div><p>{description || "Your meta description will appear here when you enter one."}</p></div>
    <div className="seo-utility-preview-fields">
      <label>{showTitle ? "Sample page title" : "Sample title"}<input value={title} onChange={(event) => onTitleChange?.(event.target.value)} /></label>
      <label>Sample website URL<input value={url} onChange={(event) => onUrlChange(event.target.value)} /></label>
      {showDescription && <label>{showTitle ? "Sample meta description" : "Preview description"}<textarea value={description} onChange={(event) => onDescriptionChange?.(event.target.value)} rows="3" /></label>}
    </div>
    <p className="seo-utility-note"><Info size={16} />This preview is illustrative. Search-result text and display can vary by device, query and Google's rendering.</p>
  </section>;
}

function MetaChecker({ copyValue, copyMessage, clearCopyMessage }) {
  const [text, setText] = useState("");
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [url, setUrl] = useState(DEFAULT_URL);
  const stats = useMemo(() => getTextStats(text), [text]);
  const analysis = useMemo(() => analyzeCopy(text), [text]);
  const width = estimatePixelWidth(text, "14px Arial, sans-serif");
  const length = getLengthStatus(text, 120, 160);
  const status = length.status;
  const suggestions = [];
  if (!text.trim()) suggestions.push("Write one concise, page-specific summary that tells searchers what they can expect.");
  else if (length.status === "Too Short") suggestions.push(`Consider adding about ${length.toMinimum} useful characters, if they make the summary clearer.`);
  else if (length.status === "Too Long") suggestions.push(`Consider removing about ${length.overMaximum} characters while keeping the main benefit and page topic.`);
  if (analysis.repeatedWords.length) suggestions.push("Vary repeated wording and keep the description natural.");
  if (analysis.punctuationHeavy) suggestions.push("Use punctuation sparingly so the snippet reads naturally.");
  if (analysis.hasEdgeWhitespace) suggestions.push("Trim spaces from the beginning or end.");
  if (analysis.placeholder) suggestions.push("Replace placeholder text with accurate copy for this page.");
  if (stats.words && !suggestions.length) suggestions.push("The copy is concise. Check that it accurately summarizes the page and gives readers a useful reason to visit.");
  return <>
    <FieldLabel htmlFor="meta-description-input" hint="General writing guideline: 120–160 characters; not a Google rule">Meta description</FieldLabel>
    <textarea id="meta-description-input" className="seo-utility-textarea short" value={text} onChange={(event) => setText(event.target.value)} placeholder="Summarize what this page offers in clear, specific language..." />
    <EditorActions onClear={() => setText("")} onCopy={() => copyValue(text, "Meta description")} onClearMessage={clearCopyMessage} /><CopyStatus message={copyMessage} />
    <div className={`seo-utility-length-status ${status === "Recommended Length" ? "good" : status === "Too Long" ? "warning" : "attention"}`}><span>SEO length status</span><strong>{status}</strong><p>{status === "Recommended Length" ? `${length.remaining} characters remain before the upper guideline.` : status === "Too Long" ? `${length.overMaximum} characters above the upper guideline.` : `${length.toMinimum} characters to reach the lower guideline.`}</p></div>
    <StatCards stats={[["Characters", stats.characters], ["Words", stats.words], ["Estimated text width", `${width} px`], ["To lower guideline", Math.max(0, 120 - stats.characters)], ["Room to upper guideline", Math.max(0, 160 - stats.characters)]]} />
    <QualityChecks text={text} lengthStatus={status} suggestions={suggestions} />
    <SearchPreview title={title} url={url} description={text} onTitleChange={setTitle} onUrlChange={setUrl} />
    <p className="seo-utility-note"><Info size={16} />120–160 characters is a general writing guideline, not a ranking rule. Google may create or rewrite snippets to fit a query and device.</p>
  </>;
}

function TitleChecker({ copyValue, copyMessage, clearCopyMessage }) {
  const [text, setText] = useState("");
  const [url, setUrl] = useState(DEFAULT_URL);
  const [description, setDescription] = useState(DEFAULT_DESCRIPTION);
  const stats = useMemo(() => getTextStats(text), [text]);
  const analysis = useMemo(() => analyzeCopy(text), [text]);
  const width = estimatePixelWidth(text, "20px Arial, sans-serif");
  const length = getLengthStatus(text, 50, 60);
  const status = length.status;
  const meaningfulWords = getKeywordDensity(text, 50);
  const stuffing = meaningfulWords.some(({ count }) => count >= 4);
  const suggestions = [];
  if (!text.trim()) suggestions.push("Add a clear title that describes the page and contains meaningful words.");
  else if (length.status === "Too Short") suggestions.push(`Consider adding up to ${length.toMinimum} relevant characters if they improve clarity.`);
  else if (length.status === "Too Long") suggestions.push(`Consider trimming about ${length.overMaximum} characters without removing useful context.`);
  if (analysis.repeatedWords.length) suggestions.push("Review repeated words and remove wording that does not help identify the page.");
  if (stuffing) suggestions.push("A meaningful word appears four or more times; check for unnatural keyword repetition.");
  if (analysis.punctuationHeavy) suggestions.push("Reduce repeated punctuation and keep the title readable.");
  if (analysis.hasEdgeWhitespace) suggestions.push("Trim leading or trailing spaces.");
  if (analysis.placeholder) suggestions.push("Replace sample text with the actual page topic.");
  if (stats.words && !suggestions.length) suggestions.push("The title looks concise. Make sure it is distinct and accurately describes this page.");
  return <>
    <FieldLabel htmlFor="title-checker-input" hint="General writing guideline: about 50–60 characters">Page title</FieldLabel>
    <input id="title-checker-input" className="seo-utility-input title-input" value={text} onChange={(event) => setText(event.target.value)} placeholder="Write a concise, descriptive page title..." />
    <EditorActions onClear={() => setText("")} onCopy={() => copyValue(text, "Title")} onClearMessage={clearCopyMessage} /><CopyStatus message={copyMessage} />
    <div className={`seo-utility-length-status ${status === "Recommended Length" ? "good" : status === "Too Long" ? "warning" : "attention"}`}><span>SEO length status</span><strong>{status}</strong><p>{status === "Recommended Length" ? `${length.remaining} characters remain before the upper guideline.` : status === "Too Long" ? `${length.overMaximum} characters above the upper guideline.` : `${length.toMinimum} characters to reach the lower guideline.`}</p></div>
    <StatCards stats={[["Characters", stats.characters], ["Words", stats.words], ["Estimated title width", `${width} px`], ["To lower guideline", Math.max(0, 50 - stats.characters)], ["Room to upper guideline", Math.max(0, 60 - stats.characters)]]} />
    <QualityChecks text={text} lengthStatus={status} suggestions={suggestions} />
    <SearchPreview title={text} url={url} description={description} onUrlChange={setUrl} onDescriptionChange={setDescription} showTitle={false} />
    <p className="seo-utility-note"><Info size={16} />50–60 characters is an initial writing guideline, not a strict Google rule. Actual title links can vary with font, device and query; Google may rewrite them.</p>
  </>;
}

function UrlEncoder({ copyValue, copyMessage, clearCopyMessage }) {
  const [text, setText] = useState("");
  const [mode, setMode] = useState("component");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const handleConvert = (operation) => {
    try {
      setResult(convertUrl(text, operation, mode));
      setError("");
    } catch (caught) {
      setResult("");
      setError(caught.message || "Unable to convert this input. Check the URL and encoded sequences.");
    }
  };
  return <>
    <FieldLabel htmlFor="url-encoder-input">Input</FieldLabel>
    <textarea id="url-encoder-input" className="seo-utility-textarea short" value={text} onChange={(event) => { setText(event.target.value); setError(""); }} placeholder={mode === "component" ? "Enter a URL value or component..." : "https://example.com/path?query=value#section"} />
    <label className="seo-utility-mode">Transform <select value={mode} onChange={(event) => { setMode(event.target.value); setResult(""); setError(""); }}><option value="component">URL component</option><option value="full">Full HTTP(S) URL</option></select></label>
    <div className="seo-utility-actions"><button type="button" className="seo-utility-button" onClick={() => handleConvert("encode")}>Encode {mode === "full" ? "full URL" : "component"}</button><button type="button" className="seo-utility-button secondary" onClick={() => handleConvert("decode")}>Decode {mode === "full" ? "full URL" : "component"}</button><button type="button" className="seo-utility-button secondary" onClick={() => { setText(result); setResult(""); setError(""); }} disabled={!result}><ArrowLeftRight size={16} />Swap input/output</button><button type="button" className="seo-utility-button secondary" onClick={() => { setText(""); setResult(""); setError(""); clearCopyMessage(); }}>Clear</button></div>
    {error && <p className="seo-utility-error" role="alert">{error}</p>}
    {result && <div className="seo-utility-result"><FieldLabel htmlFor="url-encoder-output">Result</FieldLabel><textarea id="url-encoder-output" className="seo-utility-textarea result-area" readOnly value={result} /><button type="button" className="seo-utility-button" onClick={() => copyValue(result, "Result")}><Copy size={16} />Copy Result</button></div>}
    <CopyStatus message={copyMessage} />
    <p className="seo-utility-note"><Info size={16} />Component mode uses <code>encodeURIComponent</code>. Full URL mode keeps HTTP(S), the host, path separators, query separators and fragment structure. Encoding is useful when placing a value or URL inside another URL; decoding helps inspect percent-encoded values.</p>
  </>;
}

function MultipleUrlOpener() {
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState(new Set());
  const [openAttempts, setOpenAttempts] = useState(new Map());
  const [message, setMessage] = useState("");
  const entries = useMemo(() => detectUrls(input), [input]);
  const validEntries = entries.filter((entry) => entry.valid);
  const uniqueValidEntries = validEntries.filter((entry) => !entry.duplicate);
  const invalidEntries = entries.filter((entry) => !entry.valid);
  const duplicateCount = entries.filter((entry) => entry.duplicate).length;
  const selectedEntries = uniqueValidEntries.filter((entry) => selected.has(entry.id));
  const blockedEntries = uniqueValidEntries.filter((entry) => selected.has(entry.id) && openAttempts.get(entry.url)?.accepted === false);
  const remainingEntries = selectedEntries.filter((entry) => !openAttempts.has(entry.url));

  const changeInput = (value) => {
    setInput(value);
    setOpenAttempts(new Map());
    setMessage("");
    const next = detectUrls(value).filter((entry) => entry.valid && !entry.duplicate).map((entry) => entry.id);
    setSelected(new Set(next));
  };
  const openEntries = (targets) => {
    if (!targets.length) {
      setMessage("Select at least one valid URL first.");
      return;
    }
    const result = requestOpenUrls(targets, (url, target) => window.open(url, target));
    const accepted = new Set(result.acceptedUrls);
    const blocked = new Set(result.blockedUrls);
    setOpenAttempts((current) => {
      const next = new Map(current);
      for (const url of [...accepted, ...blocked]) {
        const priorAttempts = next.get(url)?.attempts || 0;
        next.set(url, { attempts: priorAttempts + 1, accepted: accepted.has(url) });
      }
      return next;
    });
    setMessage(`Requested ${result.requestedCount} URL${result.requestedCount === 1 ? "" : "s"}; the browser accepted ${result.acceptedUrls.length} new tab${result.acceptedUrls.length === 1 ? "" : "s"} and blocked or did not accept ${result.blockedUrls.length}. Accepted means the browser created a tab; page loading is not confirmed.`);
  };
  const openNext = () => {
    const next = remainingEntries[0];
    if (!next) {
      setMessage("There are no unattempted selected URLs. Use an individual Open button to retry a blocked URL.");
      return;
    }
    openEntries([next]);
  };
  const toggle = (id) => setSelected((current) => { const next = new Set(current); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  return <>
    <FieldLabel htmlFor="multiple-url-input" hint="Separate URLs with a new line, comma or space">Website URLs</FieldLabel>
    <textarea id="multiple-url-input" className="seo-utility-textarea" value={input} onChange={(event) => changeInput(event.target.value)} placeholder={"https://example.com\nexample.org/page\nhttps://example.net"} />
    <div className="seo-utility-actions"><button type="button" className="seo-utility-button" onClick={() => openEntries(selectedEntries)} disabled={!selectedEntries.length}>Open All Valid URLs ({selectedEntries.length} selected)</button><button type="button" className="seo-utility-button" onClick={openNext} disabled={!remainingEntries.length}>Open Next URL ({remainingEntries.length} remaining)</button><button type="button" className="seo-utility-button secondary" onClick={() => { setInput(""); setSelected(new Set()); setOpenAttempts(new Map()); setMessage(""); }}><Trash2 size={16} />Clear All</button></div>
    <p className="seo-utility-opener-count" aria-live="polite">Detected {entries.length} · Valid {validEntries.length} · Invalid {invalidEntries.length} · Duplicates {duplicateCount}</p>
    {message && <p className="seo-utility-status" role="status"><Info size={16} />{message}</p>}
    {entries.length ? <div className="seo-utility-url-list"><div className="seo-utility-url-list-head"><strong>Review URLs</strong><button type="button" className="seo-utility-text-button" onClick={() => setSelected(new Set(uniqueValidEntries.map((entry) => entry.id)))}>Select all valid</button><button type="button" className="seo-utility-text-button" onClick={() => setSelected(new Set())}>Deselect all</button></div>
      {entries.map((entry) => <div className={`seo-utility-url-row${entry.valid ? " valid" : " invalid"}`} key={entry.id}>
        <input type="checkbox" aria-label={`Select ${entry.url}`} checked={selected.has(entry.id)} disabled={!entry.valid || entry.duplicate} onChange={() => toggle(entry.id)} />
        <div className="seo-utility-url-detail"><code>{entry.valid ? entry.url : entry.original}</code><span>{entry.duplicate ? "Duplicate (not opened)" : entry.valid ? openAttempts.has(entry.url) ? (openAttempts.get(entry.url).accepted ? `Browser accepted tab request (attempt ${openAttempts.get(entry.url).attempts})` : `Popup blocked or not accepted (attempt ${openAttempts.get(entry.url).attempts})`) : "Valid HTTP(S) URL" : entry.error}</span></div>
        {entry.valid && !entry.duplicate && selected.has(entry.id) && <button type="button" className="seo-utility-icon-button" aria-label={`Open ${entry.url} in a new tab`} title="Open in new tab" onClick={() => openEntries([entry])}><ExternalLink size={17} /></button>}
        <button type="button" className="seo-utility-icon-button remove" aria-label={`Remove ${entry.original}`} title="Remove URL" onClick={() => changeInput(entries.filter((item) => item.id !== entry.id).map((item) => item.original).join("\n"))}><Trash2 size={16} /></button>
      </div>)}
    </div> : <p className="seo-utility-empty">Paste one or more URLs to review them before opening.</p>}
    {blockedEntries.length > 0 && <section className="seo-utility-fallback" aria-labelledby="url-opener-fallback-title"><h2 id="url-opener-fallback-title">Some tabs were blocked</h2><p>Open the remaining URLs individually below. Each button is a separate click, so the browser can apply its normal popup rules.</p><ul>{blockedEntries.map((entry) => <li key={entry.id}><code>{entry.url}</code><button type="button" className="seo-utility-button secondary" onClick={() => openEntries([entry])}><ExternalLink size={15} />Open</button></li>)}</ul></section>}
    <p className="seo-utility-note"><Info size={16} />Opening is attempted directly in response to your click, with no delay or asynchronous step. Browsers may still block some tabs. The result reports whether the browser returned a new-tab handle; it cannot confirm that the destination finished loading. Blocked links remain available for individual retries.</p>
  </>;
}

export default Tools;
