<script setup lang="ts">
	import { version } from 'vue';
	import { PageFrame } from '@core/shared/ui';
	import { BcBtn } from '@bibizyanki/bc-vue-ui';

	const features = [
		{ k: 'auth', v: 'токен · refresh · guard · permissions' },
		{ k: 'layout', v: 'сайдбар · шапка · брейдкрамбы' },
		{ k: 'router', v: 'createCoreRouter + auth-guard' },
		{ k: 'useCrud', v: 'fetch / create / update / remove по entity' },
		{ k: 'useSchemaForm', v: 'форма из DRF OPTIONS' },
		{ k: 'bootstrap()', v: 'единая точка входа' },
	];

	const layers = ['bc.reset', 'bc.utils', 'bc.theme', 'app'];
</script>

<template>
	<page-frame class="home">
		<div class="wrap">

			<!-- ========== hero ========== -->
			<header class="hero">
				<div class="hero__text">
					<div class="hero__tag">bc-igosha · dev playground</div>
					<h1 class="hero__title">Core Dashboard Framework</h1>
					<p class="hero__lead">
						Ядро дашборда, которое проекты подключают как исходник.
						Эта страница — локальный стенд: гоняем компоненты и стили без реального хоста.
					</p>
					<div class="hero__actions">
						<router-link to="/ui">
							<bc-btn class="hero__cta">Открыть UI Kit →</bc-btn>
						</router-link>
						<span class="hero__meta">Vue {{ version }}</span>
					</div>
				</div>

				<div class="hero__diagram" aria-hidden="true">
					<div class="ring ring--2">
						<span class="ring__cap"><b>2</b> host / родитель</span>
						<div class="ring ring--1">
							<span class="ring__cap"><b>1</b> bc-igosha</span>
							<div class="ring ring--0">
								<span class="ring__cap"><b>0</b> bc-vue-ui</span>
							</div>
						</div>
					</div>
				</div>

				<div class="hero__glow" aria-hidden="true" />
			</header>

			<!-- ========== features ========== -->
			<section class="sec">
				<h2 class="sec__title">Что внутри</h2>
				<div class="feat">
					<div v-for="f in features" :key="f.k" class="feat__card">
						<code class="feat__k">{{ f.k }}</code>
						<span class="feat__v">{{ f.v }}</span>
					</div>
				</div>
			</section>

			<!-- ========== two columns: connect + layers ========== -->
			<div class="cols">
				<section class="sec">
					<h2 class="sec__title">Как хост подключает</h2>
					<pre class="code"><span class="c-cm">// package.json</span>
<span class="c-st">"dependencies"</span>: &#123;
  <span class="c-st">"bc-igosha"</span>: <span class="c-st">"file:./packages/bc-igosha"</span>
&#125;

<span class="c-cm">// vite.config.ts</span>
<span class="c-kw">import</span> &#123; bcIgosha &#125; <span class="c-kw">from</span> <span class="c-st">'bc-igosha/vite'</span>

plugins: [vue(), <span class="c-fn">bcIgosha</span>()]</pre>
					<p class="note">
						<code>bc-vue-ui</code> — <code>file:</code>-зависимость, симлинк в <code>node_modules</code>.
						Алиасы руками не нужны: резолв через <code>exports</code> кита.
					</p>
				</section>

				<section class="sec">
					<h2 class="sec__title">CSS · каскадные слои</h2>
					<div class="layers">
						<template v-for="(l, i) in layers" :key="l">
							<span class="pill" :class="{ 'pill--win': l === 'app' }">{{ l }}</span>
							<span v-if="i < layers.length - 1" class="lt">‹</span>
						</template>
					</div>
					<p class="note">
						Порядок объявлен в <code>style.css</code> и не зависит от того, когда
						<code>initBcUi()</code> подтянет CSS кита. Слой <code>app</code> всегда сильнее,
						<code>reset</code> — всегда внизу.
					</p>
					<div class="mini">
						<span class="mini__row"><b>!important</b> → <b>слой</b> → специфичность → порядок</span>
					</div>
				</section>
			</div>

			<footer class="foot">
				рендер через <code>bootstrap()</code> из <code>@core/bootstrap</code>
			</footer>
		</div>
	</page-frame>
</template>

