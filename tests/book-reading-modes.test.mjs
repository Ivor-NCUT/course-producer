import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const intake = readFileSync("skills/course-material-intake/SKILL.md", "utf8");
const extraction = readFileSync("skills/course-knowledge-extraction/SKILL.md", "utf8");

test("书籍四种模式保留证据边界", () => {
  for (const mode of ["notes", "summary", "quotes", "study"]) {
    assert.ok(intake.includes("`" + mode + "`"));
    assert.ok(extraction.includes("`" + mode + "`"));
  }
  assert.match(intake, /summary.*不能冒充完整证据/s);
  assert.match(extraction, /自测问题和模型答案不作为来源事实/);
});
