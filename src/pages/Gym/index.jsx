import React, { useState, useMemo, useEffect } from 'react';
import SectionHeader from '../../components/SectionHeader.jsx';
import Table from '../../components/Table.jsx';
import SearchBar from '../../components/SearchBar.jsx';
import Pagination from '../../components/Pagination.jsx';
import AddEquipmentModal from '../../components/AddEquipmentModal.jsx';
import AddProgramModal from '../../components/AddProgramModal.jsx';
import AddClassModal from '../../components/AddClassModal.jsx';
import { getEquipment, createEquipment, deleteEquipment } from '../../api/equipmentApi.js';
import { getPrograms, createProgram, updateProgram, deleteProgram } from '../../api/programApi.js';
import { getClasses, createClass, updateClass, deleteClass } from '../../api/classApi.js';
import ConfirmModal from '../../components/ConfirmModal.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const equipmentData = [
  { id: 1, name: 'Treadmill Pro', zone: 'Cardio', status: 'Available' },
  { id: 2, name: 'Power Rack Elite', zone: 'Strength', status: 'Available' },
  { id: 3, name: 'Rowing Machine', zone: 'Cardio', status: 'Unavailable' },
  { id: 4, name: 'Dumbbell Set', zone: 'Strength', status: 'Available' },
  { id: 5, name: 'Elliptical Trainer', zone: 'Cardio', status: 'Available' },
  { id: 6, name: 'Bench Press', zone: 'Strength', status: 'Unavailable' },
  { id: 7, name: 'Stationary Bike', zone: 'Cardio', status: 'Available' },
  { id: 8, name: 'Cable Machine', zone: 'Strength', status: 'Available' },
  { id: 9, name: 'Leg Press', zone: 'Strength', status: 'Unavailable' },
  { id: 10, name: 'Stair Climber', zone: 'Cardio', status: 'Available' },
  { id: 11, name: 'Smith Machine', zone: 'Strength', status: 'Available' },
  { id: 12, name: 'Treadmill Basic', zone: 'Cardio', status: 'Unavailable' },
  { id: 13, name: 'Pull-up Bar', zone: 'Strength', status: 'Available' },
  { id: 14, name: 'Recumbent Bike', zone: 'Cardio', status: 'Available' },
  { id: 15, name: 'Weight Plates', zone: 'Strength', status: 'Unavailable' }
];


