import api from './apiClient'

export async function getIncidents() {
  return api.get('/incidents')
}

export async function getIncidentById(id) {
  return api.get(`/incidents/${id}`)
}