import { useState, useEffect } from 'react'; 
import axiosInstance from '../axiosConfig';
import InternshipForm from '../components/InternshipForm';
import InternshipList from '../components/InternshipList';
import { useAuth } from '../context/AuthContext';

const Internships = () => {
  const { user } = useAuth();
  const [internships, setInternships] = useState([]);
  const [editingInternship, setEditingInternship] = useState(null);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const response = await axiosInstance.get('/api/internships', {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setInternships(response.data);
      } catch (error) {
        alert('Failed to fetch internships.');
      }
    };

    fetchInternships();
  }, [user]);

  return (
    <div className="container mx-auto p-6">
      <InternshipForm
        internships={internships}
        setInternships={setInternships}
        editingInternship={editingInternship}
        setEditingInternship={setEditingInternship}
      />
      <InternshipList 
        internships={internships} 
        setInternships={setInternships} 
        setEditingInternship={setEditingInternship} 
      />
    </div>
  );
};

export default Internships;
