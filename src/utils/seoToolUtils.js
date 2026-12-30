const wordSegmenter = typeof Intl !== "undefined" && Intl.Segmenter
  ? new Intl.Segmenter(undefined, { granularity: "word" })
  : null;
const graphemeSegmenter = typeof Intl !== "undefined" && Intl.Segmenter
  ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
  : null;

export function getWords(value = "") {
  if (!value.trim()) return [];
  if (wordSegmenter) {
    return [...wordSegmenter.segment(value)]
      .filter((part) => part.isWordLike)
      .map((part) => part.segment);
  }
  return value.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || [];
}

export function getCharacters(value = "") {
  return graphemeSegmenter
    ? [...graphemeSegmenter.segment(value)].length
    : Array.from(value).length;
}

export function getLengthStatus(value = "", minimum, maximum) {
  const characters = getCharacters(value);
  if (characters < minimum) return { status: "Too Short", characters, toMinimum: minimum - characters, overMaximum: 0, remaining: Math.max(0, maximum - characters) };
  if (characters > maximum) return { status: "Too Long", characters, toMinimum: 0, overMaximum: characters - maximum, remaining: 0 };
  return { status: "Recommended Length", characters, toMinimum: 0, overMaximum: 0, remaining: maximum - characters };
}

export function getTextStats(value = "") {
  const words = getWords(value);
  const trimmed = value.trim();
  const sentenceSegments = typeof Intl !== "undefined" && Intl.Segmenter
    ? [...new Intl.Segmenter(undefined, { granularity: "sentence" }).segment(value)]
      .filter((part) => part.segment.trim() && getWords(part.segment).length > 0)
    : [];
  const sentenceCount = trimmed ? (sentenceSegments.length || countSentencesFallback(trimmed)) : 0;
  const paragraphCount = trimmed ? trimmed.split(/(?:\r\n|\r|\n)[\t \u00a0]*(?:\r\n|\r|\n)+/u).filter((part) => part.trim()).length : 0;
  const lineCount = value ? value.split(/\r\n|\r|\n/u).length : 0;
  const characterCount = getCharacters(value);
  const withoutLineBreaks = getCharacters(value.replace(/\r\n|\r|\n/gu, ""));
  const withoutHorizontalWhitespace = getCharacters(value.replace(/[\p{Zs}\t\v\f]+/gu, ""));
  const withoutWhitespace = getCharacters(value.replace(/\s/gu, ""));
  const averageWordLength = words.length
    ? words.reduce((sum, word) => sum + getCharacters(word), 0) / words.length
    : 0;
  return {
    words: words.length,
    characters: characterCount,
    charactersWithoutSpaces: withoutHorizontalWhitespace,
    charactersWithoutSpacesAndLineBreaks: withoutWhitespace,
    charactersWithoutLineBreaks: withoutLineBreaks,
    sentences: sentenceCount,
    paragraphs: paragraphCount,
    lines: lineCount,
    averageWordLength,
    averageSentenceLength: sentenceCount ? words.length / sentenceCount : 0,
  };
}

function countSentencesFallback(value) {
  const matches = [...value.matchAll(/[.!?]+(?=\s|$)/gu)];
  if (!matches.length) return getWords(value).length ? 1 : 0;
  const end = matches.at(-1).index + matches.at(-1)[0].length;
  return matches.length + (value.slice(end).trim() ? 1 : 0);
}

const STOP_WORDS = new Set((
  "a an and are as at be been being but by can could did do does for from had has have he her hers him his how i if in into is it its may me might more most must my no nor not of on once only or other our ours out over own same she should so some such than that the their theirs them then there these they this those through to too under until up us very was we were what when where which while who why will with would you your yours"
).split(" "));

export function getKeywordDensity(value = "", limit = 10) {
  const words = getWords(value);
  const frequencies = new Map();
  for (const word of words) {
    const normalized = word.toLowerCase();
    if (getCharacters(normalized) < 2 || STOP_WORDS.has(normalized)) continue;
    frequencies.set(normalized, (frequencies.get(normalized) || 0) + 1);
  }
  return [...frequencies.entries()]
    .map(([word, count]) => ({ word, count, percentage: words.length ? (count / words.length) * 100 : 0 }))
    .sort((a, b) => b.count - a.count || (a.word < b.word ? -1 : a.word > b.word ? 1 : 0))
    .slice(0, limit);
}