const EquipmentPage = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const perPage = 8;

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    try {
      setLoading(true);
      const data = await getEquipment();
      setEquipment(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEquipment = async (newEquipment) => {
    try {
      await createEquipment(newEquipment);
      await fetchEquipment(); // Refresh the list
    } catch (err) {
      console.error('Error adding equipment:', err);
      // For now, just log the error. In a real app, show a toast or alert
    }
  };

  const handleDeleteEquipment = (id) => {
    setDeletingId(id);
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteEquipment(deletingId);
      await fetchEquipment(); // Refresh the list
    } catch (err) {
      console.error('Error deleting equipment:', err);
      // In a real app, show error message
    } finally {
      setDeleting(false);
    }
  };

  const filtered = useMemo(() => {
    return equipment.filter((item) => {
      const matchesQuery =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.zone.toLowerCase().includes(query.toLowerCase()) ||
        item.status.toLowerCase().includes(query.toLowerCase());
      return matchesQuery;
    });
  }, [query, equipment]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const columns = [
    { key: 'name', label: 'Equipment' },
    { key: 'zone', label: 'Zone' },
    {
      key: 'description',
      label: 'Description',
      render: (value) => <span className="text-sm">{value || 'N/A'}</span>
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-4 py-2 rounded-full text-sm font-normal shadow-sm ${
          value === 'Available'
            ? 'bg-green-500 text-white border border-green-600'
            : 'bg-red-500 text-white border border-red-600'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleDeleteEquipment(row.id)}
            className="text-xs px-3 py-1.5 rounded border border-red-600 dark:border-red-500 hover:border-red-500 dark:hover:border-red-400 transition-colors text-red-700 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 font-medium"
          >
            Delete
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Equipment"
        subtitle="Asset list, zones and live availability"
        right={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm"
          >
            + Add equipment
          </button>
        }
      />

      <div className="mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search equipment, zone, or status"
        />
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <Table columns={columns} data={pageItems} page={page} perPage={perPage} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      <AddEquipmentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddEquipment}
      />

      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Equipment"
        message="Are you sure you want to delete this equipment? This action cannot be undone."
        confirmText="Delete Equipment"
        cancelText="Cancel"
        confirmButtonClass="bg-red-600 hover:bg-red-700 text-white"
        loading={deleting}
      />
    </div>
  );
};

const ProgramsPage = () => {
   const { token } = useAuth();
   const [programs, setPrograms] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);
   const [query, setQuery] = useState('');
   const [page, setPage] = useState(1);
   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
   const [editingProgram, setEditingProgram] = useState(null);
   const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
   const [deletingId, setDeletingId] = useState(null);
   const [deleting, setDeleting] = useState(false);

   const perPage = 8;

   useEffect(() => {
     fetchPrograms();
   }, []);

   const fetchPrograms = async () => {
     try {
       setLoading(true);
       const data = await getPrograms();
       setPrograms(data);
     } catch (err) {
       setError(err.message);
     } finally {
       setLoading(false);
     }
   };

   const handleAddProgram = async (programData) => {
     try {
       if (editingProgram) {
         await updateProgram(editingProgram.id, programData, token);
       } else {
         await createProgram(programData, token);
       }
       await fetchPrograms();
       setEditingProgram(null);
     } catch (err) {
       throw err;
     }
   };

   const handleEditProgram = (program) => {
     setEditingProgram(program);
     setIsAddModalOpen(true);
   };

   const handleDeleteProgram = (id) => {
     setDeletingId(id);
     setIsConfirmModalOpen(true);
   };

   const confirmDelete = async () => {
     setDeleting(true);
     try {
       await deleteProgram(deletingId, token);
       await fetchPrograms();
     } catch (err) {
       console.error('Error deleting program:', err);
     } finally {
       setDeleting(false);
     }
   };

   const filtered = useMemo(() => {
     return programs.filter((program) => {
       const matchesQuery =
         program.name.toLowerCase().includes(query.toLowerCase()) ||
         program.level.toLowerCase().includes(query.toLowerCase()) ||
         program.category.toLowerCase().includes(query.toLowerCase());
       return matchesQuery;
     });
   }, [query, programs]);

   const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
   const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

   const programColumns = [
     { key: 'name', label: 'Program' },
     { key: 'level', label: 'Level' },
     { key: 'category', label: 'Category' },
     { key: 'duration', label: 'Duration' },
     {
       key: 'actions',
       label: 'Actions',
       render: (value, row) => (
         <div className="flex gap-2">
           <button
             onClick={() => handleEditProgram(row)}
             className="text-xs px-3 py-1.5 rounded border border-blue-600 dark:border-blue-500 hover:border-blue-500 dark:hover:border-blue-400 transition-colors text-blue-700 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 font-medium"
           >
             Edit
           </button>
           <button
             onClick={() => handleDeleteProgram(row.id)}
             className="text-xs px-3 py-1.5 rounded border border-red-600 dark:border-red-500 hover:border-red-500 dark:hover:border-red-400 transition-colors text-red-700 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 font-medium"
           >
             Delete
           </button>
         </div>
       )
     }
   ];

   return (
     <div className="h-full flex flex-col">
       <SectionHeader
         title="Workout programs"
         subtitle="Standardized training templates"
         right={
           <button
             onClick={() => { setEditingProgram(null); setIsAddModalOpen(true); }}
             className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm"
           >
             + New program
           </button>
         }
       />

       <div className="mb-3">
         <SearchBar
           value={query}
           onChange={setQuery}
           placeholder="Search programs by name, level, or category"
         />
       </div>

       <div className="flex-1 min-h-0 flex flex-col">
         {loading ? (
           <div className="flex items-center justify-center h-full">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
           </div>
         ) : error ? (
           <div className="flex items-center justify-center h-full text-red-500">
             Error loading programs: {error}
           </div>
         ) : (
           <>
             <Table columns={programColumns} data={pageItems} page={page} perPage={perPage} />
             <Pagination page={page} totalPages={totalPages} onChange={setPage} />
           </>
         )}
       </div>

       <AddProgramModal
         isOpen={isAddModalOpen}
         onClose={() => { setIsAddModalOpen(false); setEditingProgram(null); }}
         onAdd={handleAddProgram}
         editingProgram={editingProgram}
       />

       <ConfirmModal
         isOpen={isConfirmModalOpen}
         onClose={() => setIsConfirmModalOpen(false)}
         onConfirm={confirmDelete}
         title="Delete Program"
         message="Are you sure you want to delete this program? This action cannot be undone."
         confirmText="Delete Program"
         cancelText="Cancel"
         confirmButtonClass="bg-red-600 hover:bg-red-700 text-white"
         loading={deleting}
       />
     </div>
   );
 };

