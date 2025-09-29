<script setup>
import { ref } from 'vue'
import { deleteUser } from '@/services/user'

const props = defineProps({
  userId: {
    type: Number,
    required: true,
  },
  show: {
    type: Boolean,
    required: true,
  },
})

const emit = defineEmits(['close', 'deleted'])

const isLoading = ref(false)
const error = ref(null)

const handleDelete = async () => {
  isLoading.value = true
  error.value = null
  try {
    await deleteUser(props.userId)
    emit('deleted')
    emit('close')   
  } catch (err) {
    error.value = err.message || 'Failed to delete user'
  } finally {
    isLoading.value = false
  }
}

const handleClose = () => emit('close')
</script>

<template>
  <div v-if="show" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
    <div class="relative mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
      <div class="mt-3 text-center">
        <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
          <svg class="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
        </div>
        <h3 class="text-lg leading-6 font-medium text-gray-900 mt-2">Eliminar Usuario</h3>
        <div class="mt-2 px-7 py-3">
          <p class="text-sm text-gray-500">¿Estás seguro que quieres eliminar este usuario?</p>
        </div>
        <div class="items-center px-4 py-3">
          <button @click="handleDelete" :disabled="isLoading" class="px-4 py-2 bg-red-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500">
            {{ isLoading ? 'Eliminando...' : 'Eliminar' }}
          </button>
          <button @click="handleClose" :disabled="isLoading" class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Cancelar
          </button>
        </div>
        <p v-if="error" class="text-red-500 text-sm mt-2">❌ {{ error }}</p>
      </div>
    </div>
  </div>
</template>
