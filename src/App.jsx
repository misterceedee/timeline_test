// App.jsx
import SkyBackground from './SkyBackground';
import CardPath from './CardPath';
import { getSky, SKY_FADE_S } from './skyGradients';
import { useNow } from './useNow';
import './App.css';

function App() {
  const now = useNow();
  const sky = getSky(now);

  return (
    <main
      className="page"
      style={{
        color: sky.ink,
        '--sky-fade': `${SKY_FADE_S}s`,
        '--text-ink': sky.textInk,
      }}
    >
      <SkyBackground background={sky.background} />
      <CardPath />
    </main>
  );
}

export default App;
