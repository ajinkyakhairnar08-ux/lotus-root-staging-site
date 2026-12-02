// Extracts content from an existing TSX page: named array/object constants and the
// ordered text of its JSX (headings, paragraphs, list items), skipping .map() bodies.
// Usage: node scripts/bmx/extract-tsx.cjs <file.tsx> <out.json>
const ts = require("typescript");
const fs = require("fs");

const [, , file, out] = process.argv;
const src = fs.readFileSync(file, "utf8");
const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

function lit(node) {
  switch (node.kind) {
    case ts.SyntaxKind.StringLiteral:
    case ts.SyntaxKind.NoSubstitutionTemplateLiteral:
      return node.text;
    case ts.SyntaxKind.NumericLiteral:
      return Number(node.text);
    case ts.SyntaxKind.TrueKeyword:
      return true;
    case ts.SyntaxKind.FalseKeyword:
      return false;
    case ts.SyntaxKind.ArrayLiteralExpression:
      return node.elements.map(lit);
    case ts.SyntaxKind.ObjectLiteralExpression: {
      const o = {};
      for (const p of node.properties) {
        if (p.kind === ts.SyntaxKind.PropertyAssignment) o[p.name.getText(sf).replace(/^["']|["']$/g, "")] = lit(p.initializer);
      }
      return o;
    }
    case ts.SyntaxKind.Identifier:
      return "#" + node.text; // e.g. an icon component
    case ts.SyntaxKind.TemplateExpression:
      return node.getText(sf);
    case ts.SyntaxKind.AsExpression:
    case ts.SyntaxKind.ParenthesizedExpression:
      return lit(node.expression);
    default:
      return "?" + node.getText(sf).slice(0, 60);
  }
}

const consts = {};
(function walk(n) {
  if (ts.isVariableDeclaration(n) && n.initializer && ts.isIdentifier(n.name)) {
    const k = n.initializer.kind;
    if (k === ts.SyntaxKind.ArrayLiteralExpression || k === ts.SyntaxKind.ObjectLiteralExpression) {
      consts[n.name.text] = lit(n.initializer);
    }
  }
  ts.forEachChild(n, walk);
})(sf);

const jsx = [];
const TAGS = new Set(["h1", "h2", "h3", "h4", "p", "li", "span", "a", "Link", "button", "strong", "blockquote", "section", "summary"]);
function text(n) {
  let t = "";
  (function w(x) {
    if (ts.isJsxText(x)) t += x.text;
    else if (ts.isJsxExpression(x)) {
      if (x.expression && ts.isStringLiteral(x.expression)) t += x.expression.text;
      else if (x.expression && ts.isNoSubstitutionTemplateLiteral(x.expression)) t += x.expression.text;
      else if (x.expression) t += "{" + x.expression.getText(sf).slice(0, 40) + "}";
    } else ts.forEachChild(x, w);
  })(n);
  return t.replace(/\s+/g, " ").trim();
}
function inMap(n) {
  for (let p = n.parent; p; p = p.parent) {
    if (ts.isCallExpression(p) && p.expression.getText(sf).endsWith(".map")) return true;
  }
  return false;
}
(function walk(n) {
  if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === "map" && !inMap(n)) {
    let obj = n.expression.expression;
    while (ts.isParenthesizedExpression(obj)) obj = obj.expression;
    if (ts.isArrayLiteralExpression(obj)) jsx.push({ tag: "data", value: lit(obj) });
    else if (ts.isIdentifier(obj)) jsx.push({ tag: "map", name: obj.text });
    else if (ts.isCallExpression(obj) && ts.isPropertyAccessExpression(obj.expression) && ts.isIdentifier(obj.expression.expression)) {
      jsx.push({ tag: "map", name: obj.expression.expression.text, slice: obj.arguments.map((a) => a.getText(sf)) });
    }
  }
  if (ts.isJsxElement(n)) {
    const tag = n.openingElement.tagName.getText(sf);
    if (["h1", "h2", "h3", "h4", "p", "li", "blockquote", "summary"].includes(tag) && !inMap(n)) {
      const t = text(n);
      if (t) jsx.push({ tag, text: t });
    } else if (tag === "section") {
      jsx.push({ tag: "section", text: "" });
    } else if ((tag === "a" || tag === "Link" || tag === "button") && !inMap(n)) {
      const t = text(n);
      let href = "";
      for (const a of n.openingElement.attributes.properties) {
        if (ts.isJsxAttribute(a) && a.name.text === "href" && a.initializer) href = a.initializer.getText(sf).replace(/^["'{]|["'}]$/g, "");
      }
      if (t) jsx.push({ tag: "cta", text: t, href });
    }
  }
  ts.forEachChild(n, walk);
})(sf);

fs.writeFileSync(out, JSON.stringify({ consts, jsx }, null, 2));
console.log(file, "consts:", Object.keys(consts).join(","), "| jsx nodes:", jsx.length);
