import './App.css';
import Header from './ui/headers';
import Main from './ui/main';

function App() {
  return (
    <div className="App">
      <Header/>
      <div className="title text-preset-2 text-center">
      How’s the sky looking today?
      </div>
      <Main/>
    </div>
  );
}

export default App;
