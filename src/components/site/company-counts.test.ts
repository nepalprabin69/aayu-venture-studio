import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { heroMetrics } from "./Hero";
import { aboutStats } from "./About";

describe("confirmed company counts", () => {
  test("the hero reports four active products", () => {
    assert.equal(Number(heroMetrics.find((metric) => metric.label === "Active Products")?.value), 4);
  });
  test("About reports four products", () => {
    assert.equal(Number(aboutStats.find((stat) => stat.label === "Products")?.value), 4);
  });
  test("the company retains its confirmed team size", () => {
    assert.equal(heroMetrics.find((metric) => metric.label === "Team Members")?.value, "10+");
    assert.equal(aboutStats.find((stat) => stat.label === "Team Members")?.value, "10+");
  });
  test("the company retains its confirmed project count", () => {
    assert.equal(heroMetrics.find((metric) => metric.label === "Projects Built & Operating")?.value, "4+");
    assert.equal(aboutStats.find((stat) => stat.label === "Projects")?.value, "4+");
  });
});