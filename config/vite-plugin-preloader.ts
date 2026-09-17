import type { Plugin } from 'vite';

const MESSAGES = [
	'Прогружаем ландшафт...',
	'Синхронизируем реестр...',
	'Будим подрядчиков...',
	'Считаем этажи...',
	'Проверяем БИН/ИИН...',
	'Сверяем договора...',
	'Загружаем объекты...',
	'Уточняем у архитектора...',
	'Готовим сметы...',
	'Согласовываем с заказчиком...',
	'Ищем ручку, которая пишет...',
	'Объясняем прорабу, почему по чертежу не так...',
	'Ждем, пока Егор обновит node_modules...',
	'Обходим блокировку egov...',
	'Переделываем ТЗ, потому что «мы передумали»...',
	'Стираем пыль с монитора сметчика...',
	'Уговариваем бэкенд выдать координаты...',
	'Ищем, куда делись 400 квадратных метров...',
	'Звоним в техподдержку. Нам очень дорог их звонок...',
	'Собираем подписи. Все, кроме главной...',
	'Посыпаем сервер святой водой...',
	'Выслушиваем «А почему так долго?» от ПМа...',
	'Игнорируем правки в дизайне...',
	'Складываем оригами из актов выполненных работ...',
	'Ждем, пока согласуют бюджет на печенье...',
	'Интегрируем костыли в несущие конструкции...',
	'Проходим СЭС, пожарных и здравый смысл...',
	'Ищем виноватого...',
	'Назначаем крайним стажера...',
	'Всё упало, поднимаем вручную...',
];

const MSG_STEP_MS = 2200;
const FADE_MS = 300;

const PRELOADER_HTML = `
<div id="bc-pre">
	<svg class="bc-ring" viewBox="0 0 48 48" fill="none" width="48" height="48">
		<circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,.1)" stroke-width="2.5"/>
		<circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,.75)" stroke-width="2.5"
			stroke-linecap="round" stroke-dasharray="30 96"/>
	</svg>
	<div class="bc-msgs">
		<span id="bc-msg"></span>
	</div>
</div>
<script>
(function(){
	var msgs = ${JSON.stringify(MESSAGES)};
	var i = 0;
	var el = document.getElementById('bc-msg');
	function next(){
		el.classList.remove('bc-msg--on');
		setTimeout(function(){
			el.textContent = msgs[i % msgs.length];
			el.classList.add('bc-msg--on');
			i++;
		}, ${FADE_MS});
	}
	next();
	setInterval(next, ${MSG_STEP_MS});
})();
<\/script>`;

const PRELOADER_STYLE = `
<style id="bc-pre-style">
	body { margin: 0; background: #0a0a0a; }
	#bc-pre {
		position: fixed;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 24px;
		background: #0a0a0a;
		z-index: 30041207;
	}
	.bc-ring { animation: bc-spin .9s linear infinite; }
	@keyframes bc-spin { to { transform: rotate(360deg); } }
	.bc-msgs {
		height: 20px;
		width: 320px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	#bc-msg {
		text-align: center;
		font-family: system-ui, -apple-system, sans-serif;
		font-size: .875rem;
		color: rgba(255,255,255,.45);
		opacity: 0;
		transform: translateY(6px);
		transition: opacity ${FADE_MS}ms ease, transform ${FADE_MS}ms ease;
	}
	#bc-msg.bc-msg--on {
		opacity: 1;
		transform: translateY(0);
	}
</style>`;

export function bcPreloader(options: { preloaderFreeze?: boolean } = {}): Plugin {
	return {
		name: 'bc-preloader',
		transformIndexHtml(html) {
			const withStyle = html.replace('</head>', `${PRELOADER_STYLE}\n</head>`);
			if (options.preloaderFreeze) {
				return withStyle.replace('</body>', `${PRELOADER_HTML}\n</body>`);
			}
			return withStyle.replace('<div id="bc">', `<div id="bc">\n${PRELOADER_HTML}`);
		},
	};
}

export default bcPreloader;