export function analyzeCopy(value = "") {
  const words = getWords(value).map((word) => word.toLowerCase());
  const frequencies = new Map();
  words.forEach((word) => frequencies.set(word, (frequencies.get(word) || 0) + 1));
  const repeated = [...frequencies.entries()]
    .filter(([, count]) => count >= 3)
    .sort((a, b) => b[1] - a[1]);
  const characters = getCharacters(value);
  const punctuation = (value.match(/[!?.,;:()[\]{}—–-]/gu) || []).length;
  const repeatedPunctuation = /[!?.,;:]{3,}/u.test(value);
  const punctuationHeavy = repeatedPunctuation || (characters > 0 && punctuation / characters > 0.18);
  const placeholder = /lorem ipsum|your (?:title|description|text) here|insert (?:title|description)|example\.com|\[(?:title|description)\]/iu.test(value);
  return {
    repeatedWords: repeated.map(([word, count]) => ({ word, count })),
    punctuationHeavy,
    hasEdgeWhitespace: value !== value.trim(),
    placeholder,
    words: words.length,
  };
}

export function estimatePixelWidth(value = "", font = "20px Arial, sans-serif") {
  if (typeof document === "undefined") return Math.round(getCharacters(value) * 9);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return Math.round(getCharacters(value) * 9);
  context.font = font;
  return Math.round(context.measureText(value).width);
}

function mapEncodedComponent(value, mode, safeCharacters = "", protectedEscapes = "") {
  const decodeInput = mode === "decode" && protectedEscapes
    ? value.replace(new RegExp(`%(?:${protectedEscapes})`, "giu"), (escape) => `%25${escape.slice(1)}`)
    : value;
  const decoded = decodeURIComponent(decodeInput);
  if (mode === "decode") return decoded;
  return encodeURIComponent(decoded).replace(/%([\dA-F]{2})/giu, (escape, hex) => {
    const character = String.fromCharCode(Number.parseInt(hex, 16));
    return safeCharacters.includes(character) ? character : escape.toUpperCase();
  });
}

