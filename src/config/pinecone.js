const { Pinecone } = require('@pinecone-database/pinecone');

let pineconeClient = null;

const getPineconeClient = () => {
  if (!pineconeClient) {
    const apiKey = process.env.PINECONE_API_KEY;
    if (!apiKey || apiKey === 'your_pinecone_api_key_here') {
      console.warn('[VoltFix Pinecone Warning] PINECONE_API_KEY is missing or unconfigured in .env');
      return null;
    }
    pineconeClient = new Pinecone({ apiKey });
  }
  return pineconeClient;
};

module.exports = { getPineconeClient };
