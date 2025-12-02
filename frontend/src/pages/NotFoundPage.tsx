import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => (
  <div style={{textAlign:'center',padding:'3em'}}>
    <h2>404 - Page Not Found!</h2>
    <Link to="/">Go to Home</Link>
  </div>
);
export default NotFoundPage;
