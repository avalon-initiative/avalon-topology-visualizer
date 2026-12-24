import { vi } from 'vitest'

// No test reaches the published trust-anchor list; a test that needs networks mocks it itself.
vi.mock('@avalon-initiative/protocol-sdk', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@avalon-initiative/protocol-sdk')>()),
  fetchTrustAnchors: vi.fn(async () => []),
}))

// jsdom rejects capture of synthetic pointers; some suites run in node, which has no Element.
if (typeof Element !== 'undefined') {
  Element.prototype.setPointerCapture = () => {}
  Element.prototype.releasePointerCapture = () => {}
}
