// import type { CSSProperties } from 'react';
import './App.css'
import FitstComponent from './components/FitstComponent'
import ItemCounter from './components/ItemCounter'

// const FirstName = 'Alberto';
//   const LastName = 'Marcos Martinez'

//   const favouritesGames = ['NFS', 'Last Of us', 'Call Of Duty']

//   const isActive = true;

//   const address = {
//     zipCode: 'ABC-123',
//     country: 'Canada'
//   };

//   const myStyles: CSSProperties = {
//     backgroundColor : 'lightpink',
//     borderRadius: 20,
//     padding: 10,
//     marginTop: 30

//   }

interface ItemInCart{
   productName: string;
   quantity: number;
}

const itemsInCart: ItemInCart[] = [
  { productName: 'Nintendo Switch II', quantity: 1 },
  { productName: 'PRO Controller', quantity: 2 },
  { productName: 'Super Mario', quantity: 3 },
  { productName: 'Zelda', quantity: 1 },
  { productName: 'Metroid', quantity: 5 },
];


function App() { 

  return (
    <>
      <FitstComponent/>
      {/* <hr/>
      {FirstName} , {LastName}

      <p>{favouritesGames.join(', ')}</p>

      <h1>{isActive ? 'Activo': 'NO Activo'}</h1>

      <p style={{
        backgroundColor: 'lightblue',
        borderRadius: 10,
        padding:'20px'

      }}> {JSON.stringify(address)}</p>

      <p style={myStyles}> Esto es una prueba</p>
       */}

       <h1>Carrito de compra</h1>

      {
        itemsInCart.map(({ productName, quantity }) => (
          <ItemCounter key={productName} name={productName} quantity={quantity} />
        ))
      }
    </>
  )
}

export default App
