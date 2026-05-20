export interface UserNameParts {
	firstName?: string | null;
	lastName?:  string | null;
	username?:  string | null;
	email?:     string | null;
}

export const formatUserName = (user: UserNameParts | null | undefined, fallback = '—'): string => {
	if (!user) return fallback;
	return [user.lastName, user.firstName].filter(Boolean).join(' ') || user.username || user.email || fallback;
};
