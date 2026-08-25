//import logo from './logo.svg';
import './App.css';
import { RouterPrincipal } from './routes/RouterPrincipal';
import { AvisoCookies } from './components/AvisoCookies';

function App() {
  return (
    <div className="layout">
      <RouterPrincipal/>
      <AvisoCookies />
    </div>
    
  );
}

export default App;
