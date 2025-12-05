import './App.css';
import 'bootstrap/dist/css/bootstrap.css'
import{BrowserRouter, Route, Routes} from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproducts from './components/Getproducts';
import Makepayment from './components/Makepayment';



function App() {
  return (
   <BrowserRouter>
    <div className="App">
      <header className="App-header">
        <h1 className='text-success '>SokoGarden - Buy & Sell Online</h1>

      </header>
      <Routes>
        <Route path='/signup' element= {<Signup/>}/>
        <Route path ='/signin' element={<Signin/>}/>
        <Route path ='/addproduct' element={<Addproduct/>}/>
        {/* Below is the dedfault route accessed via localhost:3000  */}
        <Route path='/' element={<Getproducts/>}/>

        {/* Route to make payements */}
        <Route path='/makepayment' element={<Makepayment/>}/>
      </Routes>



    </div>
  </BrowserRouter>
  );
}

export default App;
