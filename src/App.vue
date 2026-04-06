<script setup>// composition API
import { useStore } from 'vuex';
import { computed, ref } from 'vue'

// ---------- EJEMPLO DE USO DE COMPUTED ----------
const array = ref([])
const tamanoArray = computed(() => array.value.length) // para mantener la reactividad. Cada vez que cambie su dependencia (el array) se volverá a calcular y Vue lo mostrará en la Vista
const agregarAlArray = () => {
  array.value.push('algo')
}

// --------- USO DEL STORE ----------
const store = useStore()
// Para mostrar las variables (state) del store SIEMPRE ocuparlas dentro de una propiedad computada
const contador = computed(() => store.state.contador)
// Para mostrar los getters del store SIEMPRE ocuparlos dentro de una propiedad computada
const duplicado = computed(() => store.getters.contadorDuplicado)

const incrementar = () => {
  store.commit('INCREMENTAR') // mutations se llaman con metodo 'commit' y actions con 'dispatch'
}
const decrementar = () => {
  store.commit('DECREMENTAR')
}
const reset = () => {
  store.commit('RESET_CONTADOR')
}
</script>

<template>
  <main class="container">
    <section class="border rounded-3 p-4">
      <h1>Usando Vuex</h1>
      <h2>{{ contador }}</h2>
      <h2>El doble: {{ duplicado }}</h2>
      <div class="btn-group">
        <button class="btn btn-danger btn-sm" @click="decrementar">Decrementar</button>
        <button class="btn btn-success btn-sm" @click="incrementar">Incrementar</button>
        <button class="btn btn-secondary btn-sm" @click="reset">Reiniciar contador</button>
      </div>
    </section>
    <hr class="my-5">
    <section>
      <h2>Una <code>computed property</code></h2>
      <h2>Items dentro del array: {{ tamanoArray }}</h2>
      <button class="btn btn-primary" @click="agregarAlArray">Agregar al Array</button>
    </section>
  </main>
</template>

<style scoped></style>
