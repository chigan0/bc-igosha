import { createMask, phoneKzMask, urlMask } from '@bibizyanki/bc-vue-ui';

// БИН/ИИН — 12 цифр. Используется и для БИН юр. лиц, и для ИИН физ. лиц/руководителей.
export const binIinMask = createMask('############', { maxLen: 12, type: 'digits' });

// Отдельный алиас для мест, где семантически именно ИИН (физ. лицо), а не БИН/ИИН вперемешку.
export const iinMask = binIinMask;

// KZ IBAN (ИИК): "KZ" + 18 буквенно-цифровых символов = 20 символов (не только цифры —
// напр. KZ75601A291000344141). type: 'text' — иначе буквы срезаются как в digits-режиме.
// uppercase — иначе "kz..." не распознаётся как введённый prefix "KZ" и задваивается.
// emitFormatted — в modelValue должен уходить префикс "KZ" вместе с остальным значением.
export const ibanMask = { ...createMask('KZ' + '#'.repeat(18), { type: 'text' }, true), uppercase: true };

// Телефон КЗ, URL — реэкспорт из bc-vue-ui, чтобы все маски импортировались из одного места.
export { phoneKzMask, urlMask };
