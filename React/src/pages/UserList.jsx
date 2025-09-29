import { useEffect, useState } from 'react';
import { useUsers } from '../hooks/useUsers';
import CreateUserModal from '../components/CreateUserModal';
import UpdateUserModal from '../components/UpdateUserModal';
import DeleteUserModal from '../components/DeleteUserModal';

const UserList = () => {
    const { users, error, fetchUsers, addUser, editUser, removeUser } = useUsers();
    const [isCreateModalOpen, setCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const openCreateModal = () => setCreateModalOpen(true);

    const openUpdateModal = (user) => {
        setSelectedUser(user);
        setUpdateModalOpen(true);
    };

    const openDeleteModal = (user) => {
        setSelectedUser(user);
        setDeleteModalOpen(true);
    };

    return (
        <div className="max-w-6xl mx-auto w-full px-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Lista de Usuarios</h1>
                <button
                    onClick={openCreateModal}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Crear Usuario
                </button>
            </div>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            <div className="shadow overflow-hidden border border-gray-200 rounded-lg">
                {users.length > 0 ? (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">DNI</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombres</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Apellidos</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Genero</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ciudad</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha de Nacimiento</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {users.map((user) => (
                                <tr key={user._id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user._id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.dni}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.first_name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.last_name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.gender}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.city}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{(() => {
                                    const date = new Date(user.birthday);
                                    date.setDate(date.getDate() + 1);
                                    return date.toLocaleDateString("es-ES");
                                    })()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => openUpdateModal(user)} className="text-indigo-600 hover:text-indigo-900">Editar</button>
                                        <button onClick={() => openDeleteModal(user)} className="text-red-600 hover:text-red-900 ml-4">Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p className="p-4">No hay usuarios para mostrar.</p>
                )}
            </div>

            <CreateUserModal
                show={isCreateModalOpen}
                onClose={() => setCreateModalOpen(false)}
                onCreated={addUser}
            />

            <UpdateUserModal
                show={isUpdateModalOpen}
                onClose={() => setUpdateModalOpen(false)}
                onUpdated={editUser}
                user={selectedUser}
            />

            <DeleteUserModal
                show={isDeleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onDeleted={removeUser}
                userId={selectedUser?._id}
            />
        </div>
    );
};

export default UserList;