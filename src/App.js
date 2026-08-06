import './App.css';
import Navbar from './component/Navbar';
import TextForm from './component/TextForm';
function App() {
  return (
    <>
      <Navbar title="TextUtils" About="About" home="Home" />
      <div className="container">
        <TextForm heading="Enter text here" />

      </div>




    </>

  );
}

export default App;
