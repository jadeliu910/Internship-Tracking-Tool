import { useAuth } from '../context/AuthContext';
import axiosInstance from '../axiosConfig';

const InternshipList = ({ internships, setInternships, setEditingInternship }) => {
  const { user } = useAuth();

  const handleDelete = async (internshipId) => {
    try {
      await axiosInstance.delete(`/api/internships/${internshipId}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setInternships(internships.filter((i) => i._id !== internshipId));
    } catch (error) {
      alert('Failed to delete internship.');
    }
  };

  return (
    <div>
      {internships.map((i) => (
        <div key={i._id} className="bg-gray-100 p-4 mb-4 rounded shadow">
          <h2 className="font-bold">{i.title}</h2>
          <p>{i.company}</p>
          <p className="text-sm text-gray-500">Start Date: {new Date(i.startDate).toLocaleDateString()}</p>
          <div className="mt-2">
            <button onClick={() => setEditingInternship(i)} className="mr-2 bg-yellow-500 text-white px-4 py-2 rounded">
              Edit
            </button>
            <button onClick={() => handleDelete(i._id)} className="bg-red-500 text-white px-4 py-2 rounded">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InternshipList;