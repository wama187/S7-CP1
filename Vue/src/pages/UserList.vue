<script setup>
import { ref, onMounted } from 'vue';
import { getUsers } from '@/services/user';
import UpdateUserModal from '@/components/UpdateUserModal.vue';
import DeleteUserModal from '@/components/DeleteUserModal.vue';
import CreateUserModal from '@/components/CreateUserModal.vue';

const users = ref([]);
const error = ref(null);
const isCreateModalOpen = ref(false);
const isUpdateModalOpen = ref(false);
const isDeleteModalOpen = ref(false);
const selectedUser = ref(null);

const fetchUsers = async () => {
  try {
    users.value = await getUsers();
    error.value = null;
  } catch (e) {
    error.value = "Error al cargar usuarios";
  }
};

onMounted(fetchUsers);

const openCreateModal = () => isCreateModalOpen.value = true;

const openUpdateModal = (user) => {
  selectedUser.value = user;
  isUpdateModalOpen.value = true;
};

const openDeleteModal = (user) => {
  selectedUser.value = user;
  isDeleteModalOpen.value = true;
};

const refetchUsers = () => {
  fetchUsers();
};

</script>

<template>
  <div class="max-w-6xl mx-auto w-full px-4">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Lista de Usuarios</h1>
      <button
        @click="openCreateModal"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Crear Usuario
      </button>
    </div>

    <p v-if="error" class="text-red-500 mb-4">{{ error }}</p>

    <p v-if="!users.length" class="p-4 text-red-500">No hay usuarios para mostrar.</p>

    <div class="shadow overflow-hidden border border-gray-200 rounded-lg">
      <table
        v-if="users.length"
        class="min-w-full divide-y divide-gray-200"
      >
          <thead class="bg-gray-50">
            <tr>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                ID
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                DNI
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Nombres
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Apellidos
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Genero
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Ciudad
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Fecha de Nacimiento
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Acciones
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="user in users" :key="user.id">
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ user._id }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ user.dni }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ user.first_name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ user.last_name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ user.gender }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ user.city }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{
                (() => {
                  const date = new Date(user.birthday);
                  date.setDate(date.getDate() + 1);
                  return date.toLocaleDateString("es-ES");
                })()
              }}
            </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
              >
                <button
                  @click="openUpdateModal(user)"
                  class="text-indigo-600 hover:text-indigo-900"
                >
                  Editar
                </button>
                <button
                  @click="openDeleteModal(user)"
                  class="text-red-600 hover:text-red-900 ml-4"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modales -->
      <CreateUserModal
        :show="isCreateModalOpen"
        @close="isCreateModalOpen = false"
        @created="refetchUsers"
      />

      <UpdateUserModal
        :show="isUpdateModalOpen"
        :userId="selectedUser?._id"
        :userBody="selectedUser"
        @close="isUpdateModalOpen = false"
        @updated="refetchUsers"
      />

      <DeleteUserModal
        :show="isDeleteModalOpen"
        :userId="selectedUser?._id"
        @close="isDeleteModalOpen = false"
        @deleted="refetchUsers"
      />
    </div>
</template>