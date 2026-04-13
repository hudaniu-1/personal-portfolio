import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

function App() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Hero name="隋凯翔" title="React / TypeScript" intro="欢迎来到我的个人作品集网站。我会在这里展示项目、技能与联系方式。" />
      <Projects />
    </main>
  )
}

export default App