const ClassesPage = () => {
   const { token } = useAuth();
   const [classes, setClasses] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);
   const [query, setQuery] = useState('');
   const [page, setPage] = useState(1);
   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
   const [editingClass, setEditingClass] = useState(null);
   const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
   const [deletingId, setDeletingId] = useState(null);
   const [deleting, setDeleting] = useState(false);

   const perPage = 8;

   useEffect(() => {
     fetchClasses();
   }, []);

   const fetchClasses = async () => {
     try {
       setLoading(true);
       const data = await getClasses();
       setClasses(data);
     } catch (err) {
       setError(err.message);
     } finally {
       setLoading(false);
     }
   };

   const handleAddClass = async (classData) => {
     try {
       if (editingClass) {
         await updateClass(editingClass.id, classData, token);
       } else {
         await createClass(classData, token);
       }
       await fetchClasses();
       setEditingClass(null);
     } catch (err) {
       throw err;
     }
   };

   const handleEditClass = (classItem) => {
     setEditingClass(classItem);
     setIsAddModalOpen(true);
   };

   const handleDeleteClass = (id) => {
     setDeletingId(id);
     setIsConfirmModalOpen(true);
   };

   const confirmDelete = async () => {
     setDeleting(true);
     try {
       await deleteClass(deletingId, token);
       await fetchClasses();
     } catch (err) {
       console.error('Error deleting class:', err);
     } finally {
       setDeleting(false);
     }
   };

   const filtered = useMemo(() => {
     return classes.filter((classItem) => {
       const matchesQuery =
         classItem.name.toLowerCase().includes(query.toLowerCase()) ||
         classItem.trainer?.fullName.toLowerCase().includes(query.toLowerCase()) ||
         classItem.room.toLowerCase().includes(query.toLowerCase());
       return matchesQuery;
     });
   }, [query, classes]);

   const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
   const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

   const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

   const classColumns = [
     { key: 'name', label: 'Class' },
     {
       key: 'trainer',
       label: 'Trainer',
       render: (value, row) => row.trainer?.fullName || 'N/A'
     },
     {
       key: 'schedule',
       label: 'Schedule',
       render: (value, row) => `${dayNames[row.dayOfWeek]} ${row.startTime}-${row.endTime}`
     },
     { key: 'room', label: 'Room' },
     {
       key: 'capacity',
       label: 'Capacity',
       render: (value) => `${value} people`
     },
     {
       key: 'status',
       label: 'Status',
       render: (value) => (
         <span className={`px-3 py-1 rounded-full text-xs font-medium ${
           value === 'Active'
             ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
             : value === 'Cancelled'
             ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
             : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
         }`}>
           {value}
         </span>
       )
     },
     {
       key: 'actions',
       label: 'Actions',
       render: (value, row) => (
         <div className="flex gap-2">
           <button
             onClick={() => handleEditClass(row)}
             className="text-xs px-3 py-1.5 rounded border border-blue-600 dark:border-blue-500 hover:border-blue-500 dark:hover:border-blue-400 transition-colors text-blue-700 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 font-medium"
           >
             Edit
           </button>
           <button
             onClick={() => handleDeleteClass(row.id)}
             className="text-xs px-3 py-1.5 rounded border border-red-600 dark:border-red-500 hover:border-red-500 dark:hover:border-red-400 transition-colors text-red-700 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 font-medium"
           >
             Delete
           </button>
         </div>
       )
     }
   ];

   return (
     <div className="h-full flex flex-col">
       <SectionHeader
         title="Class schedules"
         subtitle="Group classes by room and trainer"
         right={
           <button
             onClick={() => { setEditingClass(null); setIsAddModalOpen(true); }}
             className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm"
           >
             + New class
           </button>
         }
       />

       <div className="mb-3">
         <SearchBar
           value={query}
           onChange={setQuery}
           placeholder="Search classes by name, trainer, or room"
         />
       </div>

       <div className="flex-1 min-h-0 flex flex-col">
         {loading ? (
           <div className="flex items-center justify-center h-full">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
           </div>
         ) : error ? (
           <div className="flex items-center justify-center h-full text-red-500">
             Error loading classes: {error}
           </div>
         ) : (
           <>
             <Table columns={classColumns} data={pageItems} page={page} perPage={perPage} />
             <Pagination page={page} totalPages={totalPages} onChange={setPage} />
           </>
         )}
       </div>

       <AddClassModal
         isOpen={isAddModalOpen}
         onClose={() => { setIsAddModalOpen(false); setEditingClass(null); }}
         onAdd={handleAddClass}
         editingClass={editingClass}
       />

       <ConfirmModal
         isOpen={isConfirmModalOpen}
         onClose={() => setIsConfirmModalOpen(false)}
         onConfirm={confirmDelete}
         title="Delete Class"
         message="Are you sure you want to delete this class? This action cannot be undone."
         confirmText="Delete Class"
         cancelText="Cancel"
         confirmButtonClass="bg-red-600 hover:bg-red-700 text-white"
         loading={deleting}
       />
     </div>
   );
 };

export { ClassesPage, EquipmentPage, ProgramsPage };