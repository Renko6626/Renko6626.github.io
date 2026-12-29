import type { Note } from './types'

export const notes: Note[] = [
  {
    id: 'cft',
    title: {
      zh: '高维共形场论',
      en: 'Conformal Field Theory in Higher Dimensions',
    },
    summary: {
      zh: '这份讲义主要参考 David Simmons-Duffin 的讲义和文章，他大概是现存的共形场论大王。我也加了一些自己研究时用到的技术进去。现在还没写完，我会继续更新。',
      en: "This one mostly follows David Simmons-Duffin's lectures and papers; he is probably the reigning king of CFT. I have also put in some techniques I use in my own research. It is not finished yet, and I will keep updating it.",
    },
    status: 'in-progress',
    file: '/notes/cftnote.pdf',
    updated: '2024-10-18',
  },
  {
    id: 'hawking',
    title: {
      zh: '弯曲时空量子场论与霍金辐射',
      en: 'QFT in Curved Spacetime and Hawking Radiation',
    },
    summary: {
      zh: '这份讲义最早来自我 2023 年秋季学期在量子场论讨论班上讲的内容，2024 年暑假整理成了讲义。写的时候为了图方便没有用 LaTeX，直接用 Markdown 写的，所以排版效果差一些。我打算之后重写一遍，并且把下半部分补完。',
      en: 'This came out of a talk I gave in the autumn 2023 QFT seminar, and I wrote it up over the summer of 2024. To save trouble I wrote it in Markdown rather than LaTeX, so the typesetting is not great. I plan to rewrite it later and finish the second half.',
    },
    status: 'rewriting',
    file: '/notes/hawkingnote.pdf',
    updated: '2024-10-18',
  },
]
