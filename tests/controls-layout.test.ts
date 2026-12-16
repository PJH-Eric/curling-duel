import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('../src/ui/style.css', import.meta.url), 'utf8')
const game = readFileSync(new URL('../src/screens/game.ts', import.meta.url), 'utf8')

describe('對局底部動作區', () => {
  it('投壺與刷冰共用右下同一個動作位置，刷冰鈕範圍包含投壺鈕', () => {
    expect(css).toMatch(/\.controls \.ctl-right \.throw-btn, \.controls \.ctl-right \.sweep-btn \{[^}]*position: absolute; right: 0; bottom: 0/)
    expect(css).toMatch(/--sweep-w: 184px; --sweep-h: 76px/)
    expect(css).toMatch(/--act-w: 128px; --act-h: 56px/)
  })
  it('出手後有短暫保護時間，上一個觸控不會被當成刷冰', () => {
    expect(game).toMatch(/SWEEP_ARM_MS = \d+/)
    expect(game).toMatch(/sweepArmAt = performance\.now\(\) \+ SWEEP_ARM_MS/)
    expect(game).toMatch(/if \(!sweepArmed\(e\)\) return/)
  })
  it('瞄準、投壺、刷冰三階段提示有三語文字', async () => {
    const { zh } = await import('../src/i18n/zh-TW')
    const { zhCN } = await import('../src/i18n/zh-CN')
    const { en } = await import('../src/i18n/en')
    for (const k of ['game.stepAim', 'game.stepThrow', 'game.stepSweep', 'game.stepNow', 'game.phase'] as const) {
      for (const d of [zh, zhCN, en] as Record<string, string>[]) expect(d[k]).toBeTruthy()
    }
  })
})
