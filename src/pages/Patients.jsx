import { useState, useEffect } from 'react';
import axios from 'axios';
import PatientCard from '../components/PatientCard';
import SearchBar from '../components/SearchBar';
import PatientModal from '../components/PatientModal';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  const [newPatient, setNewPatient] = useState({ name:'', age:'', contact:'', email:'', city:'' });


  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        const data = res.data.map(u => ({
          id: u.id,
          name: u.name,
          age: Math.floor(Math.random() * 60) + 20,
          contact: u.phone,
          email: u.email,
          city: u.address.city
        }));
        setPatients(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch patients');
        setLoading(false);
      });
  }, []);


  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );


  const handleAddPatient = (e) => {
    e.preventDefault();
    if (!newPatient.name || !newPatient.age || !newPatient.contact) return;
    const patient = { id: patients.length + 1, ...newPatient };
    setPatients([...patients, patient]);
    setNewPatient({ name:'', age:'', contact:'', email:'', city:'' });
  };


  const handleDeletePatient = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this patient?");
    if (confirmDelete) {
      const updatedList = patients.filter(p => p.id !== id);
      setPatients(updatedList);
    }
  };

  if (loading) return <p style={{ textAlign:'center', marginTop:'20px' }}>Loading...</p>;
  if (error) return <p style={{ textAlign:'center', marginTop:'20px', color:'red' }}>{error}</p>;

  return (
    <div style={{ maxWidth:'1000px', margin:'0 auto', padding:'20px' }}>
      <h2 style={{ textAlign:'center' }}>Patients Dashboard</h2>


      <form onSubmit={handleAddPatient} style={{ margin:'20px 0', display:'flex', flexWrap:'wrap', gap:'10px', justifyContent:'center' }}>
        <input type="text" placeholder="Name" value={newPatient.name} onChange={e => setNewPatient({...newPatient, name:e.target.value})} required />
        <input type="number" placeholder="Age" value={newPatient.age} onChange={e => setNewPatient({...newPatient, age:e.target.value})} required />
        <input type="text" placeholder="Contact" value={newPatient.contact} onChange={e => setNewPatient({...newPatient, contact:e.target.value})} required />
        <input type="email" placeholder="Email" value={newPatient.email} onChange={e => setNewPatient({...newPatient, email:e.target.value})} />
        <input type="text" placeholder="City" value={newPatient.city} onChange={e => setNewPatient({...newPatient, city:e.target.value})} />
        <button type="submit" style={{ padding:'5px 10px', background:'white', color:'black', border:'none', borderRadius:'4px', cursor:'pointer' }}>
          Add Patient
        </button>
      </form>   

     
      <SearchBar search={search} setSearch={setSearch} />

   
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:'15px', margin:'20px 0' }}>
        {filteredPatients.map(p => (
          <PatientCard 
            key={p.id} 
            patient={p} 
            onViewDetails={() => setSelectedPatient(p)} 
            onDelete={() => handleDeletePatient(p.id)} 
          />
        ))}
      </div>

      {selectedPatient && (
        <PatientModal 
          patient={selectedPatient} 
          onClose={() => setSelectedPatient(null)} 
        />
      )}
    </div>
  );
}
