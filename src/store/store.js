import { createStore } from 'vuex'

// Create a new store instance.
const store = createStore({
  state () {
    return {
      contador: 0
    }
  },
  mutations: {
    INCREMENTAR(state) {
      state.contador ++
    },
    DECREMENTAR(state) {
      if (state.contador >= 1) {
        state.contador --
      } else {
        return 
      }
    },
    RESET_CONTADOR(state) {
      state.contador = 0
    }
  },
  getters: {
    contadorDuplicado(state) {
      return state.contador * 2
    }
  }
})

export default store