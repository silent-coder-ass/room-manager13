import React, { useState } from 'react';
import { useRoom } from '../../context/RoomContext';

export default function AdminCategories() {
    const { settings, addCategory, deleteCategory } = useRoom();
    const [newCat, setNewCat] = useState('');

    const categories = settings?.categoryList || ['Rent', 'Electricity', 'Grocery', 'Rice', 'Eggs', 'Dal', 'Masala', 'Vegetables', 'Gas', 'Custom'];

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!newCat.trim()) return;
        const success = await addCategory(newCat.trim());
        if (success) setNewCat('');
    };

    const handleDelete = async (cat) => {
        if (window.confirm(`Delete category "${cat}"? This will not affect past transactions, but will remove it from the dropdown.`)) {
            await deleteCategory(cat);
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Expense Categories</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Add New */}
                <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 h-fit">
                    <h3 className="text-xl font-bold text-blue-400 mb-4">Add New Category</h3>
                    <form onSubmit={handleAdd} className="flex gap-2">
                        <input
                            type="text"
                            value={newCat}
                            onChange={e => setNewCat(e.target.value)}
                            placeholder="e.g. WiFi, Water"
                            className="flex-1 bg-gray-700 text-white p-3 rounded-xl border border-gray-600 focus:border-blue-500 outline-none"
                        />
                        <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold transition-colors">
                            Add
                        </button>
                    </form>
                </div>

                {/* List */}
                <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Active Categories ({categories.length})</h3>
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <div key={cat} className="group flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 hover:border-gray-500 transition-all">
                                <span className="font-medium">{cat}</span>
                                <button
                                    onClick={() => handleDelete(cat)}
                                    className="text-gray-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                    title="Remove Category"
                                >
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
