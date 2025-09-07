import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../axiosConfig';

const InternshipForm = ({ internships, setInternships, editingInternship, setEditingInternship }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({ 
    title: '', 
    company: '', 
    startDate: '', 
    endDate: '' 
  });

  useEffect(() => {
    if (editingInternship) {
      setFormData({
        title: editingInternship.title,
        company: editingInternship.company,
        startDate: editingInternship.startDate,
        endDate: editingInternship.endDate,
      });
    } else {
      setFormData({ title: '', company: '', startDate: '', endDate: '' });
    }
  }, [editingInternship]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingInternship) {
        const response = await axiosInstance.put(`/api/internships/${editingInternship._id}`, formData, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setInternships(internships.map((i) => (i._id === response.data._id ? response.data : i)));
      } else {
        const response = await axiosInstance.post('/api/internships', formData, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setInternships([...internships, response.data]);
      }
      setEditingInternship(null);
      setFormData({ title: '', company: '', startDate: '', endDate: '' });
    } catch (error) {
      alert('Failed to save internship.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 shadow-md rounded mb-6">
      <h1 className="text-2xl font-bold mb-4">
        {editingInternship ? 'Internship Form: Edit Internship' : 'Internship Form: Create Internship'}
      </h1>

      <input
        type="text"
        placeholder="Internship Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        className="w-full mb-4 p-2 border rounded"
      />

      <input
        type="text"
        placeholder="Company Name"
        value={formData.company}
        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
        className="w-full mb-4 p-2 border rounded"
      />

      <input
        type="date"
        value={formData.startDate}
        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
        className="w-full mb-4 p-2 border rounded"
      />

      <input
        type="date"
        value={formData.endDate}
        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
        className="w-full mb-4 p-2 border rounded"
      />

      <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
        {editingInternship ? 'Update Internship' : 'Create Internship'}
      </button>
    </form>
  );
};

export default InternshipForm;
