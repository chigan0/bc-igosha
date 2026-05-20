export const decodeTokenPayload = (token: string) => {
	try {
		const payload = token.split('.')[1]
		if (!payload) return null
		const decodedPayload = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
		return JSON.parse(decodedPayload)
	} catch (e) {
		console.error('Ошибка при парсинге токена', e)
		return null
	}
} 

export const getTokenRefreshDelay = (token: string, bufferSeconds = 10): number | null => {
	const payload = decodeTokenPayload(token)
	if (!payload || !payload.exp) return null

	return (payload.exp * 1000) - Date.now() - bufferSeconds * 1000;
}

export const isTokenValid = (token: string, bufferSeconds = 10) => {
	const delay = getTokenRefreshDelay(token, bufferSeconds);
	return delay !== null && delay > 0;
};
