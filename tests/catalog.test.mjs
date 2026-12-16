import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../src/data/characters.json", import.meta.url), "utf8"));

test("카드가 6개 이상이고 상세 경로가 고유합니다", () => {
  assert.ok(data.length >= 6);
  assert.equal(new Set(data.map(item => item.id)).size, data.length);
  for (const item of data) assert.ok(Number.isSafeInteger(item.id) && item.id > 0);
});

test("모든 캐릭터의 필수 속성과 로컬 이미지가 있습니다", () => {
  for (const item of data) {
    for (const key of ["name", "category", "imageUrl", "description", "tone", "reply"]) {
      assert.ok(item[key]?.trim(), item.id + " " + key);
    }
    assert.ok(existsSync(new URL("../public" + item.imageUrl, import.meta.url)), item.imageUrl);
  }
});
