const API_BASE_URL = 'http://localhost:3000/api/users';

export const getUsers = async () => {
    try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) { throw new Error('API Error'); }
        return await response.json();
    } catch (error) {
        console.error('Error fetching user data:', error);
        throw error;
    }
}

export const createUser = async (userData) => {
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        if (!response.ok) {
            await response.json().then(err => { throw new Error(err.message || 'API Error'); });
        }
        return await response.json();
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
}

export const updateUser = async (id, userData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        if (!response.ok) {
            await response.json().then(err => { throw new Error(err.message || 'API Error'); });
        }
        return await response.json();
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
    
}

export const deleteUser = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) { throw new Error('API Error'); }
        return await response.json();
    } catch (error) {
        console.error('Error deleting user:', error);
        throw error;
    }
}
