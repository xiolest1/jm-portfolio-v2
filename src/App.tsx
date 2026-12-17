import { PortfolioHome } from './components/home/PortfolioHome'
import { SiteLayout } from './components/site/SiteLayout'

export default function App() {
  return (
    <SiteLayout footerVariant="home">
      <PortfolioHome />
    </SiteLayout>
  )
}
