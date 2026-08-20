import { createPermDirective } from './createPermDirective';

// Инверс v-can: элемент виден, когда прав НЕТ (например, блок "нет доступа" рядом с v-can-блоком).
export const vCant = createPermDirective(true);
