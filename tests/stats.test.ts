// @vitest-environment jsdom
import { expect, it, vi } from "vitest";
import type { Message } from "../src/shared/types";
import type { PageStats } from "../src/shared/stats";

it("keeps page totals across filters, clearing, reopening and reanalysis", async () => {
  const payload = {enabled:true, activeRules:["past-simple"]};
  const addListener = vi.fn();
  vi.stubGlobal("chrome", {
    runtime: {onMessage:{addListener}},
  });
  document.body.textContent = "They read books. Have you eaten?";
  await import("../src/content");
  const send = (msg: Message) => {
    const reply = vi.fn();
    addListener.mock.calls[0][0](msg, {}, reply);
    return reply.mock.calls[0][0].page as PageStats | null;
  };
  expect(send({type:"GET_STATS"})).toBeNull();
  send({type:"STATE_UPDATED",payload});
  const expected = {total:2, stats:{"past-simple":1,"present-simple":1,"present-perfect":1}};
  expect(send({type:"GET_STATS"})).toEqual(expected);
  expect(document.querySelectorAll(".lexa-highlight")).toHaveLength(1);
  expect(send({type:"CLEAR_HIGHLIGHTS"})).toEqual(expected);
  expect(send({type:"GET_STATS"})).toEqual(expected);
  expect(document.querySelectorAll(".lexa-highlight")).toHaveLength(0);
  expect(send({type:"STATE_UPDATED",payload:{enabled:true,activeRules:[]}})).toEqual(expected);
  expect(document.querySelectorAll(".lexa-highlight")).toHaveLength(0);
  document.body.textContent = "No verbs.";
  expect(send({type:"RUN_ANALYSIS"})).toEqual({total:0,stats:{}});
  expect(send({type:"STATE_UPDATED",payload:{enabled:false,activeRules:[]}})).toBeNull();
  vi.unstubAllGlobals();
});
