import serverless from 'serverless-http';
import app from '../../server.js';

// Wrap the Express app as a single Netlify Function.
// The redirect in netlify.toml sends every request here.
export const handler = serverless(app);
