import './App.css';
import Navbar from './component/Navbar';
import TextForm from './component/TextForm';
//import About from './component/About';
function App() {
  return (
    <>
      <Navbar title="TextUtils" About="About" home="Home" />
      <div className="container">
        <TextForm heading="Enter the text to analyze below" />

      </div>




    </>

  );
}

export default App;
