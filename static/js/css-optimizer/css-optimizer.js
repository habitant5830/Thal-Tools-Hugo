(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const elements = {
    input: $("cssInput"),
    output: $("cssOutput"),
    file: $("cssFileInput"),
    mode: $("cssMode"),
    process: $("cssProcessButton"),
    status: $("cssStatus"),
    statistics: $("cssStatistics"),
    originalSize: $("cssOriginalSize"),
    processedSize: $("cssProcessedSize"),
    saved: $("cssSpaceSaved"),
    reduction: $("cssReduction"),
    indent: $("cssIndentSize"),
    filename: $("cssFilename"),
  };

  const required = [
    elements.input,
    elements.output,
    elements.file,
    elements.mode,
    elements.process,
    elements.status,
  ];

  if (required.some((element) => !element)) {
    console.error("CSS Optimizer: Required interface elements are missing.");
    return;
  }

  const parser = window.csstree;

  if (!parser || typeof parser.parse !== "function") {
    elements.status.textContent =
      "CSS parser unavailable. Please reload the page.";
    elements.status.className = "css-status error";
    return;
  }

  const getOption = (id) => {
    const element = $(id);
    return element ? element.checked : false;
  };

  const byteSize = (text) => new Blob([text]).size;

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(2)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  function setStatus(message, type = "success") {
    elements.status.textContent = message;
    elements.status.className = `css-status ${type}`;
  }

  function parseCSS(source) {
    const errors = [];
    const rawNodes = [];
    const comments = [];

    const ast = parser.parse(source, {
      parseCustomProperty: true,
      onComment(value, loc) {
        comments.push({ value, loc });
      },
      positions: true,

      onParseError(error) {
        errors.push({
          message: error.formattedMessage || error.message,
          line: error.line || null,
          column: error.column || null,
        });
      },
    });

    parser.walk(ast, (node) => {
      if (node.type === "Raw") {
        rawNodes.push(node);
      }
    });

    return { ast, errors, rawNodes, comments };
  }

  function restoreComments(ast, comments) {
    if (!comments.length) return;

    const containers = [];
    const existingCommentOffsets = new Set();

    parser.walk(ast, (node) => {
      if (node.type === "Comment" && node.loc && node.loc.start) {
        existingCommentOffsets.add(node.loc.start.offset);
      }

      if (
        node.children &&
        typeof node.children.forEach === "function" &&
        node.loc &&
        node.loc.start &&
        node.loc.end
      ) {
        const entries = [];

        node.children.forEach((child, item) => {
          entries.push({ child, item });
        });

        containers.push({
          list: node.children,
          entries,
          start: node.loc.start.offset,
          end: node.loc.end.offset,
          span: node.loc.end.offset - node.loc.start.offset,
        });
      }
    });

    const orderedContainers = containers.sort((a, b) => a.span - b.span);

    let restored = 0;
    const unplaced = [];

    for (const comment of comments) {
      const start = comment.loc?.start?.offset;
      const end = comment.loc?.end?.offset;

      if (start == null || end == null) {
        unplaced.push(comment);
        continue;
      }

      // CSSTree already retains important /*! ... */ comments.
      if (existingCommentOffsets.has(start)) {
        continue;
      }

      const container = orderedContainers.find((candidate) => {
        if (start < candidate.start || end > candidate.end) {
          return false;
        }

        // A comment inside a child belongs to a deeper list.
        return !candidate.entries.some(({ child }) => {
          const childStart = child.loc?.start?.offset;
          const childEnd = child.loc?.end?.offset;

          return (
            childStart != null &&
            childEnd != null &&
            start >= childStart &&
            end <= childEnd
          );
        });
      });

      if (!container) {
        unplaced.push(comment);
        continue;
      }

      const nextEntry = container.entries.find(({ child }) => {
        const childStart = child.loc?.start?.offset;
        return childStart != null && childStart >= start;
      });

      const commentNode = {
        type: "Comment",
        loc: comment.loc,
        value: comment.value,
      };

      container.list.insertData(commentNode, nextEntry ? nextEntry.item : null);

      existingCommentOffsets.add(start);
      restored++;
    }

    if (unplaced.length) {
      throw new Error(
        `Could not safely preserve ${unplaced.length} CSS comment(s). No output was generated to avoid losing comments.`,
      );
    }

    return restored;
  }

  // Format CSS without altering its declarations or selector content.
  // This scanner respects strings, escapes, comments and nested parentheses.

  function formatCSS(source, indentSize = 4) {
    const indentUnit = " ".repeat(indentSize);

    let result = "";
    let depth = 0;
    let parens = 0;
    let brackets = 0;
    let quote = null;
    let escaped = false;
    let comment = false;
    let lineComment = false;
    let pendingSpace = false;

    const trim = () => {
      result = result.replace(/[ \t]+$/, "");
    };

    const newline = () => {
      trim();

      if (result && !result.endsWith("\n")) {
        result += "\n";
      }
    };

    const indentation = () => {
      if (!result || result.endsWith("\n")) {
        result += indentUnit.repeat(Math.max(0, depth));
      }
    };

    for (let i = 0; i < source.length; i++) {
      const char = source[i];
      const next = source[i + 1];

      if (comment) {
        result += char;

        if (char === "*" && next === "/") {
          result += "/";
          i++;
          comment = false;
          pendingSpace = true;
        }

        continue;
      }

      if (lineComment) {
        result += char;

        if (char === "\n") {
          lineComment = false;
          newline();
        }

        continue;
      }

      if (quote) {
        indentation();

        if (pendingSpace) {
          result += " ";
          pendingSpace = false;
        }

        result += char;

        if (escaped) {
          escaped = false;
        } else if (char === "\\") {
          escaped = true;
        } else if (char === quote) {
          quote = null;
        }

        continue;
      }

      if (char === "/" && next === "*") {
        indentation();

        if (pendingSpace && result && !result.endsWith("\n")) {
          result += " ";
        }

        pendingSpace = false;
        result += "/*";
        i++;
        comment = true;
        continue;
      }

      if (char === "'" || char === '"') {
        indentation();

        if (pendingSpace) {
          result += " ";
          pendingSpace = false;
        }

        quote = char;
        result += char;
        continue;
      }

      if (char === "(") parens++;
      if (char === ")") parens = Math.max(0, parens - 1);
      if (char === "[") brackets++;
      if (char === "]") brackets = Math.max(0, brackets - 1);

      if (parens === 0 && brackets === 0) {
        if (char === "{") {
          trim();
          result += " {\n";
          depth++;
          pendingSpace = false;
          continue;
        }

        if (char === "}") {
          trim();
          newline();
          depth = Math.max(0, depth - 1);
          indentation();
          result += "}\n";
          pendingSpace = false;
          continue;
        }

        if (char === ";") {
          trim();
          result += ";\n";
          pendingSpace = false;
          continue;
        }
      }

      if (/\s/.test(char)) {
        pendingSpace = true;
        continue;
      }

      indentation();

      if (pendingSpace && result && !result.endsWith("\n")) {
        result += " ";
      }

      pendingSpace = false;
      result += char;
    }

    return result.trim() + "\n";
  }

  // Organize top-level global rules without crossing comments or at-rules.
  function organizeGlobalRules(ast) {
    const list = ast.children;

    if (!list) return 0;

    const entries = [];

    list.forEach((node, item) => {
      entries.push({ node, item });
    });

    const getRulePriority = (node) => {
      const selector = parser
        .generate(node.prelude)
        .replace(/\s*,\s*/g, ",")
        .trim();

      if (selector === ":root") return 0;

      if (
        [
          "*",
          "*::before",
          "*::after",
          "*::before,*::after",
          "*,*::before,*::after",
        ].includes(selector)
      ) {
        return 1;
      }

      if (["html", "body", "html,body", "body,html"].includes(selector)) {
        return 2;
      }

      return 3;
    };

    const orderedNodes = [];
    let moved = 0;
    let index = 0;

    while (index < entries.length) {
      const entry = entries[index];

      // Only group top-level rules and whitespace.
      // Comments and at-rules remain fixed boundaries.
      if (entry.node.type !== "Rule" && entry.node.type !== "WhiteSpace") {
        orderedNodes.push(entry.node);
        index++;
        continue;
      }

      const segment = [];

      while (
        index < entries.length &&
        ["Rule", "WhiteSpace"].includes(entries[index].node.type)
      ) {
        segment.push(entries[index].node);
        index++;
      }

      const originalRules = segment.filter((node) => node.type === "Rule");

      const sortedRules = originalRules
        .map((node, position) => ({
          node,
          position,
          priority: getRulePriority(node),
        }))
        .sort((a, b) => a.priority - b.priority);

      sortedRules.forEach((entry, position) => {
        if (entry.position !== position) {
          moved++;
        }
      });

      let ruleIndex = 0;

      segment.forEach((node) => {
        orderedNodes.push(
          node.type === "Rule" ? sortedRules[ruleIndex++].node : node,
        );
      });
    }

    if (moved === 0) return 0;

    // Rebuild the top-level list in the new order.
    entries.forEach(({ item }) => {
      list.remove(item);
    });

    orderedNodes.forEach((node) => {
      list.appendData(node);
    });

    return moved;
  }

  function removeDuplicateDeclarations(ast) {
    let removed = 0;

    parser.walk(ast, (node, item, list) => {
      if (node.type !== "Declaration" || !item || !list) {
        return;
      }

      // Find the preceding meaningful node.
      let previousItem = item.prev;

      while (
        previousItem &&
        ["WhiteSpace", "Comment"].includes(previousItem.data.type)
      ) {
        previousItem = previousItem.prev;
      }

      if (!previousItem || previousItem.data.type !== "Declaration") {
        return;
      }

      const previous = previousItem.data;

      const currentProperty = node.property.startsWith("--")
        ? node.property
        : node.property.toLowerCase();

      const previousProperty = previous.property.startsWith("--")
        ? previous.property
        : previous.property.toLowerCase();

      const identical =
        currentProperty === previousProperty &&
        parser.generate(node.value) === parser.generate(previous.value) &&
        Boolean(node.important) === Boolean(previous.important);

      if (identical) {
        list.remove(item);
        removed++;
      }
    });

    return removed;
  }

  // Merge adjacent rules with identical selectors.
  // Preserve declaration order and do not cross comments or other rules.
  function mergeIdenticalSelectors(ast) {
    const lists = new Map();

    parser.walk(ast, (node, item, list) => {
      if (!item || !list) return;

      if (!lists.has(list)) {
        lists.set(list, []);
      }

      lists.get(list).push({ node, item });
    });

    let merged = 0;

    for (const [list, entries] of lists) {
      let index = 0;

      while (index < entries.length - 1) {
        const current = entries[index];
        const next = entries[index + 1];

        if (
          current.node.type !== "Rule" ||
          next.node.type !== "Rule" ||
          !current.node.prelude ||
          !next.node.prelude ||
          !current.node.block?.children ||
          !next.node.block?.children
        ) {
          index++;
          continue;
        }

        const currentSelector = parser.generate(current.node.prelude).trim();
        const nextSelector = parser.generate(next.node.prelude).trim();

        if (currentSelector !== nextSelector) {
          index++;
          continue;
        }

        // Append declarations and other block contents in source order.
        const additions = [];

        next.node.block.children.forEach((child) => {
          additions.push(parser.clone(child));
        });

        additions.forEach((child) => {
          current.node.block.children.appendData(child);
        });

        // Remove the redundant rule.
        list.remove(next.item);
        entries.splice(index + 1, 1);
        merged++;
      }
    }

    return merged;
  }

  // Combine adjacent rules with identical declaration blocks.
  // Declaration order, values and !important status must match exactly.
  function combineIdenticalDeclarationBlocks(ast) {
    const lists = new Map();

    // Collect sibling nodes and their list items before modifying the AST.
    parser.walk(ast, (node, item, list) => {
      if (!item || !list) return;

      if (!lists.has(list)) {
        lists.set(list, []);
      }

      lists.get(list).push({ node, item });
    });

    let combined = 0;

    for (const [list, entries] of lists) {
      let index = 0;

      while (index < entries.length - 1) {
        const current = entries[index];
        const next = entries[index + 1];

        if (
          current.node.type !== "Rule" ||
          next.node.type !== "Rule" ||
          !current.node.prelude?.children ||
          !next.node.prelude?.children ||
          !current.node.block ||
          !next.node.block
        ) {
          index++;
          continue;
        }

        const currentBlock = parser.generate(current.node.block);
        const nextBlock = parser.generate(next.node.block);

        if (currentBlock !== nextBlock) {
          index++;
          continue;
        }

        // Append cloned selectors to the first rule.
        next.node.prelude.children.forEach((selector) => {
          current.node.prelude.children.appendData(parser.clone(selector));
        });

        // Remove the now-redundant adjacent rule.
        list.remove(next.item);
        entries.splice(index + 1, 1);
        combined++;
      }
    }

    return combined;
  }

  function removeEmptyRules(ast) {
    let removed = 0;

    parser.walk(ast, (node, item, list) => {
      if (
        node.type !== "Rule" ||
        !item ||
        !list ||
        !node.block ||
        !node.block.children
      ) {
        return;
      }

      const meaningfulNodes = [];

      node.block.children.forEach((child) => {
        meaningfulNodes.push(child);
      });

      if (meaningfulNodes.length === 0) {
        list.remove(item);
        removed++;
      }
    });

    return removed;
  }

  function updateStatistics(original, processed) {
    const before = byteSize(original);
    const after = byteSize(processed);
    const saved = before - after;

    elements.originalSize.textContent = formatSize(before);
    elements.processedSize.textContent = formatSize(after);
    elements.saved.textContent = formatSize(Math.abs(saved));
    elements.reduction.textContent = `${before ? ((saved / before) * 100).toFixed(2) : 0}%`;

    if (elements.statistics) {
      elements.statistics.hidden = false;
    }
  }

  function preserveCommentLineBreaks(css, source, comments) {
    const sourceComments = comments
      .map(({ loc }) => {
        const start = loc?.start?.offset;
        const end = loc?.end?.offset;

        if (start == null || end == null) return null;

        const lineStart = source.lastIndexOf("\n", start - 1) + 1;
        const nextLine = source.indexOf("\n", end);
        const lineEnd = nextLine === -1 ? source.length : nextLine;

        const before = source.slice(lineStart, start);
        const after = source.slice(end, lineEnd);

        return {
          raw: source.slice(start, end),
          standalone: !before.trim() && !after.trim(),
        };
      })
      .filter(Boolean);

    let output = "";
    let commentIndex = 0;
    let quote = null;
    let escaped = false;

    for (let i = 0; i < css.length; i++) {
      const char = css[i];
      const next = css[i + 1];

      if (quote) {
        output += char;

        if (escaped) {
          escaped = false;
        } else if (char === "\\") {
          escaped = true;
        } else if (char === quote) {
          quote = null;
        }

        continue;
      }

      if (char === '"' || char === "'") {
        quote = char;
        output += char;
        continue;
      }

      if (char === "/" && next === "*") {
        const end = css.indexOf("*/", i + 2);

        if (end === -1) {
          output += css.slice(i);
          break;
        }

        const token = css.slice(i, end + 2);
        const original = sourceComments[commentIndex++];

        if (original?.standalone) {
          if (output && !output.endsWith("\n")) {
            output += "\n";
          }

          output += token;

          if (css[end + 2] && css[end + 2] !== "\n") {
            output += "\n";
          }
        } else {
          output += token;
        }

        i = end + 1;
        continue;
      }

      output += char;
    }

    return output;
  }

  async function formatWithPrettier(source) {
    if (
      typeof prettier === "undefined" ||
      typeof prettierPlugins === "undefined" ||
      !prettierPlugins.postcss
    ) {
      throw new Error("Prettier or its PostCSS plugin failed to load.");
    }

    return await prettier.format(source, {
      parser: "css",
      plugins: [prettierPlugins.postcss],
      tabWidth: Number(elements.indent.value) || 4,
      useTabs: false,
      printWidth: 80,
    });
  }

  function analyzeCSS(ast, htmlSource = "") {
    const selectorCounts = new Map();
    const duplicateDeclarations = [];
    const identicalRuleBlocks = [];
    const ruleSignatures = new Map();
    const emptyRules = [];
    const unusedSelectors = [];

    const ruleContexts = new Map();

    function collectRuleContexts(node, context = []) {
      if (!node || typeof node !== "object") return;

      let currentContext = context;

      if (node.type === "Atrule") {
        const prelude = node.prelude
          ? parser.generate(node.prelude).trim()
          : "";

        currentContext = [...context, `@${node.name} ${prelude}`.trim()];
      }

      if (node.type === "Rule") {
        ruleContexts.set(node, currentContext.join(" > "));
      }

      if (node.children?.forEach) {
        node.children.forEach((child) =>
          collectRuleContexts(child, currentContext),
        );
      }

      if (node.block?.children) {
        node.block.children.forEach((child) =>
          collectRuleContexts(child, currentContext),
        );
      }
    }

    collectRuleContexts(ast);

    const hasHTML = Boolean(htmlSource.trim());
    const htmlDocument = hasHTML
      ? new DOMParser().parseFromString(htmlSource, "text/html")
      : null;

    parser.walk(ast, (node) => {
      if (node.type !== "Rule" || !node.prelude) return;

      const selector = parser.generate(node.prelude).trim();

      const ruleDeclarations = [];

      if (node.block?.children) {
        node.block.children.forEach((child) => {
          if (child.type !== "Declaration") return;

          ruleDeclarations.push({
            property: child.property.startsWith("--")
              ? child.property
              : child.property.toLowerCase(),
            value: parser.generate(child.value),
            important: Boolean(child.important),
          });
        });
      }

      if (ruleDeclarations.length) {
        const signature = JSON.stringify(ruleDeclarations);
        const context = ruleContexts.get(node) || "";
        const key = `${context}::${selector}::${signature}`;

        if (ruleSignatures.has(key)) {
          identicalRuleBlocks.push(selector);
        } else {
          ruleSignatures.set(key, true);
        }
      }

      // Count individual selectors, not entire selector lists.
      if (node.prelude.children) {
        node.prelude.children.forEach((item) => {
          const value = parser.generate(item).trim();
          if (!value) return;

          selectorCounts.set(value, (selectorCounts.get(value) || 0) + 1);

          // Avoid unreliable checks involving pseudo-classes,
          // pseudo-elements, and CSS nesting.
          if (hasHTML && !value.includes(":") && !value.includes("&")) {
            try {
              if (!htmlDocument.querySelector(value)) {
                unusedSelectors.push(value);
              }
            } catch {
              // Unsupported selectors are not classified as unused.
            }
          }
        });
      }

      if (!node.block?.children) return;

      const declarations = new Map();
      let meaningfulNodes = 0;

      node.block.children.forEach((child) => {
        if (["WhiteSpace", "Comment"].includes(child.type)) {
          return;
        }

        meaningfulNodes++;

        if (child.type !== "Declaration") return;

        const property = child.property.startsWith("--")
          ? child.property
          : child.property.toLowerCase();

        const value = parser.generate(child.value);
        const key = JSON.stringify([property, value, Boolean(child.important)]);

        if (declarations.has(key)) {
          duplicateDeclarations.push(
            `${selector}: ${property}: ${value}${child.important ? " !important" : ""}`,
          );
        } else {
          declarations.set(key, true);
        }
      });

      if (meaningfulNodes === 0) {
        emptyRules.push(selector);
      }
    });

    const duplicateSelectors = [];

    selectorCounts.forEach((count, selector) => {
      if (count > 1) {
        duplicateSelectors.push(`${selector} (${count} occurrences)`);
      }
    });

    return {
      hasHTML,
      duplicateSelectors,
      identicalRuleBlocks,
      duplicateDeclarations,
      emptyRules,
      unusedSelectors: [...new Set(unusedSelectors)],
    };
  }

  function renderDebloatResults(report) {
    const results = $("cssDebloatResults");
    const summary = $("cssDebloatSummary");
    const findings = $("cssDebloatFindings");

    if (!results || !summary || !findings) return;

    summary.replaceChildren();
    findings.replaceChildren();

    const metrics = [
      ["Duplicate selectors", report.duplicateSelectors.length],
      ["Identical rule blocks", report.identicalRuleBlocks.length],
      ["Repeated declarations", report.duplicateDeclarations.length],
      ["Empty rules", report.emptyRules.length],
      [
        "Potentially unused",
        report.hasHTML ? report.unusedSelectors.length : "—",
      ],
    ];

    metrics.forEach(([label, value]) => {
      const card = document.createElement("div");
      const number = document.createElement("strong");
      const caption = document.createElement("span");

      number.textContent = value;
      caption.textContent = label;

      card.append(number, caption);
      summary.append(card);
    });

    const sections = [
      {
        title: "Duplicate selectors",
        items: report.duplicateSelectors,
        note: "Repeated selectors may be intentional, particularly across media queries or cascade layers.",
      },
      {
        title: "Identical rule blocks",
        items: report.identicalRuleBlocks,
        note: "These rules have the same selector and identical declarations in the same order. Check their context before removing either rule.",
      },
      {
        title: "Repeated declarations",
        items: report.duplicateDeclarations,
        note: "Only identical property, value, and !important combinations within the same rule are reported.",
      },
      {
        title: "Empty rules",
        items: report.emptyRules,
        note: "These rules contain no meaningful declarations or nested rules.",
      },
      {
        title: "Potentially unused selectors",
        items: report.unusedSelectors,
        note: report.hasHTML
          ? "Not found in the supplied HTML. Other pages, JavaScript, and dynamic states may still use them."
          : "Supply HTML to enable this analysis.",
      },
    ];

    sections.forEach((section) => {
      const container = document.createElement("div");
      container.className = "css-debloat-finding";

      const heading = document.createElement("h3");
      heading.textContent = `${section.title} (${section.items.length})`;

      const note = document.createElement("p");
      note.textContent = section.note;

      container.append(heading, note);

      if (section.items.length) {
        const list = document.createElement("ul");

        section.items.forEach((item) => {
          const entry = document.createElement("li");
          const code = document.createElement("code");

          code.textContent = item;
          entry.append(code);
          list.append(entry);
        });

        container.append(list);
      } else {
        const empty = document.createElement("p");
        empty.textContent = "No findings in this category.";
        container.append(empty);
      }

      findings.append(container);
    });

    results.hidden = false;
  }

  async function processCSS() {
    const source = elements.input.value;

    if (!source.trim()) {
      setStatus("Please enter or upload CSS first.", "error");
      return;
    }

    const mode = elements.mode.value;

    try {
      const { ast, errors, rawNodes, comments } = parseCSS(source);

      if (errors.length || rawNodes.length) {
        const details = errors.length
          ? errors.map((error) => error.message).join(" | ")
          : `${rawNodes.length} unparsed CSS fragment(s) detected.`;

        setStatus(
          `CSS contains syntax issues. Processing stopped to protect your source. ${details}`,
          "error",
        );

        return;
      }

      if (mode === "debloat") {
        const htmlSource = $("cssHtmlInput")?.value || "";

        const report = analyzeCSS(ast, htmlSource);

        renderDebloatResults(report);

        const total =
          report.duplicateSelectors.length +
          report.identicalRuleBlocks.length +
          report.duplicateDeclarations.length +
          report.emptyRules.length +
          report.unusedSelectors.length;

        setStatus(
          total
            ? `Analysis completed. Found ${total} potential issue(s). Review the report below.`
            : "Analysis completed. No potential issues detected.",
          "success",
        );

        elements.statistics.hidden = true;

        return;
      }

      // Restore comments before applying CSS transformations.
      let restoredComments = 0;

      if (mode !== "format" && getOption("preserveComments")) {
        restoredComments = restoreComments(ast, comments);
      }

      let output = "";
      let removedDeclarations = 0;
      let removedRules = 0;
      let combinedRules = 0;
      let mergedRules = 0;
      let organizedRules = 0;

      if (mode === "format") {
        output = await formatWithPrettier(source);
      } else {
        if (mode === "optimize") {
          if (getOption("removeDuplicates")) {
            removedDeclarations = removeDuplicateDeclarations(ast);
          }

          if (getOption("mergeSelectors")) {
            mergedRules = mergeIdenticalSelectors(ast);
          }

          if (getOption("removeEmptyRules")) {
            removedRules = removeEmptyRules(ast);
          }

          if (getOption("combineSelectors")) {
            combinedRules = combineIdenticalDeclarationBlocks(ast);
          }
        }

        if (mode === "organize") {
          organizedRules = organizeGlobalRules(ast);
        }

        const optimizedCSS = parser.generate(ast);

        const formattingCSS =
          mode === "optimize" && getOption("preserveComments")
            ? preserveCommentLineBreaks(optimizedCSS, source, comments)
            : optimizedCSS;

        output =
          mode === "optimize" || mode === "organize"
            ? await formatWithPrettier(formattingCSS)
            : optimizedCSS;
      }

      elements.output.value = output;
      updateStatistics(source, output);

      const summary = [];

      if (mode === "format") {
        summary.push("CSS formatted successfully.");
      } else if (mode === "minify") {
        summary.push("CSS minified successfully.");
      } else if (mode === "organize") {
        summary.push("CSS organized successfully.");
      } else {
        summary.push("CSS optimization completed.");
      }

      if (organizedRules) {
        summary.push(
          `${organizedRules} global rule(s) moved into their preferred positions.`,
        );
      }

      if (removedDeclarations) {
        summary.push(
          `${removedDeclarations} duplicate declaration(s) removed.`,
        );
      }

      if (removedRules) {
        summary.push(`${removedRules} empty rule(s) removed.`);
      }

      if (mergedRules) {
        summary.push(`${mergedRules} rule(s) merged.`);
      }

      if (combinedRules) {
        summary.push(`${combinedRules} rule(s) combined.`);
      }

      if (rawNodes.length === 0) {
        summary.push("No unparsed CSS fragments detected.");
      }

      setStatus(summary.join(" "), "success");
      updateExportButtons();
    } catch (error) {
      console.error("CSS Optimizer:", error);
      setStatus(`Unable to process CSS: ${error.message}`, "error");
    }
  }

  function updateExportButtons() {
    const hasOutput = Boolean(elements.output.value);

    ["cssCopyButton", "cssSwapButton", "cssDownloadButton"].forEach((id) => {
      const button = $(id);

      if (button) {
        button.disabled = !hasOutput;
      }
    });
  }

  // Interface events

  elements.process.addEventListener("click", processCSS);

  function updateModeOptions() {
    const mode = elements.mode.value;

    const optimizationOptions = $("cssOptimizationOptions");
    const formatOptions = $("cssFormatOptions");
    const commentOptions = $("cssCommentOptions");

    if (optimizationOptions) {
      optimizationOptions.hidden = mode !== "optimize";
    }

    if (formatOptions) {
      formatOptions.hidden = mode !== "format";
    }

    if (commentOptions) {
      commentOptions.hidden = mode === "format" || mode === "debloat";
    }

    const debloatOptions = $("cssDebloatOptions");

    if (debloatOptions) {
      debloatOptions.hidden = mode !== "debloat";
    }

    if (mode !== "debloat") {
      const results = $("cssDebloatResults");

      if (results) {
        results.hidden = true;
      }
    }

    elements.process.textContent =
      mode === "format"
        ? "Format CSS"
        : mode === "organize"
          ? "Organize CSS"
          : mode === "minify"
            ? "Minify CSS"
            : mode === "debloat"
              ? "Analyze CSS"
              : "Optimize CSS";
  }

  elements.mode.addEventListener("change", updateModeOptions);

  updateModeOptions();

  elements.file.addEventListener("change", async () => {
    const file = elements.file.files[0];

    if (!file) return;

    try {
      elements.input.value = await file.text();

      if (elements.filename) {
        elements.filename.value =
          file.name.replace(/\.css$/i, "") + "-optimized.css";
      }

      setStatus(`Loaded ${file.name} successfully.`);
    } catch {
      setStatus("Unable to read the selected file.", "error");
    }

    elements.file.value = "";
  });

  const pasteButton = $("cssPasteButton");

  if (pasteButton) {
    pasteButton.addEventListener("click", async () => {
      try {
        elements.input.value = await navigator.clipboard.readText();
        setStatus("CSS pasted successfully.");
      } catch {
        setStatus(
          "Clipboard access unavailable. Paste your CSS manually.",
          "error",
        );
      }
    });
  }

  const clearButton = $("cssClearButton");

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      elements.input.value = "";
      elements.output.value = "";

      if (elements.statistics) {
        elements.statistics.hidden = true;
      }

      updateExportButtons();
      setStatus("Input and output cleared.");
    });
  }

  const copyButton = $("cssCopyButton");

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(elements.output.value);
        setStatus("Optimized CSS copied to clipboard.");
      } catch {
        setStatus("Unable to copy CSS.", "error");
      }
    });
  }

  const swapButton = $("cssSwapButton");

  if (swapButton) {
    swapButton.addEventListener("click", () => {
      elements.input.value = elements.output.value;
      setStatus("Processed CSS moved to input.");
    });
  }

  const downloadButton = $("cssDownloadButton");

  if (downloadButton) {
    downloadButton.addEventListener("click", () => {
      const blob = new Blob([elements.output.value], {
        type: "text/css;charset=utf-8",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = (
        elements.filename?.value.trim() || "optimized.css"
      ).replace(/[\\/:*?"<>|]/g, "_");

      link.click();

      URL.revokeObjectURL(url);

      setStatus("CSS download started.");
    });
  }

  // Initial interface state

  updateExportButtons();

  elements.mode.dispatchEvent(new Event("change"));

  console.info("Thal CSS Optimizer initialized.");
})();
