import type { BaseStore } from "./common.type";

export interface UserRef {
	uuid:       string;
	email:      string;
	username:   string | null;
	firstName: string | null;
	lastName:  string | null;
	phone:      string | null;
	avatar:     string | null;
}

export interface Profile extends UserRef {
	isSuperuser: boolean;
	permissions:  string[];
}

export interface AuthState {
	accessToken: string | null;
	isSubscribed: boolean;
	initialized: boolean;
}

export interface UserState extends BaseStore, Omit<Profile, 'uuid' | 'email'> {
	uuid:  string | null;
	email: string | null;
}
