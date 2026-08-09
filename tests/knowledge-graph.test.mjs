import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { buildKnowledgeGraph } from "../skills/course-knowledge-extraction/scripts/course-knowledge-graph.mjs";

test("builds a traceable Graphify graph and rejects broken relations", () => {
  const root = mkdtempSync(path.join(tmpdir(), "course-graph-"));
  const project = path.join(root, ".course-producer");
  mkdirSync(path.join(project, "artifacts"), { recursive: true });
  writeFileSync(path.join(project, "materials.jsonl"), '{"source_id":"src-001","title":"专家访谈","path":"interview.md"}\n');
  const cardsFile = path.join(project, "artifacts", "knowledge-cards.jsonl");
  writeFileSync(cardsFile, [
    { card_id: "kc-001", type: "method", title: "阻塞优先周会", summary: "只讨论阻塞项", concepts: ["周会", "阻塞"], source_id: "src-001", evidence_locator: "00:01:00-00:02:00", relations: [{ target_card_id: "kc-002", relation: "supports" }] },
    { card_id: "kc-002", type: "case", title: "五人团队案例", summary: "会前收集决策请求", concepts: ["周会"], source_id: "src-001", evidence_locator: "00:03:00-00:04:00" },
  ].map(JSON.stringify).join("\n") + "\n");
  const { graphFile, graph, manifest } = buildKnowledgeGraph(root);
  assert.equal(manifest.cards, 2);
  assert.ok(graph.nodes.some((node) => node.card_id === "kc-001" && node.evidence_locator === "00:01:00-00:02:00"));
  assert.ok(graph.links.some((edge) => edge.relation === "supports"));
  assert.equal(JSON.parse(readFileSync(graphFile, "utf8")).graph.schema, "course-producer-knowledge-graph/v1");
  writeFileSync(cardsFile, '{"card_id":"kc-001","source_id":"src-001","evidence_locator":"L1","relations":[{"target_card_id":"missing","relation":"supports"}]}\n');
  assert.throws(() => buildKnowledgeGraph(root), /关系目标不存在/);
  rmSync(root, { recursive: true, force: true });
});
