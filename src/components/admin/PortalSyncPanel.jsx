import React from 'react';
import { Zap, CheckCircle, XCircle, Loader2 } from 'lucide-react';

const PortalSyncPanel = ({ status }) => {
  return (
    <div className="card p-6">
      <h2 className="text-2xl font-serif text-primary mb-4 flex items-center"><Zap className="mr-3" /> Portal Integration</h2>
      <p className="text-text-secondary mb-6">This feature automatically adds new puppies from this website to your external portal at <code className="bg-secondary/20 px-1 rounded">portal.swvachihuahua.com</code>.</p>
      
      <div className="mb-6">
        <h3 className="font-semibold text-lg text-text-primary mb-2">Connection Status</h3>
        <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/10">
          {status.loading ? (
            <Loader2 className="animate-spin text-primary" />
          ) : status.configured ? (
            <CheckCircle className="text-green-500" />
          ) : (
            <XCircle className="text-destructive" />
          )}
          <div>
            <p className="font-semibold">
              {status.loading ? "Checking..." : status.configured ? "Connected" : "Not Configured"}
            </p>
            <p className="text-sm text-text-secondary">
              {status.loading ? "Verifying portal credentials..." : status.configured ? "Ready to sync new puppies automatically." : "Portal sync is disabled. Please configure API settings."}
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-lg text-text-primary mb-2">How to Configure</h3>
        <div className="prose prose-sm max-w-none text-text-secondary space-y-2">
          <p>To enable automatic syncing, you need to provide API credentials from your portal provider.</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Log in to your portal's administration dashboard (not this website's admin panel).</li>
            <li>Navigate to the API settings or developer section.</li>
            <li>Generate or find your <strong>API Key</strong> and the <strong>API endpoint URL</strong> for creating new puppies.</li>
            <li>Contact me (Hostinger Horizons) with the API URL and API Key.</li>
            <li>I will securely store these credentials to activate the connection for you.</li>
          </ol>
          <p>Once configured, any new puppy you add here will instantly appear in your portal, streamlining your workflow for payments and logistics.</p>
        </div>
      </div>
    </div>
  );
};

export default PortalSyncPanel;