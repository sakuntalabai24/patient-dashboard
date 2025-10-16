export default function PatientModal({ patient, onClose }) {
    const fieldStyle = {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '8px 10px',
      margin: '8px 0',
      border: '1px solid #ddd',
      borderRadius: '6px',
      backgroundColor: '#f9f9f9',
      fontSize: '0.95rem'
    };
  
    return (
      <div style={{
        position:'fixed', top:0, left:0, right:0, bottom:0,
        background:'rgba(0,0,0,0.6)',
        display:'flex', justifyContent:'center', alignItems:'center',
        zIndex: 1000
      }}>
        <div style={{ 
          background:'white', 
          padding:'25px 20px', 
          borderRadius:'12px', 
          width:'320px', 
          maxWidth: '90%',
          textAlign:'left',
          boxShadow: '0 8px 20px rgba(0,0,0,0.25)'
        }}>
          <h2 style={{ textAlign:'center', marginBottom:'15px', color:'#185a9d' }}>{patient.name}</h2>
  
          <div style={fieldStyle}>
            <span>Age:</span>
            <span>{patient.age}</span>
          </div>
          <div style={fieldStyle}>
            <span>Contact:</span>
            <span>{patient.contact}</span>
          </div>
          <div style={fieldStyle}>
            <span>Email:</span>
            <span>{patient.email}</span>
          </div>
          <div style={fieldStyle}>
            <span>City:</span>
            <span>{patient.city}</span>
          </div>
  
          <button 
            onClick={onClose} 
            style={{ 
              marginTop:'15px', 
              width:'100%',
              padding:'8px 0', 
              background:'#43cea2', 
              color:'white', 
              border:'none', 
              borderRadius:'6px', 
              cursor:'pointer',
              fontWeight: 500
            }}>
            Close
          </button>
        </div>
      </div>
    );
  }
  