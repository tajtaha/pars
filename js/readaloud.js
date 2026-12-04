const skippedSpeechContent = "button, input, select, textarea, nav, [aria-hidden='true'], [hidden], [role='status'], [role='alert'], .page-engagement, .read-aloud-tools, script, style";
const textBlocks = "h1, h2, h3, h4, h5, h6, p, li, blockquote, figcaption";
let fallbackRange = null;

export function supportsSpeechSynthesis() {
  return typeof window !== "undefined"
    && "speechSynthesis" in window
    && "SpeechSynthesisUtterance" in window;
}

export function findSpeechVoice(voices, language) {
  const prefix = language === "fa" ? "fa" : "en";
  return voices.find((voice) => voice.lang.toLowerCase().replace(/_/g, "-").startsWith(`${prefix}-`))
    || voices.find((voice) => voice.lang.toLowerCase() === prefix)
    || null;
}

function isSkipped(element) {
  return Boolean(element?.closest?.(skippedSpeechContent));
}

function splitSentences(value, locale) {
  const parts = [];
  if ("Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: "sentence" });
    for (const item of segmenter.segment(value)) {
      parts.push({ text: item.segment, start: item.index, end: item.index + item.segment.length });
    }
  } else {
    const punctuation = /[.!?؟۔\n]/u;
    let start = 0;
    for (let index = 0; index < value.length; index += 1) {
      if (!punctuation.test(value[index])) continue;
      let end = index + 1;
      while (end < value.length && /[.!?؟۔\n]/u.test(value[end])) end += 1;
      parts.push({ text: value.slice(start, end), start, end });
      start = end;
      index = end - 1;
    }
    if (start < value.length) parts.push({ text: value.slice(start), start, end: value.length });
  }

  return parts.map((part) => {
    const leading = part.text.length - part.text.trimStart().length;
    const trimmed = part.text.trim();
    return trimmed
      ? { text: trimmed, start: part.start + leading, end: part.start + leading + trimmed.length }
      : null;
  }).filter(Boolean);
}

function createRange(nodes, start, end) {
  const first = nodes.find((node) => node.end > start);
  const last = [...nodes].reverse().find((node) => node.start < end);
  if (!first || !last) return null;
  const range = document.createRange();
  range.setStart(first.node, Math.max(0, start - first.start));
  range.setEnd(last.node, Math.min(last.node.textContent.length, end - last.start));
  return range;
}

function collectBlockSegments(block, locale) {
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.textContent.trim() && !isSkipped(node.parentElement)
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  let text = "";
  let current;
  while ((current = walker.nextNode())) {
    const value = current.textContent;
    nodes.push({ node: current, start: text.length, end: text.length + value.length });
    text += value;
  }
  if (!text.trim()) return [];
  return splitSentences(text, locale).map((part) => ({
    text: part.text,
    range: createRange(nodes, part.start, part.end)
  })).filter((part) => part.range);
}

export function getMainContentSegments(root, language) {
  if (!root) return [];
  const blocks = [...root.querySelectorAll(textBlocks)]
    .filter((block) => !isSkipped(block) && !block.querySelector(textBlocks));
  const targets = blocks.length ? blocks : [root];
  return targets.flatMap((block) => collectBlockSegments(block, language === "fa" ? "fa-IR" : "en-US"));
}

export function highlightSpeechRange(range) {
  clearSpeechHighlight();
  if (window.CSS?.highlights && typeof window.Highlight === "function") {
    window.CSS.highlights.set("pars-read-aloud", new window.Highlight(range));
    return "highlight";
  }
  const selection = window.getSelection();
  if (selection) {
    selection.removeAllRanges();
    selection.addRange(range);
    fallbackRange = range;
    return "selection";
  }
  return "";
}

export function clearSpeechHighlight() {
  if (window.CSS?.highlights) window.CSS.highlights.delete("pars-read-aloud");
  const selection = window.getSelection();
  if (fallbackRange && selection?.rangeCount) {
    const activeRange = selection.getRangeAt(0);
    const matchesHighlight = activeRange.startContainer === fallbackRange.startContainer
      && activeRange.startOffset === fallbackRange.startOffset
      && activeRange.endContainer === fallbackRange.endContainer
      && activeRange.endOffset === fallbackRange.endOffset;
    if (matchesHighlight) selection.removeAllRanges();
  }
  fallbackRange = null;
}
