#!/usr/bin/env node

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const RELATIONS = new Set(["supports", "explains", "contradicts", "depends_on"]);

function readJsonl(file) {
  return readFileSync(file, "utf8").split(/\r?\n/).flatMap((line, index) => {
    if (!line.trim()) return [];
    try { return [{ ...JSON.parse(line), __line: index + 1 }]; }
    catch (error) { throw new Error(`${file}:${index + 1}: ${error.message}`); }
  });
}

function nodeId(kind, value) {
  return `${kind}:${encodeURIComponent(String(value).trim())}`;
}

export function buildKnowledgeGraph(root) {
  const project = path.resolve(root, ".course-producer");
  const cardsFile = path.join(project, "artifacts", "knowledge-cards.jsonl");
  const materialsFile = path.join(project, "materials.jsonl");
  const cards = readJsonl(cardsFile);
  const materials = readJsonl(materialsFile);
  const cardIds = new Set();
  const materialById = new Map(materials.map((item) => [item.source_id, item]));

  for (const card of cards) {
    if (!card.card_id || cardIds.has(card.card_id)) throw new Error(`知识卡 id 缺失或重复: ${card.card_id || "<empty>"}`);
    if (!card.source_id || !card.evidence_locator) throw new Error(`${card.card_id}: 缺少 source_id 或 evidence_locator`);
    cardIds.add(card.card_id);
  }

  const nodes = [];
  const links = [];
  const usedSources = new Set(cards.map((card) => card.source_id));
  for (const sourceId of [...usedSources].sort()) {
    const material = materialById.get(sourceId) || {};
    nodes.push({
      id: nodeId("source", sourceId),
      label: [sourceId, material.title || material.name || material.path || material.url].filter(Boolean).join(" · "),
      file_type: "document",
      source_id: sourceId,
      source_file: material.path || material.url || "materials.jsonl",
      source_location: `materials.jsonl:L${material.__line || 1}`,
    });
  }

  const concepts = new Set();
  for (const card of cards) {
    const cardNode = nodeId("card", card.card_id);
    const cardConcepts = Array.isArray(card.concepts) ? [...new Set(card.concepts.filter(Boolean).map(String))] : [];
    nodes.push({
      id: cardNode,
      label: [card.card_id, card.title, card.summary, ...cardConcepts].filter(Boolean).join(" · "),
      file_type: "concept",
      kind: "knowledge_card",
      card_id: card.card_id,
      card_type: card.type,
      summary: card.summary || "",
      speaker: card.speaker || null,
      source_id: card.source_id,
      evidence_locator: card.evidence_locator,
      verification_status: card.verification_status || "unknown",
      source_file: ".course-producer/artifacts/knowledge-cards.jsonl",
      source_location: `L${card.__line}; ${card.source_id}#${card.evidence_locator}`,
    });
    links.push({ source: cardNode, target: nodeId("source", card.source_id), relation: "evidenced_by", confidence: "EXTRACTED", confidence_score: 1 });
    for (const concept of cardConcepts) {
      if (!concepts.has(concept)) {
        concepts.add(concept);
        nodes.push({ id: nodeId("concept", concept), label: concept, file_type: "concept", kind: "course_concept", source_file: ".course-producer/artifacts/knowledge-cards.jsonl", source_location: `L${card.__line}` });
      }
      links.push({ source: cardNode, target: nodeId("concept", concept), relation: "about", confidence: "EXTRACTED", confidence_score: 1 });
    }
  }

  for (const card of cards) for (const relation of card.relations || []) {
    if (!RELATIONS.has(relation.relation)) throw new Error(`${card.card_id}: 非法关系 ${relation.relation}`);
    if (!cardIds.has(relation.target_card_id)) throw new Error(`${card.card_id}: 关系目标不存在 ${relation.target_card_id}`);
    links.push({
      source: nodeId("card", card.card_id),
      target: nodeId("card", relation.target_card_id),
      relation: relation.relation,
      confidence: relation.confidence || "EXTRACTED",
      confidence_score: Number.isFinite(relation.confidence_score) ? relation.confidence_score : 1,
    });
  }

  const outDir = path.join(project, "artifacts", "knowledge-graph");
  const graphFile = path.join(outDir, "graph.json");
  const manifestFile = path.join(outDir, "manifest.json");
  const fingerprint = createHash("sha256").update(readFileSync(cardsFile)).digest("hex");
  const graph = { directed: false, multigraph: false, graph: { schema: "course-producer-knowledge-graph/v1" }, nodes, links };
  const manifest = { schema: "course-producer-knowledge-graph/v1", generated_at: new Date().toISOString(), input_sha256: fingerprint, cards: cards.length, nodes: nodes.length, links: links.length, graph: "graph.json" };
  mkdirSync(outDir, { recursive: true });
  writeFileSync(graphFile, `${JSON.stringify(graph, null, 2)}\n`);
  writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
  return { graphFile, manifestFile, graph, manifest };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const rootIndex = process.argv.indexOf("--root");
  const root = rootIndex >= 0 ? process.argv[rootIndex + 1] : process.cwd();
  if (!root) throw new Error("用法: course-knowledge-graph.mjs --root /path/to/course");
  const result = buildKnowledgeGraph(root);
  console.log(`generated ${result.graphFile} (${result.manifest.nodes} nodes, ${result.manifest.links} links)`);
}
