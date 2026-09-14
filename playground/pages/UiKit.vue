<script setup lang="ts">
	import { ref, watch, onMounted } from 'vue';
	import { BcScrollObserver } from "@bibizyanki/bc-vue-ui";
	import { PageFrame } from '@core/shared/ui';
	import { useSectionAnchor, useSecondaryTab } from '@core/shared';
	import Button from "../demos/Button.vue";
	import Input from '../demos/Input.vue';
	import DropDown from '../demos/DropDown.vue';
	import Tabs from '../demos/Tabs.vue';
	import Modal from '../demos/Modal.vue';
	import Table from '../demos/Table.vue';
	import Text from '../demos/Text.vue';
	import EmptyPlaceholder from '../demos/EmptyPlaceholder.vue';
	import Skeleton from '../demos/Skeleton.vue';
	import Checkbox from '../demos/Checkbox.vue';
	import Toggle from '../demos/Toggle.vue';
	import Textarea from '../demos/Textarea.vue';
	import FileUpload from '../demos/FileUpload.vue';
	import Alert from '../demos/Alert.vue';
	import LabelList from '../demos/LabelList.vue';
	import VerticalTabs from '../demos/VerticalTabs.vue';
	import Accordion from '../demos/Accordion.vue';

	const SECTION_IDS = [
		'buttons', 'input', 'dropdown', 'tabs', 'modal', 'table', 'text',
		'empty-placeholder', 'skeleton', 'checkbox', 'toggle', 'textarea', 'file-upload', 'alert', 'label-list',
		'vertical-tabs', 'accordion',
	];

	const { goTo } = useSectionAnchor();

	// route.meta.secondarySidebar (см. playground/main.ts) шлёт сюда key триггером —
	// страница сама решает, что с ним делать: тут просто доскроллить до секции.
	const { activeTab, tabTick, setTabSilent } = useSecondaryTab();
	watch(tabTick, () => {
		if (activeTab.value) goTo(activeTab.value);
	});

	// Scroll-spy — каскад BcScrollObserver (тот же примитив, что sticky-хедер в
	// PageFrame): по одному на секцию, offset = позиция секции внутри .page-frame__body.
	// @trigger('buttons') — проскроллили ДО начала секции → она текущая.
	// @untrigger('buttons') — проскроллили НАЗАД выше её начала → текущая предыдущая.
	// setTabSilent — только подсветка в сайдбаре, без goTo() (иначе скролл спайнил бы сам себя).
	const sectionOffsets = ref<number[]>(SECTION_IDS.map(() => Infinity));

	onMounted(() => {
		const container = document.querySelector<HTMLElement>('.page-frame__body');
		if (!container) return;

		const containerTop = container.getBoundingClientRect().top;
		sectionOffsets.value = SECTION_IDS.map((id) => {
			const el = document.getElementById(id);
			if (!el) return Infinity;
			return el.getBoundingClientRect().top - containerTop + container.scrollTop;
		});
	});

	const onSectionTrigger = (index: number) => setTabSilent(SECTION_IDS[index]);
	const onSectionUntrigger = (index: number) => setTabSilent(SECTION_IDS[Math.max(index - 1, 0)]);

	const breadcrumbsParams = {
		description: 'UI/KIT с примерами как что будет выглядить'
	}
</script>