<style scoped>
	.wrap {
		width: 100%;
		max-width: 1120px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 40px;
		padding: 8px 0 48px;
	}

	code {
		font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
	}

	/* ================= hero ================= */
	.hero {
		position: relative;
		overflow: hidden;
		display: grid;
		grid-template-columns: 1.4fr 1fr;
		gap: 40px;
		align-items: center;
		padding: 48px 48px;
		border-radius: 24px;
		color: #fff;
		background: linear-gradient(130deg, #2f3585 0%, #262536 58%, #1b1a22 100%);
		box-shadow: 0 30px 70px -30px rgba(47, 53, 133, .55);
	}

	.hero__glow {
		position: absolute;
		inset: auto -100px 60% auto;
		width: 340px;
		height: 340px;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(103, 108, 195, .5), transparent 70%);
		pointer-events: none;
	}

	.hero__text { position: relative; z-index: 1; }

	.hero__tag {
		font-size: .72rem;
		font-weight: 600;
		letter-spacing: .16em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, .6);
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
	}

	.hero__title {
		margin: 16px 0 0;
		font-size: 2.6rem;
		font-weight: 700;
		line-height: 1.08;
		letter-spacing: -.02em;
		max-width: 14ch;
	}

	.hero__lead {
		margin: 18px 0 0;
		max-width: 46ch;
		font-size: 1rem;
		line-height: 1.62;
		color: rgba(255, 255, 255, .76);
	}

	.hero__actions {
		display: flex;
		align-items: center;
		gap: 18px;
		margin-top: 28px;
	}

	.hero__cta {
		background: #fff;
		color: #23223a;
		border: none;
		font-weight: 600;
		padding: 12px 22px;
		border-radius: 11px;
		transition: transform .2s ease, box-shadow .2s ease;
	}

	.hero__cta:hover {
		transform: translateY(-2px);
		box-shadow: 0 14px 30px -10px rgba(0, 0, 0, .45);
		background: #fff;
		color: #23223a;
	}

	.hero__meta {
		font-size: .8rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		color: rgba(255, 255, 255, .5);
	}

	/* nested rings diagram */
	.hero__diagram {
		position: relative;
		z-index: 1;
		display: flex;
		justify-content: center;
	}

	.ring {
		position: relative;
		border-radius: 18px;
		border: 1px solid rgba(255, 255, 255, .18);
		background: rgba(255, 255, 255, .04);
		backdrop-filter: blur(2px);
	}

	.ring--2 { padding: 34px 22px 22px; width: 100%; }
	.ring--1 { padding: 34px 20px 20px; border-color: rgba(151, 156, 227, .5); background: rgba(103, 108, 195, .12); }
	.ring--0 { padding: 30px 18px 18px; border-color: rgba(151, 156, 227, .9); background: rgba(103, 108, 195, .22); }

	.ring__cap {
		position: absolute;
		top: 10px;
		left: 14px;
		font-size: .74rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		color: rgba(255, 255, 255, .82);
		display: flex;
		align-items: center;
		gap: 7px;
	}

	.ring__cap b {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 18px;
		height: 18px;
		border-radius: 6px;
		background: rgba(255, 255, 255, .16);
		font-size: .68rem;
	}

	/* ================= section ================= */
	.sec__title {
		font-size: .78rem;
		font-weight: 700;
		letter-spacing: .1em;
		text-transform: uppercase;
		color: var(--color-primary-muted, #8893BD);
		margin-bottom: 18px;
	}

	.note {
		margin: 16px 0 0;
		font-size: .88rem;
		line-height: 1.65;
		color: var(--grey-700);
	}

	.note code,
	.feat__k,
	.foot code {
		font-size: .84em;
		background: var(--grey-25);
		border: 1px solid var(--grey-100);
		border-radius: 5px;
		padding: .12em .4em;
	}

	/* ================= features ================= */
	.feat {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 12px;
	}

	.feat__card {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 18px;
		border: 1px solid var(--grey-100);
		border-radius: 14px;
		background: var(--color-white);
		transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
	}

	.feat__card:hover {
		transform: translateY(-3px);
		border-color: var(--color-primary-500-2, #676CC3);
		box-shadow: 0 16px 30px -18px rgba(47, 53, 133, .35);
	}

	.feat__k {
		width: max-content;
		font-size: .84rem;
		font-weight: 600;
		color: var(--color-primary-600);
	}

	.feat__v {
		font-size: .84rem;
		color: var(--grey-700);
		line-height: 1.5;
	}

	/* ================= two-col row ================= */
	.cols {
		display: grid;
		grid-template-columns: 1.1fr .9fr;
		gap: 28px;
		align-items: start;
	}

	.code {
		margin: 0;
		padding: 22px 24px;
		overflow-x: auto;
		border-radius: 16px;
		background: #1b1a22;
		border: 1px solid #2c2b36;
		color: #d7d7e0;
		font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
		font-size: .8rem;
		line-height: 1.8;
	}

	.c-cm { color: #6b6a7d; }
	.c-st { color: #9db9ff; }
	.c-kw { color: #c792ea; }
	.c-fn { color: #82d9c8; }

	.layers {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 8px;
	}

	.pill {
		padding: 8px 15px;
		border-radius: 999px;
		border: 1px solid var(--grey-200);
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: .8rem;
		color: var(--grey-700);
		background: var(--color-white);
	}

	.pill--win {
		border-color: transparent;
		color: #fff;
		background: linear-gradient(135deg, #4769F2, #676CC3);
		box-shadow: 0 8px 18px -6px rgba(71, 105, 242, .55);
	}

	.lt {
		color: var(--grey-400);
		font-size: 1rem;
	}

	.mini {
		margin-top: 16px;
		padding: 12px 14px;
		border-radius: 10px;
		background: var(--grey-25);
		border: 1px solid var(--grey-100);
	}

	.mini__row {
		font-size: .78rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		color: var(--grey-700);
	}

	.mini__row b { color: var(--color-primary-600); }

	/* ================= foot ================= */
	.foot {
		padding-top: 24px;
		border-top: 1px solid var(--grey-100);
		font-size: .8rem;
		color: var(--grey-600);
	}

	/* ================= responsive ================= */
	@media (max-width: 960px) {
		.hero {
			grid-template-columns: 1fr;
			padding: 40px 32px;
		}
		.hero__diagram { max-width: 420px; }
		.cols { grid-template-columns: 1fr; }
		.feat { grid-template-columns: repeat(2, 1fr); }
	}

	@media (max-width: 560px) {
		.hero { padding: 30px 22px; }
		.hero__title { font-size: 2rem; }
		.feat { grid-template-columns: 1fr; }
	}
</style>
