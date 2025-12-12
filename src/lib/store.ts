import { configureStore } from '@reduxjs/toolkit'
import tokenReducer from '@/features/tokens/tokenSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      tokens: tokenReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          // Ignore these action types
          ignoredActions: ['tokens/updateTokenPrice'],
        },
      }),
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
