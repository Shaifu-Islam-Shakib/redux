import React from 'react';
import BurgerOrder from './burger/BurgerOrder.jsx';
import PizzaOrder from './pizza/PizzaOrder.jsx';

const RootFeature = () => {
  return (
    <div className="flex justify-center flex-col items-center gap-10 mt-10">
       
      <PizzaOrder />
    </div>
  );
};
export default RootFeature;