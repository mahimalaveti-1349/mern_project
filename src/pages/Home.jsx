import { Link } from 'react-router-dom';
import './myApp.css';
export default function Home() {
  return (
    <div style={{ padding: '20px' }} className='back'>
      <h1>Welcome to Student App</h1>
      <p>This app lets you view student details.</p>
      <Link to="/students">View Students</Link>
    </div>
  );
}