import rootReducer from './rootReducer.js'
import { orderPizza } from './pizza/PizzaAction.js'
import { createStore, applyMiddleware } from 'redux';
import pkg from 'redux-logger';
const { logger } = pkg
import { thunk } from 'redux-thunk';
const store = createStore(rootReducer, applyMiddleware(logger,thunk));
store.dispatch(orderPizza())
export default store;
