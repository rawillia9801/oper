import React from 'react';

const PortalSyncDebug = ({ data }) => {
  if (!data) return null;

  return (
    <div className="mt-6 p-4 rounded-lg bg-gray-800 text-white">
      <h3 className="font-bold text-lg mb-2 text-yellow-400">DEBUG: Data Sent to Portal</h3>
      <pre className="text-xs whitespace-pre-wrap break-all">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
};

export default PortalSyncDebug;