/* Automated checks for Spark Alchemy. Run with: node test.js */
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const { ELEMENTS, STARTERS, RECIPES, combine, key } = require("./recipes.js");

test("combining is order-independent", () => {
  assert.strictEqual(combine("spark", "water"), combine("water", "spark"));
  assert.strictEqual(combine("spark", "dust"), "star");
  assert.strictEqual(combine("dust", "spark"), "star");
});

test("an unknown pair yields nothing", () => {
  assert.strictEqual(combine("rainbow", "rainbow"), null);
  assert.strictEqual(combine("spark", "notARealThing"), null);
});

test("every recipe uses and produces defined elements", () => {
  for (const [pair, result] of Object.entries(RECIPES)) {
    const [a, b] = pair.split("+");
    assert.ok(ELEMENTS[a], `ingredient "${a}" is undefined`);
    assert.ok(ELEMENTS[b], `ingredient "${b}" is undefined`);
    assert.ok(ELEMENTS[result], `result "${result}" is undefined`);
  }
});

test("every element has a name and an emoji", () => {
  for (const [id, meta] of Object.entries(ELEMENTS)) {
    assert.ok(meta.name && meta.name.length, `${id} is missing a name`);
    assert.ok(meta.emoji && meta.emoji.length, `${id} is missing an emoji`);
  }
});

test("every element is reachable from the four starters", () => {
  const reachable = new Set(STARTERS);
  let grew = true;
  while (grew) {
    grew = false;
    const ids = [...reachable];
    for (const a of ids) {
      for (const b of ids) {
        const r = RECIPES[key(a, b)];
        if (r && !reachable.has(r)) {
          reachable.add(r);
          grew = true;
        }
      }
    }
  }
  for (const id of Object.keys(ELEMENTS)) {
    assert.ok(reachable.has(id), `element "${id}" can never be discovered`);
  }
});

test("the page loads its scripts and key elements", () => {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  assert.match(html, /Spark Alchemy/);
  assert.match(html, /id="board"/);
  assert.match(html, /id="palette"/);
  assert.match(html, /src="recipes\.js"/);
  assert.match(html, /src="game\.js"/);
});
