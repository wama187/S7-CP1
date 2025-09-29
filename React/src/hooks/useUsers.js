import { useState, useCallback } from 'react';
import { getUsers, createUser, updateUser, deleteUser } from '../services/user';

export const useUsers = () => {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState(null);

    const fetchUsers = useCallback(async () => {
        try {
            const usersData = await getUsers();
            setUsers(usersData);
            setError(null);
        } catch (e) {
            setError('Error al cargar usuarios');
        }
    }, []);

    const addUser = useCallback(async (userData) => {
        try {
            await createUser(userData);
            await fetchUsers();
        } catch (e) {
            setError('Error al crear usuario');
            throw e;
        }
    }, [fetchUsers]);

    const editUser = useCallback(async (id, userData) => {
        try {
            await updateUser(id, userData);
            await fetchUsers();
        } catch (e) {
            setError('Error al actualizar usuario');
            throw e;
        }
    }, [fetchUsers]);

    const removeUser = useCallback(async (id) => {
        try {
            await deleteUser(id);
            await fetchUsers();
        } catch (e) {
            setError('Error al eliminar usuario');
            throw e;
        }
    }, [fetchUsers]);

    return { users, error, fetchUsers, addUser, editUser, removeUser };
};