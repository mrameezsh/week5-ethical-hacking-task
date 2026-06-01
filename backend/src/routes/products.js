const express = require("express");
const { requireApiKey } = require("../middleware/apiKeyAuth");
const { products } = require("../data/products");

const router = express.Router();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeInput(input) {
  return decodeURIComponent(String(input || "")).toLowerCase();
}

function extractBooleanExpression(input) {
  const value = normalizeInput(input);
  const match = value.match(/(?:and|or)\s+(\d+)\s*=\s*(\d+)/i);

  if (!match) {
    return null;
  }

  return Number(match[1]) === Number(match[2]);
}

function looksLikeAlwaysTrueInjection(input) {
  const value = normalizeInput(input);
  return (
    value.includes(" or ") ||
    value.includes("'or") ||
    value.includes("\"or") ||
    value.includes("1=1") ||
    value.includes("true")
  );
}

function looksLikeTimeBasedInjection(input) {
  const value = normalizeInput(input);
  return value.includes("sleep") || value.includes("benchmark") || value.includes("pg_sleep");
}

function looksLikeSqlSyntaxBreak(input) {
  const value = String(input || "");
  return value.includes(";") || value.includes("--");
}

// LAB ROUTE: intentionally insecure endpoint for local authorized testing only.
// This route simulates how an unsafe SQL query behaves so SQLMap/manual tests can
// produce clear evidence without requiring a real database installation.
router.get("/lab/vulnerable-products", async (req, res) => {
  const rawId = String(req.query.id || "");
  const simulatedUnsafeQuery = `SELECT * FROM products WHERE id = ${rawId}`;

  if (!rawId) {
    return res.json({
      success: true,
      warning: "Lab route only. It intentionally simulates SQL injection behavior.",
      unsafeQuery: simulatedUnsafeQuery,
      data: products
    });
  }

  if (looksLikeTimeBasedInjection(rawId)) {
    await sleep(2500);
    return res.json({
      success: true,
      vulnerable: true,
      finding: "Time-delay behavior triggered in lab endpoint.",
      unsafeQuery: simulatedUnsafeQuery,
      data: products.slice(0, 1)
    });
  }

  const booleanResult = extractBooleanExpression(rawId);
  if (booleanResult !== null) {
    return res.json({
      success: true,
      vulnerable: true,
      finding: "Boolean-based SQL injection behavior simulated.",
      booleanResult,
      unsafeQuery: simulatedUnsafeQuery,
      data: booleanResult ? products : []
    });
  }

  if (looksLikeAlwaysTrueInjection(rawId)) {
    return res.json({
      success: true,
      vulnerable: true,
      finding: "Boolean-style injection changed the result set.",
      unsafeQuery: simulatedUnsafeQuery,
      data: products
    });
  }

  if (looksLikeSqlSyntaxBreak(rawId)) {
    return res.status(500).json({
      success: false,
      vulnerable: true,
      error: "SQL syntax error near input parameter.",
      unsafeQuery: simulatedUnsafeQuery
    });
  }

  const numericId = Number.parseInt(rawId, 10);
  const product = products.find((item) => item.id === numericId);

  return res.json({
    success: true,
    warning: "Lab route only. Secure route is /api/products?id=1",
    unsafeQuery: simulatedUnsafeQuery,
    data: product ? [product] : []
  });
});

// SECURE ROUTE: fixed endpoint demonstrating validation + parameterized/prepared-statement pattern.
router.get("/api/products", requireApiKey, (req, res) => {
  const { id } = req.query;

  if (id === undefined) {
    return res.json({
      success: true,
      message: "Secure products list. Use ?id=1 for one product.",
      data: products
    });
  }

  if (!/^\d+$/.test(String(id))) {
    return res.status(400).json({
      success: false,
      error: "Invalid product id. Only numeric IDs are allowed."
    });
  }

  // This array lookup represents the fixed prepared-statement style:
  // SELECT * FROM products WHERE id = ? with [Number(id)] as bound parameter.
  const safeBoundParameter = Number.parseInt(id, 10);
  const product = products.find((item) => item.id === safeBoundParameter);

  return res.json({
    success: true,
    fixed: true,
    protection: "Input validation + prepared-statement/bound-parameter pattern.",
    queryPattern: "SELECT * FROM products WHERE id = ?",
    parameters: [safeBoundParameter],
    data: product ? [product] : []
  });
});

module.exports = router;
