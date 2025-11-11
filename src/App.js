import './App.css';
import { useEffect } from 'react';
import { initSmoothScroll } from './smoothScroll';
import FixedSection from './components/FixedSection';

function App() {
  useEffect(()=>{
    const lenis = initSmoothScroll();
    return () => lenis.destroy();
  },[]);

  return (
    <div className='relative font-sans'>
      <FixedSection />
    </div>
  );
}

export default App;
