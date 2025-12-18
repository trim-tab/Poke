import useState from 'react';
import useEffect from 'react';
import App from '../App';
import Rotate from './Rotate';
import Container from './Container';

const;

const Scape = () => {
  const hasTouchSupport = () => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  };

  if (hasTouchSupport()) {
    const isLandscape = () => window.matchMedia('(orientation:landscape)').matches,
      [orientation, setOrientation] = useState(isLandscape() ? <Container /> : <Rotate />),
      onWindowResize = () => {
        clearTimeout(window.resizeLag);
        window.resizeLag = setTimeout(() => {
          delete window.resizeLag;
          setOrientation(isLandscape() ? <Container /> : <Rotate />);
        }, 200);
      };

    useEffect(
      () => (
        onWindowResize(),
        window.addEventListener('resize', onWindowResize),
        () => window.removeEventListener('resize', onWindowResize)
      ),
      []
    );

    return <div>{orientation}</div>;
  } else {
    return (
      <div>
        <Container />
      </div>
    );
  }
};

export default Scape;
