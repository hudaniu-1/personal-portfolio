import heroImg from '../assets/hero.png'

export type Project = {
  id: string
  title: string
  description: string
  tech: string[]
  image: {
    src: string
    alt: string
  }
}

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: '个人作品集网站',
    description: '使用 React + TypeScript + Tailwind CSS 构建的响应式作品集，支持深色主题与平滑滚动。',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    image: {
      src: heroImg,
      alt: '个人作品集网站截图',
    },
  },
  {
    id: 'dashboard',
    title: '数据看板（示例）',
    description: '可复用图表组件与卡片布局，适合快速搭建业务数据展示页面。',
    tech: ['React', 'ECharts', 'Tailwind CSS'],
    image: {
      src: heroImg,
      alt: '数据看板截图',
    },
  },
  {
    id: 'tooling',
    title: '效率工具（示例）',
    description: '围绕日常工作流程打造的小工具集合，注重性能与交互细节。',
    tech: ['TypeScript', 'Vite', 'UI/UX'],
    image: {
      src: heroImg,
      alt: '效率工具截图',
    },
  },
]

