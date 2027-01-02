import Chapters from '@/components/Chapters'
import Footer from '@/components/Footer'
import Biking from '@/components/sections/Biking'
import Photography from '@/components/sections/Photography'
import Software from '@/components/sections/Software'
import Trumpet from '@/components/sections/Trumpet'

export default function Home() {
  return (
    <Chapters
      sections={{
        software: <Software />,
        trumpet: <Trumpet />,
        biking: <Biking />,
        photography: <Photography />,
      }}
      footer={<Footer />}
    />
  )
}
