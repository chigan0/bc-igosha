<script setup lang="ts">
	import { useI18n } from 'vue-i18n';
	import { useRouter } from 'vue-router';
	import { BcBtn } from '@bibizyanki/bc-vue-ui';
	import { APP, AUTH } from '@core/shared/config';

	const { t } = useI18n();
	const router = useRouter();

	const goHome = () => router.push(AUTH.redirects.afterLogin);
</script>

<template>
	<section class="not-found">
		<div class="not-found__container">
			<div class="not-found__body">
				<div>
					<div class="body-head">
						<h1>404</h1>
						<svg width="224" height="224" viewBox="0 0 224 224" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M105.427 147.927L171.5 214C177.167 219.486 184.762 222.524 192.649 222.46C200.536 222.396 208.081 219.235 213.658 213.658C219.235 208.081 222.396 200.536 222.46 192.649C222.524 184.762 219.486 177.167 214 171.5L147.394 104.894M105.427 147.927L133.715 113.587C137.307 109.235 142.101 106.492 147.405 104.905C153.639 103.047 160.586 102.775 167.159 103.319C176.02 104.08 184.926 102.51 192.993 98.7662C201.059 95.0223 208.007 89.234 213.146 81.9758C218.285 74.7175 221.437 66.2416 222.288 57.3892C223.14 48.5367 221.662 39.6155 218.001 31.5107L180.873 68.65C174.661 67.2136 168.977 64.0619 164.469 59.5536C159.961 55.0453 156.809 49.3617 155.373 43.15L192.501 6.022C184.396 2.36092 175.475 0.882829 166.622 1.73441C157.77 2.586 149.294 5.73765 142.036 10.8766C134.777 16.0156 128.989 22.9632 125.245 31.0301C121.501 39.097 119.932 48.0026 120.693 56.8633C121.724 69.058 119.888 82.522 110.447 90.2967L109.291 91.26M105.427 147.927L52.67 211.994C50.1131 215.111 46.932 217.658 43.3313 219.471C39.7307 221.284 35.7903 222.323 31.7638 222.521C27.7373 222.719 23.7139 222.072 19.9526 220.621C16.1913 219.171 12.7754 216.948 9.92483 214.098C7.07423 211.247 4.85207 207.831 3.40137 204.07C1.95068 200.309 1.3036 196.285 1.50177 192.259C1.69995 188.232 2.739 184.292 4.55204 180.691C6.36508 177.091 8.91194 173.91 12.0287 171.353L89.5147 107.546L42.9687 61H27L1.50003 18.5L18.5 1.5L61 27V42.9687L109.28 91.2487L89.5034 107.535M184.25 184.25L154.5 154.5M31.1594 192.75H31.25V192.841H31.1594V192.75Z" stroke="#E3E3E3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
						</svg>
					</div>

					<div class="body-content">
						<h2 class="body-title">{{ t('shared.notFoundTitle') }}</h2>

						<p>
							{{ t('shared.notFoundText') }}
						</p>
					</div>

					<BcBtn @click="goHome" class="body-btn">
						<span class="icon-left">
							<svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M8.25 16L0.75 8.5L8.25 1" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
							</svg>
						</span>

						{{ t('shared.goBack') }}
					</BcBtn>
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
		background-color: #ffffff !important;
		overflow-x: hidden;
		width: 100%;
		height: 100vh;
	}

	* {
		transition: all 0.3s;
		box-sizing: border-box;
		font-family: "Inter", -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;
	}

	.icon-left,
	.icon-right {
		display: inline-block;
	}
	.icon-left {
		margin-right: 8px;
	}
	.icon-right {
		margin-left: 8px;
	}

	.body-head {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.body-head h1 {
		color: #a8a5b8 !important;
		font-size: 15rem;
		letter-spacing: 2.5px;
		font-weight: 900;
	}
	.body-head svg {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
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

	/* ========= Медиазапросы ========= */

	@media (max-width: 575.98px) {
		.body-head h1 {
			font-size: 6rem;
		}
		.body-content h2 {
			font-size: 1.5rem;
		}
		.body-content p {
			font-size: 1rem;
			padding: 0 16px;
		}
		.body-btn {
			font-size: 1rem;
			padding: 10px;
		}
		.not-found__footer {
			justify-content: center;
			text-align: center;
		}
	}

	@media (min-width: 576px) and (max-width: 767.98px) {
		.body-head h1 {
			font-size: 10rem;
		}
		.body-content h2 {
			font-size: 1.75rem;
		}
		.body-content p {
			font-size: 1.125rem;
			padding: 0 32px;
		}
	}

	@media (min-width: 768px) and (max-width: 991.98px) {
		.body-head h1 {
			font-size: 12rem;
		}
	}
</style>