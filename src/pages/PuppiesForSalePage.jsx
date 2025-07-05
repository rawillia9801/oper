import React from 'react';
import { Helmet } from 'react-helmet';
import { Navigate } from 'react-router-dom';


const PuppiesForSalePage = () => {
  return (
    <>
      <Helmet>
        <title>Puppies For Sale - Redirecting</title>
        <meta name="description" content="Redirecting to our available puppies page." />
      </Helmet>
      <Navigate to="/available-puppies" replace />
    </>
  );
};

export default PuppiesForSalePage;