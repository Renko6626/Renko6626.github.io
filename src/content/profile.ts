import type { Profile } from './types'

export const profile: Profile = {
  name: 'Renko_1055',
  affiliation: {
    zh: '北京大学 2023 级本科生',
    en: 'Peking University undergraduate since 2023',
  },
  intro: {
    zh: '快乐地研究全息复杂度，试图建立AdS3-CFT2-RMT2的三角关系。',
    en: 'Happily studying holographic complexity and trying to close the AdS₃–CFT₂–RMT₂ triangle.',
  },
  bio: [
    {
      zh: '模不变随机矩阵理论能对应到哪些CFT的谱？CFT自己足够混沌，或者对不同CFT取系综平均？',
      en: 'Which CFT spectra can modular-invariant random matrix theory describe? Is a single sufficiently chaotic CFT enough, or do we need to average over an ensemble of CFTs?',
    },
    {
      zh: '如何在AdS3/CFT2构造靠谱的可观测量和波函数？',
      en: 'How do we construct observables and wavefunctions we can trust in AdS₃/CFT₂?',
    },
  ],
  teaching: {
    zh: '我长期从事本科生普通物理学业辅导和高中物理竞赛教学作为兴趣爱好层面的副业。',
    en: 'For years I’ve tutored undergraduates in general physics and coached high school students for physics olympiads. It’s a side gig I do for fun.',
  },
  interests: [
    { zh: '量子引力', en: 'Quantum gravity' },
    { zh: '量子混沌', en: 'Quantum chaos' },
    { zh: 'AdS/CFT 对偶', en: 'AdS/CFT correspondence' },
    { zh: '随机矩阵理论', en: 'Random matrix theory' },
  ],
  links: [
    {
      label: '知乎',
      href: 'https://www.zhihu.com/people/Renko-hbar',
      kind: 'zhihu',
    },
  ],
}