<template>
	<page-frame
		class="ui-kit flex-col gap-42"
		enable-breadcrumbs
		:breadcrumbs-params=breadcrumbsParams
	>
		<!-- position:absolute — иначе пустой div от BcScrollObserver добавляет
		     лишний gap-42 в flex-col раскладку .ui-kit -->
		<bc-scroll-observer
			v-for="(id, i) in SECTION_IDS"
			:key="id"
			style="position: absolute;"
			scroll-target=".page-frame__body"
			:trigger-offset="sectionOffsets[i]"
			@trigger="onSectionTrigger(i)"
			@untrigger="onSectionUntrigger(i)"
		/>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="buttons" class="font-600 anchor">
					<a href="#buttons" class="anchor__hash" @click.prevent="goTo('buttons')">#</a>
					Кнопки
				</h1>
				<p>
					Базовый элемент — <code>BcBtn</code> из bc-vue-ui (корень — нативный
					<code>&lt;button&gt;</code>). Фирменный вид задаётся классами из <code>style.css</code>,
					не пропсами кита. Три независимые оси, комбинируются:
				</p>
				<ul>
					<li><code>.btn</code> — база: паддинг</li>
					<li><b>Форма</b> — <code>.btn-fill</code> (заливка) / <code>.btn-outline</code> (полая); читают цвет из <code>--btn-color</code></li>
					<li><b>Интент</b> — <code>.btn-danger</code> / <code>.btn-accept</code> / <code>.btn-warning</code> / <code>.btn-info</code> / <code>.btn-amber</code> / <code>.btn-neutral</code>; задают только <code>--btn-color</code>, без интента — брендовый</li>
					<li><b>Модификатор</b> — <code>.btn-borderless</code> убирает бордер поверх любой формы</li>
				</ul>
				<p>
					Пример: <code>class="btn btn-fill btn-danger"</code>. Иконки — <code>BcIconBtn</code>
					(<code>#icon</code>-слот, <code>icon-position</code>), меню — <code>BcDotsBtn</code>.
				</p>
			</div>
			<Button />
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="input" class="font-600 anchor">
					<a href="#input" class="anchor__hash" @click.prevent="goTo('input')">#</a>
					Поля ввода
				</h1>
				<p>
					<code>BcInput</code> — нативный <code>&lt;input&gt;</code> в обёртке
					<code>&lt;fieldset&gt;</code> (нужна для насечки под плавающий лейбл).
					<code>v-model</code>, ошибка выводится под полем.
				</p>
				<ul>
					<li><b>Floating label</b> — <code>floatingLabel</code> (по умолчанию <code>true</code>): <code>placeholder</code> всплывает при фокусе/значении; <code>:floating-label="false"</code> — обычный нативный placeholder</li>
					<li><b>Тип</b> — <code>type</code>: <code>text · number · digits · email · password · tel · url · search · date</code>. <code>number</code> фильтрует ввод и эмитит <code>number</code>, <code>digits</code> — только цифры строкой</li>
					<li><b>Иконка</b> — слот <code>#icon</code> + <code>icon-position</code> (<code>left</code>/<code>right</code>); паддинг и лейбл сами сдвигаются под иконку</li>
					<li><b>Actions</b> — <code>clearable</code> рисует крестик; слот <code>#actions</code> (даёт <code>{ clear, hasValue }</code>) — под свои кнопки, напр. показ пароля</li>
					<li><b>Маска</b> — <code>:mask</code>: <code>phoneKzMask</code>, <code>anyDeskMask</code>, <code>createMask(tpl)</code></li>
					<li><b>Валидация</b> — <code>required</code>, <code>minLen</code>, <code>maxLen</code>, <code>equalLength</code>, <code>email</code>; внутренняя ошибка по blur (dirty-gated), <code>externalErrorMessage</code> её перебивает; событие <code>@valid-change</code> на смене валидности</li>
					<li><b>Ещё</b> — <code>readonly</code>, <code>capitalize</code>, <code>debounce</code>, <code>default</code></li>
				</ul>
				<p>
					Стилизация — токенами <code>--bc-input-*</code> на классе-обёртке
					(<code>--bc-input-padding-x/y</code>, <code>--bc-input-font-weight</code>,
					<code>--bc-input-border-*</code>, <code>--bc-input-box-width</code>, <code>--bc-placeholder-*</code>).
					Публичное API через <code>ref</code>: <code>isValid()</code>, <code>validate()</code>, <code>reset()</code>.
				</p>
			</div>

			<Input/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="dropdown" class="font-600 anchor">
					<a href="#dropdown" class="anchor__hash" @click.prevent="goTo('dropdown')">#</a>
					Выпадающий список
				</h1>
				<p>
					Два компонента под разные задачи: <code>BcDropdown</code> — одиночный выбор
					(<code>modelValue: OptionKey | null</code>), <code>BcMultiSelect</code> — множественный
					(<code>modelValue: OptionKey[]</code>). API у них разный:
				</p>
				<ul>
					<li><b>BcDropdown</b> — строковые <code>key-attr</code>/<code>placeholder-attr</code> (дефолт <code>"key"</code>/<code>"placeholder"</code>), читает поля прямо из объекта опции</li>
					<li><b>BcMultiSelect</b> — функции <code>option-key</code>/<code>option-label</code> (без них — тот же дефолт <code>key</code>/<code>placeholder</code>, но обычно нужны свои поля, как <code>id</code>/<code>name</code> тут)</li>
					<li><b>Общее</b> — <code>searchable</code>, <code>loading</code>, <code>readonly</code>, <code>required</code>, <code>externalErrorMessage</code>; у <code>BcMultiSelect</code> ещё <code>max</code>/<code>min</code></li>
					<li><b>Слоты</b> — <code>BcDropdown</code>: <code>#head</code>, <code>#reset</code>, <code>#option</code>. <code>BcMultiSelect</code>: <code>#chip</code>, <code>#option</code>, <code>#footer</code> — полная замена вёрстки, пример ниже</li>
					<li><b>Размер</b> — те же <code>.field-sm/md/lg</code>, что у <code>BcInput</code></li>
				</ul>
			</div>

			<DropDown/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="tabs" class="font-600 anchor">
					<a href="#tabs" class="anchor__hash" @click.prevent="goTo('tabs')">#</a>
					Табы
				</h1>
				<p>
					<code>BcTabs</code> — <code>v-model</code> + <code>items: { key, placeholder }[]</code>.
				</p>
			</div>

			<Tabs/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="modal" class="font-600 anchor">
					<a href="#modal" class="anchor__hash" @click.prevent="goTo('modal')">#</a>
					Модалка
				</h1>
				<p>
					<code>Modal</code> — <code>v-model</code> (boolean), слоты <code>#head</code>,
					дефолтный, <code>#footer</code>.
				</p>
			</div>

			<Modal/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="table" class="font-600 anchor">
					<a href="#table" class="anchor__hash" @click.prevent="goTo('table')">#</a>
					Таблица
				</h1>
				<p>
					<code>BcTable</code> — async, грузит строки через <code>loader</code>
					(<code>(page, filters) =&gt; Promise&lt;LoadResult&gt;</code>), не принимает
					готовый массив напрямую. <code>schema: TableColumn[]</code> — колонки.
				</p>
			</div>

			<Table/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="text" class="font-600 anchor">
					<a href="#text" class="anchor__hash" @click.prevent="goTo('text')">#</a>
					Текст
				</h1>
				<p>
					<code>BcText</code> — обрезает текст по <code>limit</code> (символы) или
					<code>lines</code> (предложения), кнопка-тоггл появляется только если реально обрезалось.
				</p>
			</div>

			<Text/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="empty-placeholder" class="font-600 anchor">
					<a href="#empty-placeholder" class="anchor__hash" @click.prevent="goTo('empty-placeholder')">#</a>
					Пустое состояние
				</h1>
				<p><code>BcEmptyPlaceholder</code> — иллюстрация + заголовок/подзаголовок для пустых списков.</p>
			</div>
			<EmptyPlaceholder/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="skeleton" class="font-600 anchor">
					<a href="#skeleton" class="anchor__hash" @click.prevent="goTo('skeleton')">#</a>
					Скелетон
				</h1>
				<p><code>Skeleton</code> — оборачивает контент, <code>is-loading</code> переключает шиммер вместо содержимого.</p>
			</div>
			<Skeleton/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="checkbox" class="font-600 anchor">
					<a href="#checkbox" class="anchor__hash" @click.prevent="goTo('checkbox')">#</a>
					Чекбокс
				</h1>
				<p><code>BcCheckbox</code> — <code>v-model</code> (boolean или массив, если несколько чекбоксов на один список), <code>label</code>.</p>
			</div>
			<Checkbox/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="toggle" class="font-600 anchor">
					<a href="#toggle" class="anchor__hash" @click.prevent="goTo('toggle')">#</a>
					Тумблер
				</h1>
				<p><code>BcToggle</code> — <code>v-model</code> (boolean), <code>label</code>.</p>
			</div>
			<Toggle/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="textarea" class="font-600 anchor">
					<a href="#textarea" class="anchor__hash" @click.prevent="goTo('textarea')">#</a>
					Многострочное поле
				</h1>
				<p>
					<code>BcTextarea</code> — как <code>BcInput</code>, но многострочный: <code>rows</code>, та же валидация
					(<code>required</code>/<code>minLen</code>/<code>maxLen</code>, внутренняя ошибка по blur либо
					<code>externalErrorMessage</code> с бэка — красит и бордер, и placeholder). Счётчик символов рисуется
					сам, как только задан <code>maxLen</code> — подсвечивается при превышении.
				</p>
				<ul>
					<li><b>Description</b> — <code>description</code> (текст) в футере рядом со счётчиком; можно переопределить слотом <code>#description</code></li>
					<li><b>Очистка</b> — <code>clearable</code> рисует крестик в правом верхнем углу, стирает значение в <code>null</code></li>
					<li><b>Disabled</b> — <code>disabled</code>, настоящий нативный (в отличие от <code>readonly</code>): не фокусируется, не валидируется, крестик не рисуется</li>
				</ul>
			</div>
			<Textarea/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="file-upload" class="font-600 anchor">
					<a href="#file-upload" class="anchor__hash" @click.prevent="goTo('file-upload')">#</a>
					Загрузка файлов
				</h1>
				<p><code>BcFileUpload</code> — без <code>v-model</code>, слушай <code>@select</code>; лимиты через <code>max-files</code>/<code>max-size</code> (МБ).</p>
			</div>
			<FileUpload/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="alert" class="font-600 anchor">
					<a href="#alert" class="anchor__hash" @click.prevent="goTo('alert')">#</a>
					Алерт
				</h1>
				<p>
					<code>useBcAlert()</code> — singleton-стор уведомлений (<code>success</code>/<code>error</code>/
					<code>warning</code>/<code>info</code>, либо <code>add(type, message, options)</code>).
					<code>BcAlertContainer</code> — один на приложение (телепортится в <code>&lt;body&gt;</code>,
					<code>position</code>: <code>top-right</code> по умолчанию); рендерит очередь, авто-закрытие
					по <code>duration</code> (мс, пауза при наведении), <code>persistent</code> — без авто-закрытия.
				</p>
			</div>
			<Alert/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="label-list" class="font-600 anchor">
					<a href="#label-list" class="anchor__hash" @click.prevent="goTo('label-list')">#</a>
					Список label/value
				</h1>
				<p>
					<code>BcLabelList</code> — список пар «лейбл: значение» для детальных карточек/просмотра
					записи. <code>fields: LabelListField[]</code>, каждое поле — <code>label</code> + <code>value</code>.
				</p>
				<ul>
					<li><b>Вложенность</b> — <code>children</code> рекурсивно рендерит вложенный <code>BcLabelList</code>, сворачивается по клику, состояние запоминается в <code>localStorage</code> (<code>storage-key</code> — префикс ключа)</li>
					<li><b>Значения</b> — <code>boolean</code> рисуется галочкой/крестиком, <code>null</code>/<code>''</code> — «Не указано», <code>link</code> — ссылкой (<code>blank</code> — в новой вкладке), <code>copy</code> — через <code>BcCopyWrapper</code></li>
					<li><b>Ещё</b> — <code>info</code> — тултип рядом со значением; <code>labelPending</code>/<code>valPending</code> — skeleton отдельно на лейбл и значение</li>
					<li><b>Слоты</b> — <code>#label-{key}</code>/<code>#value-{key}</code> (по <code>field.key</code>) — полная замена вёрстки конкретного поля</li>
				</ul>
			</div>
			<LabelList/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="vertical-tabs" class="font-600 anchor">
					<a href="#vertical-tabs" class="anchor__hash" @click.prevent="goTo('vertical-tabs')">#</a>
					Вертикальные табы
				</h1>
				<p>
					<code>BcVerticalTabs</code> — боковая навигация с деревом вкладок (<code>tabs: VerticalTabItem[]</code>,
					<code>key</code>/<code>label</code>/<code>icon</code>/<code>children</code>), справа — контент активной.
					Без <code>v-model</code> сам держит активный таб (по умолчанию — первый лист дерева).
				</p>
				<ul>
					<li><b>Контент</b> — именованные слоты по <code>key</code> листа, либо один default-слот, если нужен доступ к <code>{ activeKey, activeTab }</code> сразу для всех вкладок</li>
					<li><b>Группы</b> — <code>children</code> рисует вложенное дерево со сворачиванием; <code>defaultExpanded</code> (по умолчанию <code>true</code>) — раскрыты ли группы изначально</li>
					<li><b>Монтирование</b> — по умолчанию все вкладки смонтированы сразу (<code>v-show</code>); <code>lazy</code> — монтирует лист только после первого захода; <code>keepAlive: false</code> — размонтирует при уходе (без памяти состояния)</li>
					<li><b>Память</b> — <code>memory: 'url' | 'localStorage'</code> запоминает активный таб между визитами, как у <code>BcTabs</code></li>
				</ul>
			</div>
			<VerticalTabs/>
		</section>

		<section class="flex-col gap-24">
			<div class="doc">
				<h1 id="accordion" class="font-600 anchor">
					<a href="#accordion" class="anchor__hash" @click.prevent="goTo('accordion')">#</a>
					Аккордеон
				</h1>
				<p>
					<code>BcAccordion</code> + <code>BcAccordionItem</code> — composition-паттерн (как <code>Modal</code>):
					пункты — свободные дети в default-слоте, а не элементы <code>items</code>-массива, состояние
					прокидывается через provide/inject. <code>v-model</code> на <code>BcAccordion</code>.
				</p>
				<ul>
					<li><b>Режим</b> — по умолчанию открыт один пункт (<code>modelValue: string | null</code>), повторный клик закрывает; <code>multiple</code> — несколько сразу (<code>modelValue: string[]</code>)</li>
					<li><b>Заголовок</b> — слот <code>#header</code> (scoped: <code>{ isOpen }</code>) на каждом <code>BcAccordionItem</code>, либо проп <code>title</code> для простого текста без слота</li>
					<li><b>Тело</b> — default-слот, разворачивается плавно по высоте (общий <code>useCollapseAnimation</code>, тот же что у <code>BcLabelList</code>)</li>
					<li><b>Disabled</b> — на <code>BcAccordionItem</code> (точечно, один пункт) либо на самом <code>BcAccordion</code> (сразу все, тот же стиль приглушения)</li>
				</ul>
			</div>
			<Accordion/>
		</section>

	</page-frame>
</template>

<style scoped>
	.ui-kit{
		max-width: 900px;
	}

	.ui-kit section{
		padding-bottom: 24px;
		border-bottom: 1px solid #e4e4e4;
	}

	.doc{
		--doc-measure: 100ch;
	}
</style>
