import axios from 'axios';

const API_URL = '/api/leads/';

const getLeads = async (params = {}) => {
  const response = await axios.get(API_URL, { params });
  return response.data;
};

const getLeadById = async (id) => {
  const response = await axios.get(API_URL + id);
  return response.data;
};

const createLead = async (leadData) => {
  const response = await axios.post(API_URL, leadData);
  return response.data;
};

const updateLead = async (id, leadData) => {
  const response = await axios.put(API_URL + id, leadData);
  return response.data;
};

const deleteLead = async (id) => {
  await axios.delete(API_URL + id);
};

const convertLeadToContact = async (id) => {
  const response = await axios.post(API_URL + `${id}/convert`);
  return response.data;
};

const getLeadStats = async () => {
  const response = await axios.get(API_URL + 'stats');
  return response.data;
};

const leadService = {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
  convertLeadToContact,
  getLeadStats,
};

export default leadService;
