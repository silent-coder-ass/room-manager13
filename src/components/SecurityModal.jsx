import React, { useState, useEffect } from 'react';

export default function SecurityModal({ isOpen, onClose, title, message, onConfirm }) {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (isOpen) {
            setCode('');
            setError('');
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!code.trim()) {
            setError('Please enter a code');
            return;
        }

        onConfirm(code, (success, msg) => {
            if (success) {
                setCode(''); // Force clear on success too
                onClose();
            } else {
                setCode(''); // Force clear on failure as requested
                setError(msg || 'Invalid Code');
            }
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className={`bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-scale-in ${error ? 'animate-shake' : ''}`}>
                <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                    <p className="text-sm text-gray-500 mb-4">{message}</p>

                    {/* Browser-killing form element removal */}
                    <div className="space-y-4">
                        <input
                            type="text"
                            name="search_query_random_8923"
                            id="search_query_random_8923"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            autoComplete="off"
                            autoCapitalize="off"
                            spellCheck="false"
                            data-lpignore="true"
                            data-form-type="other"
                            value={code}
                            onChange={(e) => {
                                setCode(e.target.value);
                                setError('');
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleSubmit(e);
                                }
                            }}
                            placeholder="Enter Security Code"
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none text-center text-lg tracking-widest mb-2 transition-all security-code-input"
                            autoFocus
                        />

                        {error && <p className="text-red-500 text-xs text-center mb-3 font-medium">{error}</p>}

                        <div className="flex gap-3 mt-4">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleSubmit}
                                className="flex-1 py-2.5 rounded-xl bg-gray-900 text-white font-bold hover:bg-black transition-colors shadow-lg shadow-gray-200"
                            >
                                Verify
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
