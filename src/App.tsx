import './App.css'
import Layout from './components/layout'
import Hero from './components/pages/hero'
import Slider from './components/pages/slider'
import TabMenu from './components/pages/tabMenu'
import Signup from './components/pages/signup'
import RangeSlider from './components/pages/rangeSlider'
import End from './components/pages/end'

const Separator = () => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
    <svg width="4" height="56" viewBox="0 0 4 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="2" y1="-8.74228e-08" x2="2" y2="56" stroke="#EDEDED" strokeWidth="4" strokeDasharray="4 4"/>
    </svg>
    <svg width="4" height="56" viewBox="0 0 4 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="2" y1="-8.74228e-08" x2="2" y2="56" stroke="#EDEDED" strokeWidth="4" strokeDasharray="4 4"/>
    </svg>
  </div>
);

function App() {
  return (
    <Layout>
      <Hero />
      <div id="slider">
        <Slider />
      </div>
      <Separator />
      <div id="tabMenu">
        <TabMenu />
      </div>
      <Separator />
      <div id="signup">
        <Signup />
      </div>
      <Separator />
      <div id="rangeSlider">
        <RangeSlider />
      </div>
      <End />
    </Layout>
  )
}

export default App