function mapFullUrl(input, mode) {
  const original = input.trim();
  const parsed = new URL(original);
  if (!/^https?:$/iu.test(parsed.protocol)) throw new Error("Only HTTP and HTTPS URLs are supported.");
  const match = original.match(/^([a-z][a-z\d+.-]*:\/\/[^/?#]+)([^?#]*)(\?[^#]*)?(#.*)?$/iu);
  if (!match) throw new Error("Enter a complete URL including https:// or http://.");
  const [, authority, path = "", search = "", hash = ""] = match;
  const mappedPath = path.split("/").map((part) => mapEncodedComponent(part, mode, ":@!$&'()*+,;=", "2F|3F|23|5C")).join("/");
  const mappedSearch = search
    ? `?${search.slice(1).split("&").map((pair) => {
      const separator = pair.indexOf("=");
      return separator === -1
        ? mapEncodedComponent(pair, mode, "", "26|3D|23")
        : `${mapEncodedComponent(pair.slice(0, separator), mode, "", "26|3D|23")}=${mapEncodedComponent(pair.slice(separator + 1), mode, "", "26|3D|23")}`;
    }).join("&")}`
    : "";
  const mappedHash = hash ? `#${mapEncodedComponent(hash.slice(1), mode, "", "23")}` : "";
  return `${authority}${mappedPath}${mappedSearch}${mappedHash}`;
}

export function convertUrl(value, operation, mode) {
  if (operation === "component") {
    return mode === "encode" ? encodeURIComponent(value) : decodeURIComponent(value);
  }
  return mapFullUrl(value, mode);
}

function isValidHostname(hostname) {
  if (hostname.startsWith("[") && hostname.endsWith("]")) {
    return /^[\da-f:.]+$/iu.test(hostname.slice(1, -1));
  }
  if (hostname.length > 253 || hostname.endsWith(".")) return false;
  const labels = hostname.split(".");
  return labels.length > 1 && labels.every((label) =>
    label.length > 0 && label.length <= 63 && /^[a-z\d](?:[a-z\d-]*[a-z\d])?$/iu.test(label)
  );
}

export function detectUrls(input = "") {
  const pieces = input.split(/[\s,]+/u).map((part) => part.trim()).filter(Boolean);
  const seen = new Set();
  return pieces.map((original, index) => {
    const candidate = original.replace(/^[<([{"']+|[>)}\]"']+$/gu, "");
    let normalized = candidate;
    let error = "";
    try {
      const withProtocol = /^https?:\/\//iu.test(candidate) ? candidate : `https://${candidate}`;
      const parsed = new URL(withProtocol);
      if (!/^https?:$/iu.test(parsed.protocol)) throw new Error("Only HTTP and HTTPS URLs are allowed.");
      if (!isValidHostname(parsed.hostname)) {
        throw new Error("Enter a valid domain name.");
      }
      if (parsed.username || parsed.password) throw new Error("URLs with embedded login details are not allowed.");
      normalized = parsed.href;
    } catch (caught) {
      error = caught.message || "Enter a valid HTTP or HTTPS URL.";
    }
    const duplicate = !error && seen.has(normalized);
    if (!error && !duplicate) seen.add(normalized);
    return { id: `${index}-${candidate}`, original, url: normalized, valid: !error, duplicate, error };
  });
}

// This stays synchronous so each window.open call runs during the user's click.
// Keep the returned WindowProxy for popup detection, then immediately sever opener.
export function requestOpenUrls(entries, openWindow) {
  const seen = new Set();
  const targets = [];
  for (const entry of entries) {
    if (!entry?.valid || entry.duplicate || typeof entry.url !== "string") continue;
    try {
      const parsed = new URL(entry.url);
      if (!/^https?:$/iu.test(parsed.protocol) || !isValidHostname(parsed.hostname)) continue;
      const normalized = parsed.href;
      if (seen.has(normalized)) continue;
      seen.add(normalized);
      targets.push(normalized);
    } catch {
      // Ignore malformed input even if a caller passes a hand-built entry.
    }
  }

  const acceptedUrls = [];
  const blockedUrls = [];
  for (const url of targets) {
    try {
      const tab = openWindow?.(url, "_blank");
      if (!tab) {
        blockedUrls.push(url);
        continue;
      }
      try { tab.opener = null; } catch { /* The browser may expose a restricted window proxy. */ }
      acceptedUrls.push(url);
    } catch {
      blockedUrls.push(url);
    }
  }
  return { requestedCount: targets.length, acceptedUrls, blockedUrls };
}

export const TOOL_GUIDES = {
  "word-counter": {
    title: "Word Counter",
    description: "Count words, sentences and characters while you write, and review the most-used meaningful terms.",
    how: ["Paste or type your draft in the editor. Statistics update as you type.", "Review the keyword table for frequently used terms and their share of the total word count.", "Adjust reading or speaking speed to match your audience, then copy or clear the draft."],
    features: ["Unicode-aware live text statistics", "Keyword frequency with common stop words filtered", "Configurable reading and speaking time estimates"],
    faqs: [["How are words counted?", "The counter uses Unicode word segmentation when the browser supports it, so punctuation does not become a word and scripts with different word boundaries are handled more sensibly."], ["Are reading and speaking times exact?", "No. They are estimates based on the selected words-per-minute rates and the current word count."], ["How is keyword percentage calculated?", "Each displayed term's frequency is divided by all counted words, including stop words, then shown as a percentage."]],
  },
  "character-counter": {
    title: "Character Counter",
    description: "Measure text with Unicode-aware character counts, line and paragraph totals, and an optional character limit.",
    how: ["Enter or paste text in the editor.", "Choose a character limit if you need one; remaining characters update immediately.", "Use Copy Text to copy the original input, or Clear to start again."],
    features: ["Counts visible Unicode characters and emoji as grapheme clusters", "Separate counts for spaces and line breaks", "Custom limit with remaining and exceeded states"],
    faqs: [["Why can an emoji count as one character?", "The tool counts user-perceived grapheme clusters. Some emoji are built from multiple Unicode code points but display as one character."], ["What does excluding spaces mean?", "It removes horizontal whitespace such as spaces and tabs while keeping line breaks. A separate count removes both horizontal whitespace and line breaks."], ["Does the limit include line breaks?", "Yes. The custom limit uses the full character count, including spaces and line breaks."]],
  },
  "meta-checker": {
    title: "Meta Description Checker",
    description: "Review meta description length, approximate snippet width and copy-quality signals with a live search preview.",
    how: ["Write or paste a description in the editor.", "Review the general 120–160 character guideline, pixel estimate and content checks.", "Edit the sample title and URL to preview the description in context."],
    features: ["Live character and pixel-width estimates", "Content quality checks with actionable suggestions", "Editable, illustrative search preview"],
    faqs: [["Is 120–160 characters a Google rule?", "No. It is a general writing guideline. Google can generate or rewrite snippets based on the query, device and page content."], ["Does this preview match Google exactly?", "No. It is an illustrative preview; real result styling and text can vary by device, query and Google rendering."], ["What does the pixel estimate measure?", "It measures the entered text with the browser canvas using an approximate search snippet font. It cannot predict Google's final snippet width or truncation."]],
  },
  "title-checker": {
    title: "SEO Title Tag Checker",
    description: "Check title length, approximate pixel width and title quality, then preview it in a sample search result.",
    how: ["Enter a page title in the editor.", "Review the 50–60 character writing guideline, pixel estimate and quality checks.", "Edit the sample URL and description to see an illustrative search result."],
    features: ["Live character and pixel-width estimates", "Checks for repetition, stuffing signals and punctuation", "Editable illustrative search preview"],
    faqs: [["Is 50–60 characters a Google requirement?", "No. It is an initial writing guideline. Display depends on pixel width, device and query, and Google may rewrite a title link."], ["Does the preview guarantee how Google will show my title?", "No. It is an illustrative preview, not a reproduction or guarantee of a Google result."], ["How is pixel width estimated?", "The browser canvas measures the title using a common search-result font approximation. Actual rendering varies."]],
  },
  "url-encoder": {
    title: "URL Encoder / Decoder",
    description: "Encode or decode a URL component, or safely transform the path, query and fragment of a full HTTP or HTTPS URL.",
    how: ["Choose whether you are transforming one component or a complete URL.", "Select Encode or Decode; the input remains unchanged and the result appears separately.", "Copy the result or swap it into the input for another operation."],
    features: ["Component encoding uses encodeURIComponent", "Full URL mode preserves the protocol, host and URL separators", "Malformed encoded input produces a readable error"],
    faqs: [["When should I encode a component?", "Encode a value that will be placed inside a URL, such as a query value or a path segment."], ["When should I encode a full URL?", "Use full URL mode when a URL itself must be placed inside another URL or data field. The tool preserves its HTTP(S) authority and structure separators."], ["Why can decoding fail?", "A percent sign must be followed by valid hexadecimal escape bytes. The tool reports malformed sequences without changing the source input."]],
  },
  "multiple-url-opener": {
    title: "Multiple URL Opener",
    description: "Review, select and open a batch of validated HTTP or HTTPS links after you explicitly request it.",
    how: ["Paste one URL per line, or separate URLs with spaces or commas.", "Review detected, invalid and duplicate entries; remove items or change the selections.", "Open selected valid links or use an individual Open button. Your browser may require pop-ups to be allowed."],
    features: ["Adds HTTPS to valid domains without a protocol", "Rejects unsafe protocols and duplicate normalized URLs", "No tabs open until you click an Open control"],
    faqs: [["Why did some tabs not open?", "Browsers often block multiple tabs. Allow pop-ups for this site, then use the individual Open buttons if needed."], ["Are links opened automatically when I paste them?", "No. Opening requires an explicit click on Open selected URLs, Open all valid URLs or an individual Open button."], ["Which protocols are accepted?", "Only HTTP and HTTPS. JavaScript, data, file and other protocols are rejected."]],
  },
};
