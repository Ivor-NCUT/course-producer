import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const referenceName = "学习科学检查.md";

test("学习科学规则只有一份真源并由四个阶段按需读取", () => {
  const reference = readFileSync(path.join(root, "知识库", "方法论", referenceName), "utf8");
  for (const expected of ["## 起点与最近发展区", "## 知识、技能与可迁移表现", "## 可选教学机制", "84fdeffd12f2ee307994d1eb6feb48173b6e0502"]) {
    assert.match(reference, new RegExp(expected));
  }
  for (const skill of ["course-positioning", "course-outline-design", "course-lesson-writing", "course-pilot-iteration"]) {
    const content = readFileSync(path.join(root, "skills", skill, "SKILL.md"), "utf8");
    assert.match(content, new RegExp(referenceName), skill);
  }
});
