import test from "node:test";
import assert from "node:assert/strict";
import {
  convertUrl,
  detectUrls,
  getCharacters,
  getLengthStatus,
  getKeywordDensity,
  requestOpenUrls,
  getTextStats,
} from "../src/utils/seoToolUtils.js";
import { TOOL_GUIDES } from "../src/utils/seoToolUtils.js";

test("the six existing tool implementations stay represented", () => {
  assert.deepEqual(Object.keys(TOOL_GUIDES), [
    "word-counter", "character-counter", "meta-checker", "title-checker", "url-encoder", "multiple-url-opener",
  ]);
});

test("empty input reports zero text statistics", () => {
  assert.deepEqual(getTextStats(""), {
    words: 0,
    characters: 0,
    charactersWithoutSpaces: 0,
    charactersWithoutSpacesAndLineBreaks: 0,
    charactersWithoutLineBreaks: 0,
    sentences: 0,
    paragraphs: 0,
    lines: 0,
    averageWordLength: 0,
    averageSentenceLength: 0,
  });
});

test("word statistics handle whitespace, tabs, paragraphs and punctuation", () => {
  const stats = getTextStats("one  two\tthree.\r\n\r\nfour!");
  assert.equal(stats.words, 4);
  assert.equal(stats.sentences, 2);
  assert.equal(stats.paragraphs, 2);
  assert.equal(stats.lines, 3);
  assert.equal(stats.averageWordLength, 3.75);
});

test("character counts distinguish horizontal whitespace and line breaks", () => {
  const stats = getTextStats("A B\tC\nD");
  assert.equal(stats.characters, 7);
  assert.equal(stats.charactersWithoutSpaces, 5);
  assert.equal(stats.charactersWithoutSpacesAndLineBreaks, 4);
  assert.equal(stats.charactersWithoutLineBreaks, 6);
  assert.equal(getTextStats("A\u2003B").charactersWithoutSpaces, 2);
});

test("grapheme counting keeps emoji sequences and combining marks together", () => {
  assert.equal(getCharacters("👩‍💻e\u0301"), 2);
  assert.equal(getTextStats("Hello 👩‍💻!").words, 1);
});

test("keyword frequency filters common stop words and punctuation", () => {
  assert.deepEqual(getKeywordDensity("The cat, cat and dog.").map(({ word, count }) => [word, count]), [
    ["cat", 2],
    ["dog", 1],
  ]);
});

test("title and meta guidelines classify boundaries without treating them as ranking rules", () => {
  assert.equal(getLengthStatus("", 120, 160).status, "Too Short");
  assert.equal(getLengthStatus("x".repeat(119), 120, 160).toMinimum, 1);
  assert.equal(getLengthStatus("x".repeat(120), 120, 160).status, "Recommended Length");
  assert.equal(getLengthStatus("x".repeat(160), 120, 160).remaining, 0);
  assert.equal(getLengthStatus("x".repeat(161), 120, 160).overMaximum, 1);
  assert.equal(getLengthStatus("x".repeat(50), 50, 60).status, "Recommended Length");
  assert.equal(getLengthStatus("x".repeat(61), 50, 60).status, "Too Long");
});

test("component encoding and decoding use URI component semantics", () => {
  assert.equal(convertUrl("a b&c", "component", "encode"), "a%20b%26c");
  assert.equal(convertUrl("a%20b", "component", "decode"), "a b");
  assert.throws(() => convertUrl("broken%2", "component", "decode"), URIError);
});

test("full URL encoding keeps URL delimiters and encodes values", () => {
  assert.equal(
    convertUrl("https://example.com/a b?q=a&x=✓#part one", "full", "encode"),
    "https://example.com/a%20b?q=a&x=%E2%9C%93#part%20one",
  );
});

test("full URL decoding handles encoded components and rejects malformed escapes", () => {
  assert.equal(
    convertUrl("https://example.com/a%20b?q=a%26b#part", "full", "decode"),
    "https://example.com/a b?q=a%26b#part",
  );
  assert.throws(() => convertUrl("https://example.com/%ZZ", "full", "decode"));
  assert.throws(() => convertUrl("javascript:alert(1)", "full", "encode"));
});

test("URL detection adds HTTPS, marks duplicates and rejects invalid protocols", () => {
  const urls = detectUrls("example.com, https://example.com/\njavascript://example.com\nnot-a-domain\nhttps://example..com");
  assert.equal(urls[0].url, "https://example.com/");
  assert.equal(urls.filter((entry) => entry.valid && !entry.duplicate).length, 1);
  assert.equal(urls.filter((entry) => entry.valid).length, 2);
  assert.equal(urls.filter((entry) => entry.duplicate).length, 1);
  assert.equal(urls.filter((entry) => !entry.valid).length, 3);
});

test("bulk URL opening synchronously requests two, three and five unique valid URLs", () => {
  for (const count of [2, 3, 5]) {
    const entries = Array.from({ length: count }, (_, index) => ({
      valid: true,
      duplicate: false,
      url: `https://site-${index + 1}.example/`,
    }));
    const calls = [];
    const tabs = [];
    const result = requestOpenUrls(entries, (url, target) => {
      calls.push([url, target]);
      const tab = { opener: "original" };
      tabs.push(tab);
      return tab;
    });
    assert.equal(result.requestedCount, count);
    assert.equal(result.acceptedUrls.length, count);
    assert.equal(result.blockedUrls.length, 0);
    assert.equal(calls.length, count);
    assert.ok(calls.every(([, target]) => target === "_blank"));
    assert.ok(tabs.every((tab) => tab.opener === null));
  }
});

test("bulk URL opening reports popup blocks and never requests invalid or duplicate entries", () => {
  const entries = [
    { valid: true, duplicate: false, url: "https://allowed.example/one" },
    { valid: true, duplicate: false, url: "https://allowed.example/two" },
    { valid: false, duplicate: false, url: "javascript:alert(1)" },
    { valid: true, duplicate: false, url: "https://allowed.example/one" },
  ];
  const calls = [];
  const result = requestOpenUrls(entries, (url) => {
    calls.push(url);
    return calls.length === 1 ? { opener: "original" } : null;
  });
  assert.equal(result.requestedCount, 2);
  assert.deepEqual(result.acceptedUrls, ["https://allowed.example/one"]);
  assert.deepEqual(result.blockedUrls, ["https://allowed.example/two"]);
  assert.deepEqual(calls, ["https://allowed.example/one", "https://allowed.example/two"]);
});

test("bulk URL opening catches a browser error and does not stop later requests", () => {
  const entries = [
    { valid: true, duplicate: false, url: "https://first.example/" },
    { valid: true, duplicate: false, url: "https://second.example/" },
  ];
  let calls = 0;
  const result = requestOpenUrls(entries, () => {
    calls += 1;
    if (calls === 1) throw new Error("popup blocked");
    return { opener: null };
  });
  assert.equal(result.requestedCount, 2);
  assert.deepEqual(result.blockedUrls, ["https://first.example/"]);
  assert.deepEqual(result.acceptedUrls, ["https://second.example/"]);
});
