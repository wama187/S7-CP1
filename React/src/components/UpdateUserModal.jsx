import { useState, useEffect } from 'react';

const UpdateUserModal = ({ show, onClose, onUpdated, user }) => {
    const [userData, setUserData] = useState({ dni: '', first_name: '', last_name: '', gender: '', city: '', birthday: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

   useEffect(() => {
        if (show && user) {
            const formattedBirthday = user.birthday ? user.birthday.split("T")[0] : "";
            setUserData({ ...user, birthday: formattedBirthday });
            setError(null);
        } else if (!show) {
            setUserData({ dni: '', first_name: '', last_name: '', gender: '', city: '', birthday: '' });
            setError(null);
        }
    }, [show, user]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            await onUpdated(user._id, userData);
            onClose();
        } catch (err) {
            setError(err.message || 'Failed to update user');
        } finally {
            setIsLoading(false);
        }
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
            <div className="relative mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
                <div className="mt-3 text-center">
                    <h2 className="text-lg leading-6 font-medium text-gray-900">Editar Usuario</h2>
                    <form onSubmit={handleSubmit} className="mt-2 text-left">
                        <div className="mb-4">
                            <label htmlFor="dni" className="block text-sm font-medium text-gray-700">DNI *</label>
                            <input type="text" id="dni" name="dni" value={userData.dni} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="DNI" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">Nombres *</label>
                            <input type="text" id="first_name" name="first_name" value={userData.first_name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Nombres" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">Apellidos *</label>
                            <input type="text" id="last_name" name="last_name" value={userData.last_name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Apellidos" />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Género *</label>
                            <div className="flex gap-4">
                                <label className="inline-flex items-center">
                                    <input type="radio" name="gender" value="Masculino" checked={userData.gender === 'Masculino'} onChange={handleChange} required className="form-radio h-4 w-4 text-indigo-600" />
                                    <span className="ml-2">Masculino</span>
                                </label>
                                <label className="inline-flex items-center">
                                    <input type="radio" name="gender" value="Femenino" checked={userData.gender === 'Femenino'} onChange={handleChange} required className="form-radio h-4 w-4 text-indigo-600" />
                                    <span className="ml-2">Femenino</span>
                                </label>
                                <label className="inline-flex items-center">
                                    <input type="radio" name="gender" value="Otro" checked={userData.gender === 'Otro'} onChange={handleChange} required className="form-radio h-4 w-4 text-indigo-600" />
                                    <span className="ml-2">Otro</span>
                                </label>
                            </div>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="city" className="block text-sm font-medium text-gray-700">Ciudad *</label>
                            <select id="city" name="city" value={userData.city} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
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
                        {/* Campo de fecha de nacimiento */}
                        <div className="mb-4">
                            <label htmlFor="birthday" className="block text-sm font-medium text-gray-700">Fecha de Nacimiento *</label>
                            <input
                                type="date"
                                id="birthday"
                                name="birthday"
                                value={userData.birthday}
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            />
                        </div>
                        <div className="items-center gap-4 py-3">
                            <button type="submit" disabled={isLoading} className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed">
                                {isLoading ? 'Guardando...' : 'Guardar Cambios'}
                            </button>
                            <button type="button" onClick={onClose} className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded mt-2">
                                Cancelar
                            </button>
                        </div>
                    </form>
                    {error && <p className="text-red-500 text-sm mt-2">❌ {error}</p>}
                </div>
            </div>
        </div>
    );
};

export default UpdateUserModal;
