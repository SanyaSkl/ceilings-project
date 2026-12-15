import { createListenerMiddleware } from "@reduxjs/toolkit"
import { toggleFavorite } from "./favoritesSlice"
import type { RootState } from "@/app/store/store"

export const favoritesListener = createListenerMiddleware()

favoritesListener.startListening({
    actionCreator: toggleFavorite,
    effect: (_action, listenerApi) => {
        const state = listenerApi.getState() as RootState
        localStorage.setItem("favorites", JSON.stringify(state.favorites.ids))
    },
})