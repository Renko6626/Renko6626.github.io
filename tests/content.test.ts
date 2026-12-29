/**
 * 内容完整性。守两件事：
 *   1. 双语承诺 —— 每个 Localized 的中英都得有，漏翻译在这里挂，不是上线后才发现
 *   2. 下载链接 —— 旧站首页的霍金辐射下载指向不存在的 hawking.pdf，一直是 404。
 *      这条测试就是为了那个坑。
 */
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { profile } from '../src/content/profile'
import { projects } from '../src/content/projects'
import { notes } from '../src/content/notes'
import { papers } from '../src/content/papers'
import { handouts, teachingContact } from '../src/content/teaching'
import type { Localized } from '../src/content/types'

const PUBLIC = resolve(import.meta.dirname, '../public')

/** 把数据里所有 Localized 连同它的来源路径摊平，便于逐个断言。 */
function localizedFields(): Array<[string, Localized]> {
  const out: Array<[string, Localized]> = [
    ['profile.affiliation', profile.affiliation],
    ['profile.intro', profile.intro],
    ['profile.teaching', profile.teaching],
    ['teachingContact.note', teachingContact.note],
    ...teachingContact.channels.map(
      (c) => [`teachingContact.channels[${c.value}].label`, c.label] as [string, Localized],
    ),
  ]
  profile.bio.forEach((v, i) => out.push([`profile.bio[${i}]`, v]))
  profile.interests.forEach((v, i) => out.push([`profile.interests[${i}]`, v]))
  for (const project of projects) {
    out.push([`projects[${project.name}].description`, project.description])
  }
  for (const note of notes) {
    out.push([`notes[${note.id}].title`, note.title])
    out.push([`notes[${note.id}].summary`, note.summary])
  }
  for (const paper of papers) {
    if (paper.note) out.push([`papers[${paper.id}].note`, paper.note])
  }
  return out
}

describe('双语完整性', () => {
  it.each(localizedFields())('%s 中英都非空', (_path, value) => {
    expect(value.zh?.trim()).toBeTruthy()
    expect(value.en?.trim()).toBeTruthy()
  })
})

describe('讲义', () => {
  it.each(notes.map((n) => [n.id, n.file] as const))(
    '%s 的 PDF 在 public/ 下真实存在',
    (_id, file) => {
      expect(file.startsWith('/')).toBe(true)
      expect(existsSync(resolve(PUBLIC, file.slice(1)))).toBe(true)
    },
  )

  it('更新日期是合法 ISO 日期', () => {
    for (const note of notes) {
      expect(note.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(note.updated))).toBe(false)
    }
  })
})

describe('竞赛讲义', () => {
  // handouts 可能是空数组，所以用循环而不是 it.each
  it('每份的 PDF 在 public/ 下真实存在', () => {
    for (const item of handouts) {
      expect(item.file.startsWith('/')).toBe(true)
      expect(existsSync(resolve(PUBLIC, item.file.slice(1)))).toBe(true)
    }
  })

  it('标题、简介、主题都非空 —— 这些字段不做双语，更不能留白', () => {
    for (const item of handouts) {
      expect(item.title.trim()).toBeTruthy()
      expect(item.summary.trim()).toBeTruthy()
      expect(item.topic.trim()).toBeTruthy()
    }
  })

  it('更新日期是合法 ISO 日期', () => {
    for (const item of handouts) {
      expect(item.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(item.updated))).toBe(false)
    }
  })

  it('联系入口的标识符非空，且不带首尾空白 —— 这串字符是给人复制的', () => {
    for (const c of teachingContact.channels) {
      expect(c.value).toBeTruthy()
      expect(c.value).toBe(c.value.trim())
    }
  })

  it('联系入口的 href 若填了，必须是绝对地址或 mailto', () => {
    for (const c of teachingContact.channels) {
      if (c.href !== undefined) {
        expect(c.href).toMatch(/^(https:\/\/|mailto:)/)
      }
    }
  })
})

describe('id 唯一', () => {
  it('讲义 id 不重复', () => {
    expect(new Set(notes.map((n) => n.id)).size).toBe(notes.length)
  })

  it('论文 id 不重复', () => {
    expect(new Set(papers.map((p) => p.id)).size).toBe(papers.length)
  })

  it('竞赛讲义 id 不重复', () => {
    expect(new Set(handouts.map((h) => h.id)).size).toBe(handouts.length)
  })
})

describe('外链', () => {
  it('全部是 https 绝对地址', () => {
    for (const link of [...profile.links, ...projects.flatMap(project => project.links)]) {
      expect(link.href).toMatch(/^https:\/\//)
    }
  })

  it('kind 不重复 —— 每种去处只留一个入口', () => {
    const kinds = profile.links.map((l) => l.kind)
    expect(new Set(kinds).size).toBe(kinds.length)
  })
})
