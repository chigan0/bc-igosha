<script setup lang="ts">
	import { onMounted, onBeforeUnmount, ref, provide } from 'vue';
	import { useRoute } from 'vue-router';
	import { EElemSize, mediaUrl } from '@core/shared';
	import { LogoBlock, TheToTopButton, BcAlertContainer } from '@core/shared/ui';
	import { APP, SIDEBAR } from '@core/shared/config';
	import { useUserStore, CurrentUserAvatar } from '@core/entities/session';
	import SidebarNav from './components/SidebarNav.vue';
	import SidebarUser from './components/SidebarUser.vue';
	import { Bars3Icon } from '@heroicons/vue/24/outline';

	// ================================ Variables ================================

	const mainBlock = ref<HTMLElement | null>(null);
	const layoutRef = ref<HTMLElement | null>(null);

	const toTopState = ref(false);
	const scrollPercentState = ref(0);

	const route = useRoute();
	const miniSidebarState = ref<boolean>(localStorage.getItem(SIDEBAR.localStorageKey) === 'true');
	const mobileMenuOpen = ref(false);
	const userStore = useUserStore();

	provide('sidebarMini', miniSidebarState);

	let defaultSidebarWidth = "";

	const sidebarCssVars = {
		'--sidebar-active-color': SIDEBAR.style.activeColor,
		'--sidebar-active-bg': SIDEBAR.style.activeBg,
		'--sidebar-hover-bg': SIDEBAR.style.hoverBg,
		'--sidebar-divider-color': SIDEBAR.style.dividerColor,
		'--sidebar-transition': SIDEBAR.style.transitionDuration,
		'--sidebar-item-padding': SIDEBAR.style.itemPadding,
		'--sidebar-icon-size': SIDEBAR.style.iconSize,
		'--sidebar-font-size': SIDEBAR.style.fontSize,
		'--sidebar-section-gap': SIDEBAR.style.sectionGap,
		'--sidebar-item-gap': SIDEBAR.style.itemGap,
	};

	// ================================ Functions ================================

	const scrollToTop = () =>
		mainBlock.value?.scrollTo?.({ top: 0, behavior: 'smooth' });

	const handleScroll = () => {
		const container = mainBlock.value;
		if (!container) return;

		const { scrollTop, scrollHeight, clientHeight } = container;
		const scrollableHeight = scrollHeight - clientHeight;
		
		toTopState.value = scrollTop > 150; 
		scrollPercentState.value = scrollableHeight 
			? Math.round((scrollTop / scrollableHeight) * 100) 
			: 0;
	};

	const toggleSidebar = () => {
		const layout = layoutRef.value;
		if (!layout) return;

		miniSidebarState.value = !miniSidebarState.value;
		localStorage.setItem(SIDEBAR.localStorageKey, String(miniSidebarState.value));

		if (miniSidebarState.value) {
			// мини-версия
			layout.style.setProperty("--sidebar-width", SIDEBAR.miniWidth);
		} else {
			layout.style.setProperty("--sidebar-width", defaultSidebarWidth);
			// layout.style.setProperty("--sidebar-hidden-layer", defaultSidebarHiddenLayer);
		}
	};

	// ========================== Mounter && BeforeUnmount ==========================

	onMounted(() => {
		const layout = layoutRef.value;
		if (layout) {
			const styles = getComputedStyle(layout);

			defaultSidebarWidth =
				styles.getPropertyValue("--sidebar-width").trim() || SIDEBAR.defaultWidth;

			if (miniSidebarState.value) {
				layout.style.setProperty("--sidebar-width", SIDEBAR.miniWidth);
			}
		}

		mainBlock.value?.addEventListener('scroll', handleScroll);
	});

	onBeforeUnmount(() => {
		mainBlock.value?.removeEventListener('scroll', handleScroll);
	});
</script>


