import axios from 'axios'

const api = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL, // берем URL из .env
	withCredentials: true,
	headers: {
		'Content-Type': 'application/json'
	},
})

export default api
