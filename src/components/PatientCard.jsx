export default function PatientCard({ patient, onViewDetails, onDelete }) {
    return (
      <div style={{ border:'1px solid #ddd', padding:'15px', borderRadius:'8px', textAlign:'center', background:'#f9f9f9' }}>
        <h3>{patient.name}</h3>
        <p>Age: {patient.age}</p>
        <p>Contact: {patient.contact}</p>
        <div style={{ display:'flex', justifyContent:'center', gap:'10px', marginTop:'10px' }}>
          <button 
            onClick={onViewDetails} 
            style={{ padding:'5px 10px', background:'#4f46e5', color:'white', border:'none', borderRadius:'4px', cursor:'pointer' }}>
            View
          </button>
          <button 
            onClick={onDelete} 
            style={{ padding:'5px 10px', background:'red', color:'white', border:'none', borderRadius:'4px', cursor:'pointer' }}>
            Delete
          </button>
        </div>
      </div>
    );
  }
  