<template>
    <bc-alert-container />

    <the-to-top-button
        :is-visible="toTopState"
        :scroll-percent="scrollPercentState"
        @scroll-to-top="scrollToTop"
    />

	<div class="layout flex" ref="layoutRef" :class="{ 'no-sidebar': route.meta.noSidebar, 'no-footer': route.meta.noFooter }">
		<aside v-if="!route.meta.noSidebar" class="sidebar flex-col" :class="{'sidebar-min': miniSidebarState, 'sidebar-mobile-open': mobileMenuOpen}" :style="sidebarCssVars">
			<div class="sidebar-logo sidebar-container flex-between-y-center">
				<logo-block 
					v-show="!miniSidebarState"
					:sub-title="false"
					:logo-box-size="EElemSize.SMALL" 
					:logo-title-size="EElemSize.SMALL" 
				/>

				<svg @click="toggleSidebar" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="c-pointer sidebar-btn--desktop">
					<path
						stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
						d="M5.58083 0.75V14.5M0.75 3.66667C0.75 2.89312 1.05729 2.15125 1.60427 1.60427C2.15125 1.05729 2.89312 0.75 3.66667 0.75H11.5833C12.3569 0.75 13.0987 1.05729 13.6457 1.60427C14.1927 2.15125 14.5 2.89312 14.5 3.66667V11.5833C14.5 12.3569 14.1927 13.0987 13.6457 13.6457C13.0987 14.1927 12.3569 14.5 11.5833 14.5H3.66667C2.89312 14.5 2.15125 14.1927 1.60427 13.6457C1.05729 13.0987 0.75 12.3569 0.75 11.5833V3.66667Z"
					/>
				</svg>
				<svg @click="mobileMenuOpen = false" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="c-pointer sidebar-btn--mobile-close">
					<path stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
				</svg>

				</div>

			<nav class="sidebar-nav grow-1 sidebar-container">
				<sidebar-nav :class="{ 'sidebar-nav-mini': miniSidebarState }" @navigate="mobileMenuOpen = false" />
			</nav>

			<div class="sidebar-user-area sidebar-container">
				<sidebar-user :class="{ 'sidebar-nav-mini': miniSidebarState }"/>
			</div>
		</aside>

		<main class="main" ref="mainBlock">
			<div class="flex-col grow-1" style="background: #fff;">
				<div class="grow-1 flex-col main-body">
					<!-- :class="{ 'container-padding': !route.meta.noPadding }" -->
					<div class="content-block">
						<slot></slot>
						<router-view v-slot="{ Component, route: r }">
							<keep-alive>
								<component :is="Component" v-if="r.meta.keepAlive" :key="r.path" />
							</keep-alive>
							<component :is="Component" v-if="!r.meta.keepAlive" :key="r.path" />
						</router-view>
					</div>
				</div>

				<footer v-if="!route.meta.noFooter" class="footer sub-text--500 w-100">
					<div class="container-padding">
						<div class="flex-between-y-center gap-12 footer__desc-bl">
							<p class="font-0d875">{{ APP.copyright }}</p>
							<ul class="flex font-0d875 gap-12">
								<li>{{ APP.brand }}</li>
							</ul>
						</div>

						<div class="mobile-bar flex-between-y-center">
							<ul class="mobile-bar__items">
								<div
									class="mobile-bar-item"
									@click="mobileMenuOpen = !mobileMenuOpen"
								>
									<bars-3-icon class="icon size-6"/>
									<span class="font-0d875">Меню</span>
								</div>
							</ul>

							<div class="grow-1 mobile-bar__logo text-center font-1d25">
								<strong class="font-900">OKS</strong> <span>Group</span>
							</div>

							<CurrentUserAvatar style="--avatar-size: 32px" />
						</div>
					</div>
				</footer>
			</div>
		</main>
	</div>
</template>

<style scoped>
	.mobile-bar{ display: none; }

	.mobile-bar-item{
		display: flex;
		align-items: center;
		flex-direction: column;
		justify-content: center;
		gap: 4px;
		width: max-content;
		cursor: pointer;
	}

	body{
		background-color: #1C1B22 !important;
	}

	.mobile-bar__logo{
		padding-left: 25%;
		padding-right: 25%;
	}

	/* --- Base & Variables --- */
	/*
	* Здесь определяются основные CSS-переменные и стили для корневого элемента layout.
	*/
	.layout {
		--sidebar-width: 280px;
		--sidebar-hidden-layer: 50px;
		--color-secondary: #A7A7A7;
		--footer-height: 60px;
	}

	.layout.no-footer {
		--footer-height: 0px;
	}

	/* --- Utility Containers --- */
	/*
	* Вспомогательные классы-контейнеры, которые используются в разных частях приложения.
	*/
	.box-container {
		padding: 18px 48px;
	}

	.sidebar-container {
		padding: 18px 20px;
	}

	.sidebar-logo{
		min-height: 75px;
		height: max-content;
	}

	.sidebar-logo svg{
		color: var(--color-white);
		width: 18px;
		height: 18px;
	}

	.sidebar-nav{
    	max-height: calc(100vh - 120px - 85px);
	}

	/* --- Main Content Area --- */
	/*
	* Стили для основной контентной части, которая находится справа от сайдбара.
	*/
	.no-sidebar .main {
		margin-left: 0;
		border-radius: 0;
	}

	.main {
		/* margin-left: calc(var(--sidebar-width) - var(--sidebar-hidden-layer)); */
		margin-left: var(--sidebar-width);
		height: 100vh; /* Для демонстрации прокрутки */
		background-color: var(--color-white);
		border-radius: 24px 0 0 24px;
		overflow: hidden;
		transition: all .3s;
	}

	/* --- Sidebar Component --- */
	/*
	* Большая секция стилей для боковой панели (сайдбара) и всех его внутренних частей.
	*/
	.sidebar {
		background-color: var(--color-sidebar-bg);
		position: fixed;
		left: 0;
		top: 0;
		height: 100vh;
		width: var(--sidebar-width);
		/* padding-right: var(--sidebar-hidden-layer); */
		transition: all .3s;
		z-index: 3004;
	}

	.sidebar-min .sidebar-nav{
		padding: 8px;
	}

	.sidebar-min .sidebar-logo{
		justify-content: center;
	}

	.sidebar-user-area {
		height: max-content;
	}

	.main-body{
		max-height: calc(100vh - var(--footer-height));
	}

	.footer{
		position: relative;
		height: var(--footer-height);
	    border-top: 1px solid var(--gray-25);
	}

	.footer > div{
		background-color: var(--color-white);
		/* border-top: 1px solid var(--gray-50); */
	}

	.footer__desc-bl{
		padding-top: 4px;
	}

	.sidebar-btn--mobile-close { display: none; }

	/* --- Mobile (<=1100px) --- */
	@media (max-width: 1100px) {
		.layout {
			--sidebar-width: 100% !important;
			--footer-height: 70px;
		}
		.footer{ height: unset; position: fixed; bottom: 0; }
		.footer__desc-bl{ display: none; }
		.mobile-bar { display: flex;}
		.sidebar { transform: translateX(-100%);}
		.sidebar.sidebar-mobile-open { transform: translateX(0);}
		.sidebar-btn--desktop { display: none; }
		.sidebar-btn--mobile-close { display: block; }

		.main {
			border-radius: 0;
			margin-left: 0;
		}
	}
</style>