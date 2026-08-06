import './App.css';
import Navbar from './component/Navbar';
import TextForm from './component/TextForm';
import About from './component/About';
function App() {
  return (
    <>
      <Navbar title="TextUtils" About="About" home="Home" />
      <div className="container">
        <About />
      </div>




    </>

  );
}

export default App;
