import type { Localized } from './types'

interface Project {
  name: string
  description: Localized
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: 'Clinamen',
    description: {
      zh: '在人类级别的观测和操作频率约束之下，如何通过强化学习让模型涌现出识别结构和长程规划能力（而不是用TAS和抽搐碾过一切弹幕）？顺便做了一个极高性能的大规模强化学习用引擎的工程基础。',
      en: 'If an RL agent can only observe and act as often as a human player, how do you get it to read bullet patterns and plan far ahead instead of brute-forcing every barrage with TAS tricks and frantic twitching? Along the way, I laid the groundwork for stg-engine, a high-throughput simulator for large-scale reinforcement learning.',
    },
    links: [
      { label: 'Clinamen', href: 'https://github.com/Renko6626/Clinamen' },
      { label: 'stg-engine', href: 'https://github.com/Renko6626/stg-engine' },
      { label: 'Clinamen Practice', href: 'https://renko6626.github.io/clinamen-practice/' },
    ],
  },
  {
    name: 'THTK-Studio',
    description: {
      zh: '针对东方原作的弹幕和动画脚本做的桌面编辑器，目标是统合社区经验，集成工具，并尽可能实现对人机协同友好的开发模式。',
      en: 'A desktop editor for danmaku and animation scripts in the original Touhou games. I’m bringing the community’s tools and know-how together in one place where modders and coding agents can work side by side.',
    },
    links: [{ label: 'THTK-Studio 2', href: 'https://github.com/Renko6626/THTK-Studio-2' }],
  },
  {
    name: 'TH06NC',
    description: {
      zh: '快进快出的红魔乡新典解包。',
      en: 'A quick foray into unpacking Touhou Koumakyou: New Classic.',
    },
    links: [
      { label: 'th06nc-re-data', href: 'https://github.com/Renko6626/th06nc-re-data' },
      { label: 'thdat-nc', href: 'https://github.com/Renko6626/thdat-nc' },
    ],
  },
  {
    name: 'THO',
    description: {
      zh: '一些当同人社团摊主时总结和思考的纪律性要求，来面对琐碎的技术细节。',
      en: 'A few ground rules I worked out for keeping track of all the fiddly details while running my doujin circle’s booth.',
    },
    links: [
      { label: 'tho-booth-manual', href: 'https://github.com/Renko6626/tho-booth-manual' },
      { label: 'abl_sale_tool', href: 'https://github.com/Renko6626/abl_sale_tool' },
    ],
  },
]
