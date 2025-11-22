import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMembers, createMember } from '../../api/memberApi.js';
import { useAuth } from '../../context/AuthContext.jsx';
import SearchBar from '../../components/SearchBar.jsx';
import Table from '../../components/Table.jsx';
import Pagination from '../../components/Pagination.jsx';
import Badge from '../../components/Badge.jsx';
import SectionHeader from '../../components/SectionHeader.jsx';
import AddMemberModal from '../../components/AddMemberModal.jsx';

const MembersPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const perPage = 8;

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const data = await getMembers();
      // Transform data to match frontend format
      const transformedData = data.map(member => ({
        member_id: member.id,
        full_name: member.fullName,
        phone_number: member.phoneNumber,
        gender: member.gender,
        weight: member.weight,
        branch: member.branch,
        membership_type: member.membershipType,
        join_date: member.joinDate.split('T')[0],
        expiration_date: member.expirationDate.split('T')[0],
        status: member.status,
        created_at: member.createdAt,
        created_by: member.createdBy,
        profile_image: member.profileImage
      }));
      setMembers(transformedData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (newMember) => {
    try {
      // Transform frontend data to backend format
      const memberData = {
        fullName: newMember.full_name,
        phoneNumber: newMember.phone_number,
        gender: newMember.gender,
        weight: newMember.weight,
        branch: newMember.branch,
        membershipType: newMember.membership_type,
        joinDate: newMember.join_date,
        expirationDate: newMember.expiration_date,
        status: newMember.status,
        createdBy: user?.fullName || 'Admin',
        profileImage: newMember.profile_image
      };
      await createMember(memberData);
      await fetchMembers(); // Refresh the list
    } catch (err) {
      console.error('Error adding member:', err);
      // For now, just log the error. In a real app, show a toast or alert
    }
  };

  const handleOpenProfile = (member) => {
    navigate(`/members/${encodeURIComponent(member.full_name)}`);
  };

  const filtered = useMemo(() => {
    return members.filter((member) => {
      const matchesQuery =
        member.full_name.toLowerCase().includes(query.toLowerCase()) ||
        member.phone_number.toLowerCase().includes(query.toLowerCase()) ||
        member.branch.toLowerCase().includes(query.toLowerCase());
      const matchesType = planFilter === 'All' || member.membership_type === planFilter;
      return matchesQuery && matchesType;
    });
  }, [members, query, planFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const planFilters = ['All', 'Monthly', 'Daily'];

  const columns = [
    {
      key: 'profile_image',
      label: 'Picture',
      render: (value, row) => (
        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-neutral-700 flex items-center justify-center overflow-hidden">
          {value ? (
            <img
              src={value}
              alt={`${row.full_name} profile`}
              className="w-full h-full object-cover"
            />
          ) : (
            <svg
              className="w-6 h-6 text-gray-400 dark:text-neutral-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          )}
        </div>
      )
    },
    {
      key: 'full_name',
      label: 'Name',
      render: (value) => <span className="text-sm font-medium">{value}</span>
    },
    {
      key: 'phone_number',
      label: 'Mobile',
      render: (value) => <span className="text-sm">{value}</span>
    },
    {
      key: 'branch',
      label: 'Branch',
      render: (value) => <span className="text-sm">{value}</span>
    },
    {
      key: 'gender',
      label: 'Gender',
      render: (value) => (
        <span className="text-sm capitalize">{value}</span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />
    },
    {
      key: 'created_at',
      label: 'Created At',
      render: (value) => (
        <span className="text-sm">
          {new Date(value).toLocaleDateString()}
        </span>
      )
    },
    {
      key: 'created_by',
      label: 'Created By',
      render: (value) => <span className="text-sm">{value}</span>
    },
    {
      key: 'actions',
      label: 'Action',
      render: (value, row) => (
        <button
          onClick={() => handleOpenProfile(row)}
          className="text-xs px-3 py-1.5 rounded border border-blue-600 dark:border-blue-500 hover:border-blue-500 dark:hover:border-blue-400 transition-colors text-blue-700 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 font-medium"
        >
          Profile
        </button>
      )
    }
  ];

  return (
    <div className="h-full flex flex-col">
      <SectionHeader
        title="Members"
        subtitle="Search, filter and manage Fitness Jym members"
        right={
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="text-sm px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors shadow-sm"
          >
            + New member
          </button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-2 sm:items-center mb-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by name, phone, or branch"
        />
        <div className="flex gap-1">
          {planFilters.map((plan) => (
            <button
              key={plan}
              onClick={() => setPlanFilter(plan)}
              className={`px-2.5 py-1 rounded-full text-[10px] border transition-colors ${
                planFilter === plan
                  ? 'border-black dark:border-white text-black dark:text-white'
                  : 'border-gray-300 dark:border-neutral-800 text-gray-600 dark:text-neutral-400 hover:border-gray-400 dark:hover:border-neutral-500 hover:text-gray-800 dark:hover:text-neutral-100'
              }`}
            >
              {plan}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <Table columns={columns} data={pageItems} page={page} perPage={perPage} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>


      <AddMemberModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddMember}
      />
    </div>
  );
};

export default MembersPage;