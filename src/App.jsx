import './App.css'
import ControllField from './Components/ControllField/ControllField'
import FamilyTree from './Components/FamilyTree/FamilyTree'
import FormAction from './Components/FormAction/FormAction'
import HooksForm from './Components/HooksForm/HooksForm'
import ProductManagement from './Components/ProductMangement/ProductManagement'
import SimpleForm from './Components/SimpleForm/SimpleForm'
import UnControllField from './Components/UnControllField/UnControllField'

function App() {
  return (
    <>
    
      <h1 className='text-3xl font-bold text-center my-5 text-teal-600'>Vite + React</h1>
      {/* <SimpleForm></SimpleForm> */}
      {/* <FormAction></FormAction> */}
      {/* <ControllField></ControllField> */}
      {/* <UnControllField></UnControllField> */}
      {/* <HooksForm></HooksForm> */}
      {/* <ProductManagement></ProductManagement> */}
      <FamilyTree></FamilyTree>
    </>
  );
}

export default App
