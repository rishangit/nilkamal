import { configureStore } from '@reduxjs/toolkit'
import { createEpicMiddleware } from 'redux-observable'
import { rootReducer } from './reducers'
import { authEpics } from './epics/authEpics'
import { productEpics } from './epics/productEpics'

// Create epic middleware
const epicMiddleware = createEpicMiddleware()

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }).concat(epicMiddleware),
  devTools: true,
})

// Run epics individually
authEpics.forEach(epic => {
  console.log('Running auth epic');
  epicMiddleware.run(epic as any);
});

productEpics.forEach(epic => {
  console.log('Running product epic');
  epicMiddleware.run(epic as any);
});

console.log('Store initialized with epics:', {
  authEpicsCount: authEpics.length,
  productEpicsCount: productEpics.length,
  totalEpics: authEpics.length + productEpics.length
});

// Add store subscription for debugging
store.subscribe(() => {
  const state = store.getState();
  console.log('Redux state updated:', {
    products: state.products,
    auth: state.auth,
  });
});

export type RootState = ReturnType<typeof store.getState>
