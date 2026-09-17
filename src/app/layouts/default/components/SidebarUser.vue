<script setup lang="ts">
	import { ref, computed, inject, type Ref } from 'vue';
	import { useI18n } from 'vue-i18n';
	import { BcBtn, BcTooltip } from "@bibizyanki/bc-vue-ui"
	import { UserCircleIcon, ArrowRightStartOnRectangleIcon, UserIcon } from '@heroicons/vue/24/outline';
	import { BcDotsBtn, BcTabs } from '@core/shared/ui';
	import { useClickOutside, useLocale, formatUserName } from '@core/shared';
	import { useAuthStore, toLogin, useUserStore, CurrentUserAvatar } from '@core/entities/session';

	const { t } = useI18n();

	const authStore = useAuthStore();
	const userStore = useUserStore();
	const { currentLang, languages, switchLang } = useLocale();

	const langTabs = languages.map(l => ({ key: l.key, placeholder: l.label }));
	const menuOpen = ref(false);
	const sidebarUserRef = ref<HTMLElement | null>(null);

	useClickOutside(sidebarUserRef, () => { menuOpen.value = false });

	const displayName = computed(() =>
		formatUserName({ lastName: userStore.lastName, firstName: userStore.firstName, username: userStore.username }, t('shared.anonymous'))
	);

	const displayRole = computed(() => {
		if (userStore.isSuperuser) return t('shared.admin');
		return userStore.email || '';
	});

	const profileUrl = import.meta.env.VITE_PROFILE_URL as string;

	const isMini = inject<Ref<boolean>>('sidebarMini', ref(false));

	const logout = () => {
		authStore.logout();
	};
</script>

<template>
	<div class="sidebar-user-wrapper flex-col gap-8">
		<!-- Lang toggle -->
		<bc-tabs
			class="lang-toggle"
			:items="langTabs"
			:model-value="currentLang.key"
			@change="switchLang($event as any)"
		/>

		<!-- User -->
		<div class="sidebar-user flex-center gap-10" ref="sidebarUserRef">
			<template v-if="authStore.isAuthenticated">
				<Transition name="user-menu">
					<div v-show="menuOpen" class="sidebar-user__menu">
						<div class="sidebar-user__menu-container">
							<!-- <button class="menu-item flex-y-center gap-8" @click="avatarModalRef?.open(); menuOpen = false">
								<CameraIcon class="icon size-18" />
								<span>{{ t('shared.changeAvatar') }}</span>
							</button> -->
							<a class="menu-item flex-y-center gap-8" :href="profileUrl" target="_blank" rel="noopener noreferrer">
								<UserIcon class="icon size-18" />
								<span>{{ t('shared.myProfile') }}</span>
							</a>
							<button class="menu-item flex-y-center gap-8" @click="logout">
								<ArrowRightStartOnRectangleIcon class="icon size-18" />
								<span>{{ t('shared.logout') }}</span>
							</button>
						</div>
					</div>
				</Transition>

				<BcTooltip :text="displayName" :deg="90" :gap="12" :disabled="!isMini">
					<CurrentUserAvatar style="--avatar-size: 40px" />
				</BcTooltip>
				<div class="user-info grow-1 flex-col gap-4">
					<h6>{{ displayName }}</h6>
					<span class="sub-shade-1 font-0d69">{{ displayRole }}</span>
				</div>

				<div class="user-action flex-center">
					<bc-dots-btn class="user-action__more-btn" @click="menuOpen = !menuOpen"></bc-dots-btn>
				</div> 
			</template>

			<template v-else>
				<Transition name="user-menu">
					<div v-show="menuOpen" class="sidebar-user__menu">
						<div class="sidebar-user__menu-container">
							<bc-btn class="menu-item flex-y-center gap-8" @click="toLogin">
								<ArrowRightStartOnRectangleIcon class="icon size-18" />
								<span>{{ t('shared.login') }}</span>
							</bc-btn>
						</div>
					</div>
				</Transition>

				<div class="user-avatar user-avatar--guest flex-center">
					<UserCircleIcon class="icon size-28" /> 
				</div>
				<div class="user-info grow-1 flex-col gap-4">
					<h6>{{ t('shared.guest') }}</h6>
					<span class="sub-shade-1 font-0d69">{{ t('shared.notAuthorized') }}</span>
				</div>
				
				<div class="user-action flex-center">
					<bc-dots-btn class="user-action__more-btn" @click="menuOpen = !menuOpen"></bc-dots-btn>
				</div>
			</template>
		</div>

	</div>
</template>

<style scoped>
	/* Lang toggle — override BcTabs vars */
	.lang-toggle{
		--border-color: transparent;
		--container-radius: 10px;
		--container-padding: 2px;
		--item-padding: 6px 0;
		--item-radius: 8px;
		--font-size: .75rem;
		--non-active-text-color: rgba(255, 255, 255, .45);
		--active-bg: rgba(255, 255, 255, .12);
		--active-text-color: #fff;
		--container-bg: rgba(255, 255, 255, .06);
	}

	/* User block */
	.sidebar-user{
		background-color: #131415;
		min-height: 64px;
		border-radius: 16px;
		padding: 12px;
		position: relative;
	}

	.user-avatar{
		width: 42px;
		height: 42px;
		background: var(--color-white);
		border-radius: 50%;
	}

	.user-info{
		width: 20px;
		color: var(--color-white);
	}

	.user-info > h6{
		font-size: 12px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}


	.user-action > svg{
		width: 20px;
		height: 20px;
		color: var(--color-white);
	}

	.menu-item{
		width: 100%;
		padding: 8px 12px;
		border: none;
		background: none;
		border-radius: var(--radius-base);
		cursor: pointer;
		font-size: .875rem;
		color: var(--color-text);
		transition: background .2s;
	}

	.menu-item:hover{
		background: var(--grey-50);
	}


	.sidebar-user-wrapper.sidebar-nav-mini .lang-toggle{
		display: none;
	}

	.sidebar-user-wrapper.sidebar-nav-mini .sidebar-user{
		background-color: unset;
		padding: 0;
		border-radius: 0;
	}

	.sidebar-user-wrapper.sidebar-nav-mini .user-action,
	.sidebar-user-wrapper.sidebar-nav-mini .user-info,
	.sidebar-user-wrapper.sidebar-nav-mini .sidebar-user__menu{
		display: none;
	}

	.user-action__more-btn{
		--bc-dots-btn-bg: #131415;
		--bc-dots-btn-border: #131415;
		--bc-dots-btn-dot-cl: #fff;
		/* --bc-dots-btn-w: 20px;
		--bc-dots-btn-h: 20px */
	}

	/* User menu */
	.sidebar-user__menu{
		position: absolute;
		width: 100%;
		border-radius: var(--radius-base);
		background-color: #fff;
		bottom: 0;
		padding: 8px 10px;
		margin-bottom: 32.5%;
		z-index: 300;
	}

	.sidebar-user__menu-container{
		max-height: 250px;
		overflow-x: auto;
	}

	/* User menu transition */
	.user-menu-enter-active,
	.user-menu-leave-active {
		transition: opacity .25s ease, transform .25s ease;
	}

	.user-menu-enter-from,
	.user-menu-leave-to {
		opacity: 0;
		transform: translateY(8px);
	}
</style>
