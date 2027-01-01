// Colours code the way VS Code does (Light Modern and Dark Modern). highlight(text, "ts" | "py") returns one <span class="line"> per line.
// The names of the classes are the roles in the theme: see "Code as in VS Code" in style.css.
(function (scope) {
  const set = words => new Set(words.split(" "));
  const LANGUAGES = {
    ts: {
      pattern: /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<string>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(?<number>\b(?:0x[\da-f]+|\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?)\b)|(?<arrow>=>)|(?<name>[A-Za-z_$][\w$]*)|(?<bracket>[()[\]{}])|(?<other>\s+|.)/gi,
      control: set("return if else for while do switch case default break continue throw try catch finally import export from as await yield"),
      keyword: set("const let var function class interface type enum extends implements new typeof instanceof in of void delete this super null undefined true false async static readonly public private"),
      type: set("number string boolean unknown any never object"),
    },
    py: {
      pattern: /(?<comment>#[^\n]*)|(?<string>\b[rbfu]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(?<number>(?:\b\d[\d_]*(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?j?)|(?<name>[^\W\d]\w*)|(?<bracket>[()[\]{}])|(?<other>\s+|.)/giu,
      control: set("return if elif else for while in break continue pass raise try except finally with import from as assert yield await"),
      keyword: set("def class lambda and or not is None True False global nonlocal del async"),
      type: set("int float str bool complex list dict tuple set range"),
    },
  };
  const escaped = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // Names declared with const have their own colour in VS Code; a const that holds a function is coloured as a function.
  const namesIn = (text, language) => ({
    constants: new Set(language === "ts" ? [...text.matchAll(/\bconst\s+(?:([\w$]+)|[[{]([^\]}]*)[\]}])/g)].flatMap(([, one, several]) => one ?? several.split(",").map(name => name.trim())) : []),
    functions: new Set(language === "ts" ? [...text.matchAll(/\bconst\s+([\w$]+)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[\w$]+)\s*(?::\s*[\w[\]<>]+\s*)?=>/g)].map(([, name]) => name) : []),
  });

  // A parameter keeps the colour of a variable even where a const elsewhere has the same name.
  const parametersIn = text => [...text.matchAll(/\(([^()]*)\)\s*(?::\s*[\w[\]<>]+\s*)?=>/g)].map(({ 0: head, 1: list, index }) => {
    const bodyEnd = text.indexOf(";", index + head.length);
    return { begin: index, end: bodyEnd < 0 ? text.length : bodyEnd, names: new Set(list.replace(/:[^,]*/g, "").match(/[\w$]+/g) ?? []) };
  });

  const roleOfName = ({ name, before, after, words, names, isParameter }) => {
    const isMember = before.endsWith(".");
    if (!isMember && words.control.has(name)) return "control";
    if (!isMember && words.keyword.has(name)) return "keyword";
    if (!isMember && words.type.has(name)) return "type";
    if (names.functions.has(name) || /^\s*\(/.test(after)) return "function";
    if (!isMember && !isParameter && names.constants.has(name)) return "constant";
    return "variable";
  };

  const stringTokens = text => text.split(/(\\.)/).filter(Boolean).map(piece => [piece, /^\\./.test(piece) ? "escape" : "string"]);

  // The values inside an f-string are code: f"{name}: {size:.2f}".
  const HOLE = /(\{(?:[^{}[\]:!]|\[[^\]]*\])+(?:[:!](?:[^{}]|\{[^{}]*\})*)?\})/;
  const formattedTokens = text => {
    const [, prefix, rest] = text.match(/^([a-z]+)([\s\S]*)$/i);
    return [[prefix, "keyword"], ...rest.split(HOLE).filter(Boolean).flatMap(piece => {
      if (!HOLE.test(piece)) return stringTokens(piece);
      const [, expression, format] = piece.match(/^\{((?:[^{}[\]:!]|\[[^\]]*\])+)([\s\S]*)\}$/);
      return [["{", "keyword"], ...tokensOf(expression, "py"), ...(format ? [[format, "keyword"]] : []), ["}", "keyword"]];
    })];
  };

  const tokensOf = (text, language) => {
    const { pattern, ...words } = LANGUAGES[language];
    const names = namesIn(text, language), depth = { now: 0 }, parameters = language === "ts" ? parametersIn(text) : [];
    return [...text.matchAll(pattern)].flatMap(({ 0: token, index, groups }) => {
      if (groups.name) {
        const isParameter = parameters.some(({ begin, end, names: own }) => begin <= index && index < end && own.has(token));
        return [[token, roleOfName({ name: token, before: text.slice(0, index), after: text.slice(index + token.length), words, names, isParameter })]];
      }
      if (groups.string) return language === "py" && /^[rb]?f/i.test(token) ? formattedTokens(token) : stringTokens(token);
      if (groups.arrow) return [[token, "keyword"]];
      if (groups.bracket) {
        if (")]}".includes(token)) depth.now -= 1;
        const role = `bracket${((depth.now % 3) + 3) % 3}`;
        if ("([{".includes(token)) depth.now += 1;
        return [[token, role]];
      }
      return [[token, ["comment", "number"].find(role => groups[role] !== undefined) ?? ""]];
    });
  };

  const highlight = (text, language) => {
    const coloured = tokensOf(text, language).map(([token, role]) => token.split("\n").map(piece => role && piece ? `<span class="${role}">${escaped(piece)}</span>` : escaped(piece)).join("\n")).join("");
    return coloured.split("\n").map(line => `<span class="line">${line}</span>`).join("");
  };
  scope.Highlight = { highlight, tokensOf };
})(typeof window === "undefined" ? module.exports : window);
