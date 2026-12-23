import { describe, expect, test } from "vitest"
import { decodeB64StringToArrayBuffer } from "../b64"

const decode = (input) =>
  Array.from(new Uint8Array(decodeB64StringToArrayBuffer(input)))

describe("decodeB64StringToArrayBuffer", () => {
  test("decodes content correctly", () => {
    expect(decode("aG9wcHNjb3RjaCBpcyBhd2Vzb21lIQ==")).toEqual(
      Array.from(Buffer.from("hoppscotch is awesome!", "utf-8"))
    )
  })

  test("does not append zero bytes for padded input", () => {
    expect(decode("QQ==")).toEqual([65])
    expect(decode("QUI=")).toEqual([65, 66])
    expect(decode("SGVsbG8=")).toEqual(Array.from(Buffer.from("Hello")))
    expect(decode("QUJD")).toEqual([65, 66, 67])
    expect(decode("")).toEqual([])
  })

  test("ignores whitespace and newlines before sizing the buffer", () => {
    expect(decode("SGVs\nbG8=")).toEqual(Array.from(Buffer.from("Hello")))
  })

  test("round-trips every byte length up to 300", () => {
    for (let len = 0; len <= 300; len++) {
      const bytes = Uint8Array.from(
        { length: len },
        (_, i) => (i * 37 + len) % 256
      )
      const input = Buffer.from(bytes).toString("base64")
      expect(decode(input), `length ${len}`).toEqual(Array.from(bytes))
    }
  })
})
