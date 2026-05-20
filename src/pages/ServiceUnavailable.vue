<script setup lang="ts">
	import { useI18n } from 'vue-i18n';
	import { APP } from '@core/shared/config';

	const { t } = useI18n();
</script>

<template>
	<section class="not-found">
		<div class="not-found__container">
			<div class="not-found__body">
				<div>
					<div class="body-head">
						<h1>503</h1>
						<svg width="224" height="224" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" stroke="#E3E3E3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
						</svg>
					</div>

					<div class="body-content">
						<h2 class="body-title">{{ t('shared.serviceUnavailableTitle') }}</h2>
						<p>{{ t('shared.serviceUnavailableText') }}</p>
					</div>

					<a href="/" class="body-btn">
						{{ t('shared.serviceUnavailableBtn') }}
					</a>
				</div>
			</div>

			<div class="not-found__footer">
				<span class="footer-label">{{ APP.brand }}</span>
				<span class="icon-right">
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M15.042 21.672L13.684 16.6M13.684 16.6L11.174 18.825L11.743 9.355L16.97 17.272L13.684 16.6ZM12 2.25V4.5M17.834 4.666L16.243 6.257M20.25 10.5H18M7.757 14.743L6.167 16.333M6 10.5H3.75M7.757 6.257L6.167 4.667" stroke="#444157" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
					</svg>
				</span>
			</div>
		</div>
	</section>
</template>

<style scoped>
	.not-found {
		font-size: 16px;
		background-color: #ffffff;
		overflow-x: hidden;
		width: 100%;
		height: 100vh;
	}

	* {
		transition: all 0.3s;
		box-sizing: border-box;
		font-family: "Manrope", "Inter", -apple-system, sans-serif;
	}

	.icon-right {
		display: inline-block;
		margin-left: 8px;
	}

	.body-head {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.body-head h1 {
		color: #a8a5b8;
		font-size: 15rem;
		letter-spacing: 2.5px;
		font-weight: 900;
	}

	.body-head svg {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%) scale(8);
		z-index: -1;
	}

	.body-content h2 {
		font-size: 2rem;
		font-weight: 500;
		text-align: center;
		color: #2b293c;
		margin-bottom: 32px;
	}

	.body-content p {
		font-size: 1.25rem;
		max-width: 725px;
		text-align: center;
		margin-bottom: 48px;
	}

	.body-btn {
		padding: 12px;
		background-color: #f5f5f5;
		border: 1px solid #e0e2e8;
		color: #2b293c;
		border-radius: 12px;
		width: 100%;
		font-size: 1.5rem;
		display: block;
		text-align: center;
	}

	.body-btn:hover {
		background-color: #ffffff;
	}

	.not-found__container {
		margin: 0 auto;
		padding: 18px;
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		width: 100%;
	}

	.not-found__body {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		flex-grow: 1;
	}

	.not-found__footer {
		display: flex;
		justify-content: flex-end;
	}

	.not-found__footer span,
	.not-found__footer .footer-label {
		font-size: 14px;
		display: flex;
		align-items: center;
		font-weight: 500;
	}

	@media (max-width: 575.98px) {
		.body-head h1 { font-size: 6rem; }
		.body-content h2 { font-size: 1.5rem; }
		.body-content p { font-size: 1rem; padding: 0 16px; }
		.body-btn { font-size: 1rem; padding: 10px; }
		.not-found__footer { justify-content: center; text-align: center; }
	}

	@media (min-width: 576px) and (max-width: 767.98px) {
		.body-head h1 { font-size: 10rem; }
		.body-content h2 { font-size: 1.75rem; }
		.body-content p { font-size: 1.125rem; padding: 0 32px; }
	}

	@media (min-width: 768px) and (max-width: 991.98px) {
		.body-head h1 { font-size: 12rem; }
	}
</style>
