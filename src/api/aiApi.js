import axiosClient from './axiosClient';

export const requestDiagnosis = async (diagnosisData) => {
  return await axiosClient.post('/ai/diagnose', diagnosisData);
};

export const searchVectorDocs = async (searchData) => {
  return await axiosClient.post('/ai/vector-search', searchData);
};

export const fetchDiagnosisHistory = async () => {
  return await axiosClient.get('/ai/history');
};

export const predictBatteryHealthApi = async (batteryData) => {
  return await axiosClient.post('/ai/battery-health', batteryData);
};

export const troubleshootChatApi = async (chatData) => {
  return await axiosClient.post('/ai/troubleshoot', chatData);
};

export const interpretErrorCodeApi = async (errorData) => {
  return await axiosClient.post('/ai/error-code', errorData);
};

export const semanticPartSearchApi = async (searchData) => {
  return await axiosClient.post('/ai/parts/search', typeof searchData === 'string' ? { query: searchData } : searchData);
};

export const generateSmartQuoteApi = async (quoteData) => {
  return await axiosClient.post('/ai/quote', typeof quoteData === 'string' ? { description: quoteData } : quoteData);
};
