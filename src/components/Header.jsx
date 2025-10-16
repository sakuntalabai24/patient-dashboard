import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 20px', background:'#4f46e5', color:'white' }}>
      <h1>Jarurat Care</h1>
      <nav>
        <Link to="/" style={{ margin:'0 10px', color:'white', textDecoration:'none' }}>Home</Link>
        <Link to="/patients" style={{ margin:'0 10px', color:'white', textDecoration:'none' }}>Patients</Link>
        <Link to="/about" style={{ margin:'0 10px', color:'white', textDecoration:'none' }}>About</Link>
      </nav>
    </header>
  );
}
