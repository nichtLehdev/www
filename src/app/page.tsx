import ChapterBar from '@/components/ChapterBar'
import Footer from '@/components/Footer'
import HomeStage from '@/components/HomeStage'
import Biking from '@/components/sections/Biking'
import Photography from '@/components/sections/Photography'
import Software from '@/components/sections/Software'
import Trumpet from '@/components/sections/Trumpet'

export default function Home() {
  return (
    <>
      <HomeStage />
      <main>
        <ChapterBar />
        <Software />
        <Trumpet />
        <Biking />
        <Photography />
      </main>
      <Footer />
    </>
  )
}
