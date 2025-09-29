<script setup>
import { ref, watch } from "vue"
import { createUser } from "@/services/user"

// Props
const props = defineProps({
  show: {
    type: Boolean,
    required: true
  },
  userBody: {
    type: Object,
    default: () => ({ 
      dni: "", 
      first_name: "", 
      last_name: "", 
      gender: "", 
      city: "", 
      birthday: "" 
    })
  }
})

const emit = defineEmits(["close", "created"])

const userData = ref({ ...props.userBody })
const isLoading = ref(false)
const error = ref(null)

watch(
  () => props.userBody,
  (newVal) => {
    userData.value = { ...newVal }
  }
)

const handleCreate = async () => {
  isLoading.value = true
  error.value = null
  try {
    await createUser(userData.value)
    emit("created")
    emit("close")
    userData.value = { dni: "", first_name: "", last_name: "", gender: "", city: "", birthday: "" }
  } catch (err) {
    error.value = err.message || "Failed to create user"
  } finally {
    isLoading.value = false
  }
}

const handleClose = () => emit("close")
</script>

<template>
  <div v-if="show" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
    <div class="relative mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
      <div class="mt-3 text-center">
        <h2 class="text-lg leading-6 font-medium text-gray-900">Crear Usuario</h2>
        <form @submit.prevent="handleCreate" class="mt-2 text-left">
          <!-- DNI -->
          <div class="mb-4">
            <label for="dni" class="block text-sm font-medium text-gray-700">DNI *</label>
            <input 
              type="text" 
              id="dni" 
              v-model="userData.dni" 
              required
              class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
              placeholder="DNI">
          </div>

          <!-- Nombres -->
          <div class="mb-4">
            <label for="first_name" class="block text-sm font-medium text-gray-700">Nombres *</label>
            <input 
              type="text" 
              id="first_name" 
              v-model="userData.first_name" 
              required
              class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
              placeholder="Nombres">
          </div>

          <!-- Apellidos -->
          <div class="mb-4">
            <label for="last_name" class="block text-sm font-medium text-gray-700">Apellidos *</label>
            <input 
              type="text" 
              id="last_name" 
              v-model="userData.last_name" 
              required
              class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
              placeholder="Apellidos">
          </div>

          <!-- Género -->
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Género *</label>
            <div class="flex gap-4">
              <label class="inline-flex items-center">
                <input type="radio" v-model="userData.gender" value="Masculino" required class="form-radio h-4 w-4 text-indigo-600">
                <span class="ml-2">Masculino</span>
              </label>
              <label class="inline-flex items-center">
                <input type="radio" v-model="userData.gender" value="Femenino" required class="form-radio h-4 w-4 text-indigo-600">
                <span class="ml-2">Femenino</span>
              </label>
              <label class="inline-flex items-center">
                <input type="radio" v-model="userData.gender" value="Otro" required class="form-radio h-4 w-4 text-indigo-600">
                <span class="ml-2">Otro</span>
              </label>
            </div>
          </div>

          <!-- Ciudad -->
          <div class="mb-4">
            <label for="city" class="block text-sm font-medium text-gray-700">Ciudad *</label>
            <select 
              id="city" 
              v-model="userData.city" 
              required
              class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <option value="" disabled>Seleccione ciudad</option>
              <option value="Quito">Quito</option>
              <option value="Guayaquil">Guayaquil</option>
              <option value="Cuenca">Cuenca</option>
              <option value="Ambato">Ambato</option>
              <option value="Riobamba">Riobamba</option>
              <option value="Manta">Manta</option>
              <option value="Loja">Loja</option>
              <option value="Ibarra">Ibarra</option>
              <option value="Otra">Otra</option>
            </select>
          </div>

          <!-- Fecha de Nacimiento -->
          <div class="mb-4">
            <label for="birthday" class="block text-sm font-medium text-gray-700">Fecha de Nacimiento *</label>
            <input 
              type="date" 
              id="birthday" 
              v-model="userData.birthday" 
              required
              class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
          </div>

          <!-- Botones -->
          <div class="items-center gap-4 py-3">
            <button type="submit" :disabled="isLoading" class="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed">
              {{ isLoading ? "Guardando..." : "Guardar" }}
            </button>
            <button type="button" @click="handleClose" class="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded mt-2">
              Cancelar
            </button>
          </div>
        </form>

        <p v-if="error" class="text-red-500 text-sm mt-2">❌ {{ error }}</p>
      </div>
    </div>
  </div>
</template>
