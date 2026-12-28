
import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import SEOTools from "../components/SEOTools";

function Tools() {
  const location = useLocation();
  const path = location.pathname;

  if (path === "/tools" || path === "/tools/") {
    return <SEOTools isPage />;
  }

  return <ToolWorkspace path={path} />;
}

function ToolWorkspace({ path }) {
  const [text, setText] = useState("");
  const [urls, setUrls] = useState("");
  const [result, setResult] = useState("");

  const wordCount = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const characterCount = text.length;

  const getToolName = () => {
    if (path.includes("word-counter")) return "Word Counter";
    if (path.includes("character-counter")) return "Character Counter";
    if (path.includes("meta-checker")) return "Meta Description Checker";
    if (path.includes("title-checker")) return "Title Length Checker";
    if (path.includes("url-encoder")) return "URL Encoder / Decoder";
    if (path.includes("multiple-url-opener")) return "Multiple URL Opener";
    return "Free SEO Tools";
  };

  const toolName = getToolName();

  const handleConvert = (type) => {
    try {
      setResult(
        type === "encode"
          ? encodeURIComponent(text)
          : decodeURIComponent(text)
      );
    } catch {
      setResult("Invalid input. Please check your text.");
    }
  };

  const handleOpenUrls = () => {
    const links = urls
      .split(/\n/)
      .map((url) => url.trim())
      .filter(Boolean);

    const validLinks = links.filter((url) => {
      try {
        const parsed = new URL(
          /^https?:\/\//i.test(url) ? url : `https://${url}`
        );
        return ["http:", "https:"].includes(parsed.protocol);
      } catch {
        return false;
      }
    });

    validLinks.forEach((url) => {
      const normalized = /^https?:\/\//i.test(url)
        ? url
        : `https://${url}`;

      window.open(normalized, "_blank", "noopener,noreferrer");
    });

    setResult(
      `${validLinks.length} valid URL(s) processed. Your browser may block some pop-ups.`
    );
  };

  const isLengthTool =
    path.includes("meta-checker") ||
    path.includes("title-checker");

  const limit = path.includes("meta-checker") ? 160 : 60;

  return (
    <section className="tool-page">
      <div className="tool-page-container">

        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

        <div className="section-heading">
          <span className="section-label">FREE ONLINE TOOL</span>
          <h1>{toolName}</h1>
          <p>Use this free tool directly in your browser.</p>
        </div>

        <div className="tool-workspace">

            {path.includes("multiple-url-opener") ? (
              <>
                <label>Enter website URLs (one URL per line)</label>
                <textarea
                  value={urls}
                  onChange={(e) => setUrls(e.target.value)}
                  placeholder={"https://example.com\nhttps://example.org"}
                />
                <button onClick={handleOpenUrls}>
                  Open URLs
                </button>
              </>
            ) : (
              <>
                <label>
                  {path.includes("url-encoder")
                    ? "Enter URL text"
                    : "Enter your text"}
                </label>

                <textarea
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    setResult("");
                  }}
                  placeholder="Type or paste your text here..."
                />

                {path.includes("word-counter") && (
                  <div className="tool-results">
                    <div>
                      <strong>{wordCount}</strong>
                      <span>Words</span>
                    </div>
                    <div>
                      <strong>{characterCount}</strong>
                      <span>Characters</span>
                    </div>
                    <div>
                      <strong>{text.trim() ? text.trim().split(/\s+/).length : 0}</strong>
                      <span>Word count</span>
                    </div>
                  </div>
                )}

                {path.includes("character-counter") && (
                  <div className="tool-results">
                    <div>
                      <strong>{characterCount}</strong>
                      <span>Characters</span>
                    </div>
                    <div>
                      <strong>{text.length - (text.match(/\s/g) || []).length}</strong>
                      <span>Without spaces</span>
                    </div>
                  </div>
                )}

                {isLengthTool && (
                  <div className="length-result">
                    <strong>{characterCount} / {limit} characters</strong>
                    <div className="length-track">
                      <div
                        className="length-fill"
                        style={{
                          width: `${Math.min((characterCount / limit) * 100, 100)}%`,
                        }}
                      />
                    </div>
                    <p>
                      {characterCount === 0
                        ? "Enter text to check its length."
                        : characterCount <= limit
                        ? "Your text is within the suggested length."
                        : "Your text is longer than the suggested length."}
                    </p>
                  </div>
                )}

                {path.includes("url-encoder") && (
                  <div className="tool-actions">
                    <button onClick={() => handleConvert("encode")}>
                      Encode URL
                    </button>
                    <button onClick={() => handleConvert("decode")}>
                      Decode URL
                    </button>
                  </div>
                )}
              </>
            )}

            {result && (
              <div className="tool-result-message">
                <p>{result}</p>
                {path.includes("url-encoder") && (
                  <button
                    className="copy-result"
                    onClick={() => navigator.clipboard.writeText(result)}
                  >
                    Copy Result
                  </button>
                )}
              </div>
            )}

            <button
              className="clear-tool"
              onClick={() => {
                setText("");
                setUrls("");
                setResult("");
              }}
            >
              Clear
            </button>

        </div>
      </div>
    </section>
  );
}

export default Tools;
