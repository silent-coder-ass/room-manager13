import React, { createContext, useState, useEffect, useContext, useMemo } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, getDocs, deleteDoc, doc, writeBatch, setDoc } from 'firebase/firestore';

const RoomContext = createContext();

export const useRoom = () => useContext(RoomContext);

const MEMBERS = ['SANUWAR HUSSAIN', 'NOOR ALAM', 'INAMUL HAQUE', 'ASRAFUL ALAM'];

export const RoomProvider = ({ children }) => {
    // --- Device Identity System ---
    const getDeviceSignature = () => {
        let storedUUID = localStorage.getItem('deviceUUID');
        if (!storedUUID) {
            storedUUID = (typeof crypto !== 'undefined' && crypto.randomUUID)
                ? crypto.randomUUID()
                : `device_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            localStorage.setItem('deviceUUID', storedUUID);
        }

        const components = [
            storedUUID,
            navigator.userAgent,
            `${window.screen.width}x${window.screen.height}`,
            Intl.DateTimeFormat().resolvedOptions().timeZone,
            navigator.platform
        ];

        // Simple hash function for the signature
        const str = components.join('|');
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return hash.toString(16);
    };

    const [deviceSignature] = useState(getDeviceSignature());

    // Sync State Initialization with Device Check
    const [dataSyncEnabled, setDataSyncEnabled] = useState(() => {
        const isEnabled = localStorage.getItem('dataSyncEnabled') === 'true';
        const authorizedSig = localStorage.getItem('authorizedDeviceSignature');
        const currentSig = getDeviceSignature();

        // Auto-Enable only if signature matches
        if (isEnabled && authorizedSig === currentSig) {
            return true;
        }
        return false;
    });

    // Settings State
    // Settings State
    const [settings, setSettings] = useState(null);

    // Data State
    const [remoteTransactions, setRemoteTransactions] = useState([]);
    const [localTransactions, setLocalTransactions] = useState([]);
    const [localDeletedIds, setLocalDeletedIds] = useState(new Set()); // IDs of remote docs deleted locally

    // Notes State
    const [remoteNotes, setRemoteNotes] = useState([]);
    const [localNotes, setLocalNotes] = useState([]);
    const [localDeletedNoteIds, setLocalDeletedNoteIds] = useState(new Set());

    // Notices State
    const [notices, setNotices] = useState([]);

    const [loading, setLoading] = useState(true);
    const [notification, setNotification] = useState(null); // { type: 'SUCCESS' | 'ERROR', message: '' }

    const notify = (type, message) => {
        setNotification({ type, message });
    };

    // Enable Sync Function with Device Authorization
    const enableSync = (code) => {
        const expectedCode = settings?.securityCodes?.dataSync || '6000040312';
        if (code === expectedCode) {
            localStorage.setItem('dataSyncEnabled', 'true');
            localStorage.setItem('authorizedDeviceSignature', deviceSignature);
            setDataSyncEnabled(true);
            notify('SUCCESS', 'Device Authorized Successfully');
            return true;
        }
        notify('ERROR', 'Invalid Authorization Code');
        return false;
    };

    const disableSync = () => {
        localStorage.removeItem('dataSyncEnabled');
        // We do NOT remove authorizedDeviceSignature to allow easy re-enable if logic changes, 
        // but for strict toggle behavior, we generally keep the auth record but disable the flag.
        // However, per requirements "No re-authentication allowed for same device instance" implying purely auto-check.
        // Actually, if they explicitly turn it OFF, they might expect to re-enter code to turn ON? 
        // The prompt says "No re-authentication allowed for same device instance" in context of auto-recognition.
        // If user manually turns OFF, we'll respect that. To re-enable, they enter code again.
        setDataSyncEnabled(false);
    };

    // Firebase Listeners (Always Active - Read Access)
    useEffect(() => {
        setLoading(true);
        // Transactions Listener
        const qTx = query(collection(db, 'transactions'), orderBy('createdAt', 'desc'));
        const unsubTx = onSnapshot(qTx, (snapshot) => {
            const data = snapshot.docs.map(doc => {
                const d = doc.data();
                return {
                    id: doc.id,
                    ...d,
                    date: d.date?.toDate ? d.date.toDate().toISOString().split('T')[0] : d.date,
                    createdAt: d.createdAt?.toDate ? d.createdAt.toDate() : (d.createdAt ? new Date(d.createdAt) : new Date(0)) // Ensure valid Date object
                };
            });
            setRemoteTransactions(data);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching transactions:", error);
            setLoading(false);
        });

        // Notes Listener
        const qNotes = query(collection(db, 'notes'), orderBy('createdAt', 'desc'));
        const unsubNotes = onSnapshot(qNotes, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setRemoteNotes(data);
        });

        // Notices Listener
        const qNotices = query(collection(db, 'notices'), orderBy('createdAt', 'desc'));
        const unsubNotices = onSnapshot(qNotices, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setNotices(data);
        });

        // Settings Listener
        const unsubSettings = onSnapshot(doc(db, 'settings', 'config'), (docSnap) => {
            if (docSnap.exists()) {
                setSettings(docSnap.data());
            } else {
                // Initialize default if not exists
                const defaultSettings = {
                    siteTitle: 'Room Expense Manager',
                    adminCredentials: { username: 'SANUWAR60000', password: '9365511094' },
                    securityCodes: { resetData: 'HUSSAIN456', deleteTx: '6000040312', dataSync: '6000040312' },
                    features: { analytics: true, history: true, schedule: true },
                    authorizedDevices: []
                };
                // We don't await here to avoid blocking, just fire and forget init (or use setDoc elsewhere)
                // For safety, we keep local default state until this writes
            }
        });

        return () => {
            unsubTx();
            unsubNotes();
            unsubSettings();
            unsubNotices();
        };
    }, []);

    // Safety Timeout for Loading
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000); // Force load after 2 seconds even if offline/slow
        return () => clearTimeout(timer);
    }, []);

    // Derived State (Merge Remote + Local - Deleted)
    const transactions = useMemo(() => {
        const activeRemote = remoteTransactions.filter(tx => !localDeletedIds.has(tx.id));
        const all = [...localTransactions, ...activeRemote];
        // Sort by createdAt desc (strict reverse chronological order)
        return all.sort((a, b) => {
            const timeA = a.createdAt instanceof Date ? a.createdAt.getTime() : new Date(a.createdAt || 0).getTime();
            const timeB = b.createdAt instanceof Date ? b.createdAt.getTime() : new Date(b.createdAt || 0).getTime();
            return timeB - timeA;
        });
    }, [remoteTransactions, localTransactions, localDeletedIds]);

    const notes = useMemo(() => {
        const activeRemote = remoteNotes.filter(n => !localDeletedNoteIds.has(n.id));
        return [...localNotes, ...activeRemote];
    }, [remoteNotes, localNotes, localDeletedNoteIds]);

    // Computed Stats
    const [totalAdded, setTotalAdded] = useState(0);
    const [totalExpense, setTotalExpense] = useState(0);
    const [currentBalance, setCurrentBalance] = useState(0);
    const [memberStats, setMemberStats] = useState(() => {
        return MEMBERS.reduce((acc, m) => {
            acc[m] = { totalAdded: 0, personalExtra: 0 };
            return acc;
        }, {});
    });

    useEffect(() => {
        if (transactions.length >= 0) {
            calculateStats(transactions);
        }
    }, [transactions, settings]);

    const calculateStats = (txs) => {
        const currentMembers = settings?.memberList || MEMBERS;
        const mStats = currentMembers.reduce((acc, m) => {
            acc[m] = { totalAdded: 0, personalExtra: 0, personalPaid: 0 };
            return acc;
        }, {});

        let tempBalance = 0;
        let tAdded = 0;
        let tExpense = 0;

        // Sort ascending by date for chronological replay to determine when balance goes negative
        const sortedTxs = [...txs].sort((a, b) => {
            const timeA = a.createdAt instanceof Date ? a.createdAt.getTime() : new Date(a.createdAt || 0).getTime();
            const timeB = b.createdAt instanceof Date ? b.createdAt.getTime() : new Date(b.createdAt || 0).getTime();
            return timeA - timeB;
        });

        sortedTxs.forEach(tx => {
            const amount = Number(tx.amount);

            if (tx.type === 'ADD_MONEY') {
                tAdded += amount;
                tempBalance += amount;
                if (mStats[tx.member]) {
                    mStats[tx.member].totalAdded += amount;
                }
            } else if (tx.type === 'EXPENSE') {
                tExpense += amount;

                // Track legacy personalPaid
                if (tx.paymentMode === 'PERSONAL' && tx.paidBy && mStats[tx.paidBy]) {
                    mStats[tx.paidBy].personalPaid += amount;
                }

                // Determine how much is covered by the room (positive balance) vs personal extra (deficit)
                const coveredByRoom = Math.max(0, Math.min(tempBalance, amount));
                const coveredByPerson = amount - coveredByRoom;

                // Update Balance (can go negative)
                tempBalance -= amount;

                // Assign deficit to purchasing member ONLY if they paid personally
                if (tx.paymentMode === 'PERSONAL' && coveredByPerson > 0 && tx.paidBy && mStats[tx.paidBy]) {
                    mStats[tx.paidBy].personalExtra += coveredByPerson;
                }
            }
        });

        setTotalAdded(tAdded);
        setTotalExpense(tExpense);
        setCurrentBalance(tempBalance);
        setMemberStats(mStats);
    };

    // Actions
    const addTransaction = async (data) => {
        if (dataSyncEnabled) {
            try {
                await addDoc(collection(db, 'transactions'), {
                    ...data,
                    date: data.date ? new Date(data.date) : serverTimestamp(),
                    createdAt: serverTimestamp()
                });
                notify('SUCCESS', 'Transaction Added');
                return true;
            } catch (e) {
                console.error("Error adding document: ", e);
                notify('ERROR', 'Failed to Add Transaction');
                return false;
            }
        } else {
            // Local Add
            const newTx = {
                id: `local_${Date.now()}`,
                ...data,
                createdAt: new Date()
            };
            setLocalTransactions(prev => [newTx, ...prev]);
            notify('SUCCESS', 'Transaction Added Locally');
            return true;
        }
    };

    const deleteTransaction = async (id, code) => {
        const expectedCode = settings?.securityCodes?.deleteTx || '6000040312';
        if (code && code !== expectedCode) {
            notify('ERROR', 'Invalid Security Code');
            return false;
        }

        const successMsg = 'Transaction Deleted';

        if (dataSyncEnabled) {
            if (id.startsWith('local_')) {
                setLocalTransactions(prev => prev.filter(t => t.id !== id));
                notify('SUCCESS', successMsg);
                return true;
            }
            try {
                await deleteDoc(doc(db, "transactions", id));
                notify('SUCCESS', successMsg);
                return true;
            } catch (e) {
                console.error("Error deleting transaction: ", e);
                notify('ERROR', 'Failed to Delete');
                return false;
            }
        } else {
            // Local Delete
            if (id.startsWith('local_')) {
                setLocalTransactions(prev => prev.filter(t => t.id !== id));
            } else {
                setLocalDeletedIds(prev => new Set(prev).add(id));
            }
            notify('SUCCESS', 'Transaction Deleted Locally');
            return true;
        }
    };

    const resetData = async (code) => {
        const expectedCode = settings?.securityCodes?.resetData || 'HUSSAIN456';
        if (code !== expectedCode) {
            notify('ERROR', 'Invalid Reset Code');
            return false;
        }

        if (dataSyncEnabled) {
            try {
                const querySnapshot = await getDocs(collection(db, "transactions"));
                const batch = writeBatch(db);
                querySnapshot.forEach((doc) => {
                    batch.delete(doc.ref);
                });
                await batch.commit();
                notify('SUCCESS', 'All Data Reset Successfully');
                return true;
            } catch (e) {
                console.error("Error resetting data: ", e);
                notify('ERROR', 'Reset Failed');
                return false;
            }
        } else {
            setLocalTransactions([]);
            const allRemoteIds = remoteTransactions.map(t => t.id);
            setLocalDeletedIds(new Set(allRemoteIds));
            notify('SUCCESS', 'Local Data Reset');
            return true;
        }
    };

    const deleteHistory = async (code) => {
        // Same as reset basically, but keeping for compatibility if utilized differently
        return resetData(code);
    };

    const addNote = async (member, text) => {
        if (!text.trim()) return;

        if (dataSyncEnabled) {
            try {
                await addDoc(collection(db, 'notes'), {
                    member,
                    text,
                    createdAt: serverTimestamp()
                });
                notify('SUCCESS', 'Note Added');
                return true;
            } catch (e) {
                console.error("Error adding note:", e);
                notify('ERROR', 'Failed to Add Note');
                return false;
            }
        } else {
            const newNote = {
                id: `local_note_${Date.now()}`,
                member,
                text,
                createdAt: new Date()
            };
            setLocalNotes(prev => [newNote, ...prev]);
            notify('SUCCESS', 'Note Added Locally');
            return true;
        }
    };

    const deleteNote = async (id, code) => {
        const expectedCode = settings?.securityCodes?.deleteTx || '6000040312';
        if (code !== expectedCode) {
            notify('ERROR', 'Invalid Code');
            return false;
        }

        if (dataSyncEnabled) {
            if (id.startsWith('local_')) {
                setLocalNotes(prev => prev.filter(n => n.id !== id));
                notify('SUCCESS', 'Note Deleted');
                return true;
            }
            try {
                await deleteDoc(doc(db, "notes", id));
                notify('SUCCESS', 'Note Deleted');
                return true;
            } catch (e) {
                console.error("Error deleting note:", e);
                notify('ERROR', 'Failed to Delete Note');
                return false;
            }
        } else {
            if (id.startsWith('local_')) {
                setLocalNotes(prev => prev.filter(n => n.id !== id));
            } else {
                setLocalDeletedNoteIds(prev => new Set(prev).add(id));
            }
            notify('SUCCESS', 'Note Deleted Locally');
            return true;
        }
    };

    // Cooking Roster (Same as before)
    const COOKING_MEMBERS = ['INAMUL HAQUE', 'SANUWAR HUSSAIN', 'NOOR ALAM', 'ASRAFUL ALAM'];
    const REF_DATE = new Date('2025-01-05T00:00:00');
    const getCookForDate = (dateObj) => {
        const target = new Date(dateObj);
        target.setHours(0, 0, 0, 0);
        const diffTime = target - REF_DATE;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        let cycleIndex = Math.floor(diffDays / 2) % 4;
        if (cycleIndex < 0) cycleIndex += 4;
        return COOKING_MEMBERS[cycleIndex];
    };

    // Notice Actions
    const addNotice = async (text, type = 'INFO') => {
        if (!text.trim()) return;
        try {
            await addDoc(collection(db, 'notices'), {
                text,
                type,
                createdAt: serverTimestamp(),
                active: true
            });
            notify('SUCCESS', 'Notice Posted');
            return true;
        } catch (e) {
            console.error("Error adding notice:", e);
            notify('ERROR', 'Failed to Post Notice');
            return false;
        }
    };

    const deleteNotice = async (id) => {
        try {
            await deleteDoc(doc(db, "notices", id));
            notify('SUCCESS', 'Notice Removed');
            return true;
        } catch (e) {
            console.error("Error deleting notice:", e);
            notify('ERROR', 'Failed to Remove Notice');
            return false;
        }
    };

    return (
        <RoomContext.Provider value={{
            dataSyncEnabled,
            enableSync,
            disableSync,

            transactions,
            loading,
            totalAdded,
            totalExpense,
            currentBalance,
            memberStats,
            addTransaction,
            deleteTransaction,
            resetData,

            deleteHistory,
            notes,
            addNote,
            deleteNote,
            getCookForDate,

            notices,
            addNotice,
            deleteNotice,

            // Dynamic Features
            addCategory: async (cat) => {
                const currentCats = settings?.categoryList || ['Rent', 'Electricity', 'Grocery', 'Rice', 'Eggs', 'Dal', 'Masala', 'Vegetables', 'Gas', 'Custom'];
                if (currentCats.includes(cat)) return false;
                const newCats = [...currentCats, cat];
                try {
                    await setDoc(doc(db, 'settings', 'config'), { categoryList: newCats }, { merge: true });
                    notify('SUCCESS', 'Category Added');
                    return true;
                } catch (e) { console.error(e); notify('ERROR', 'Failed'); return false; }
            },
            deleteCategory: async (cat) => {
                const currentCats = settings?.categoryList || ['Rent', 'Electricity', 'Grocery', 'Rice', 'Eggs', 'Dal', 'Masala', 'Vegetables', 'Gas', 'Custom'];
                const newCats = currentCats.filter(c => c !== cat);
                try {
                    await setDoc(doc(db, 'settings', 'config'), { categoryList: newCats }, { merge: true });
                    notify('SUCCESS', 'Category Deleted');
                    return true;
                } catch (e) { console.error(e); notify('ERROR', 'Failed'); return false; }
            },
            addMember: async (name) => {
                const currentMembers = settings?.memberList || MEMBERS;
                if (currentMembers.includes(name)) return false;
                const newMembers = [...currentMembers, name];
                try {
                    await setDoc(doc(db, 'settings', 'config'), { memberList: newMembers }, { merge: true });
                    notify('SUCCESS', 'Member Added');
                    return true;
                } catch (e) { console.error(e); notify('ERROR', 'Failed'); return false; }
            },
            deleteMember: async (name) => {
                const currentMembers = settings?.memberList || MEMBERS;
                const newMembers = currentMembers.filter(m => m !== name);
                try {
                    await setDoc(doc(db, 'settings', 'config'), { memberList: newMembers }, { merge: true });
                    notify('SUCCESS', 'Member Removed');
                    return true;
                } catch (e) { console.error(e); notify('ERROR', 'Failed'); return false; }
            },

            notify,
            notification,
            setNotification,
            settings
        }}>
            {children}
        </RoomContext.Provider>
    );
};
