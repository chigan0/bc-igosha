import type { Ref } from "vue";

export function priceStyle(price: number | string, toInt: boolean = false): string {
	if (toInt) {
		price = parseInt(price as string, 10);
	}

	const numericPrice = typeof price === 'string' ? parseFloat(price) : price;

	return isFinite(numericPrice) && numericPrice > 0
		? numericPrice.toLocaleString('ru-RU')
		: '0';
}

export function updateSum<T extends Record<string, any>>(
	item: T,
	keys: { price?: keyof T; quantity?: keyof T; total?: keyof T } = {}
): void 
{
	const priceKey = (keys.price ?? 'price') as keyof T;
	const quantityKey = (keys.quantity ?? 'quantity') as keyof T;
	const totalKey = (keys.total ?? 'total') as keyof T;

	const price = Number(item[priceKey]) || 0;
	const quantity = Number(item[quantityKey]) || 0;

	// Обновляем total
	item[totalKey] = (price * quantity) as T[keyof T];
}

/**
 * Форматирует строку с цифрами по переданной маске.
 * 
 * @param value - строка с цифрами
 * @param mask - маска, например "+7 XXX XXX-XX-XX"
 * @returns отформатированная строка
 */
export function formatByMask(value: string, mask: string): string {
	// Убираем все символы кроме цифр
	const digits = value.replace(/\D/g, '');
	let result = '';
	let digitIndex = 0;

	for (let i = 0; i < mask.length; i++) {
		if (mask[i] === 'X') {
			result += digits[digitIndex] ?? '_';
			digitIndex++;
		} else {
			result += mask[i];
		}
	}

	return result;
}

export function formatPhoneNumber(phone: string | null | undefined, mask = '+7 XXX XXX-XX-XX'): string {
	if (!phone) return '';
	return formatByMask(phone, mask);
}

/**
 * Обновляет элемент в массиве по ключу, либо добавляет его, если не найден.
 * @param items - реактивный массив (Ref)
 * @param newItem - новый элемент для вставки/обновления
 * @param key - ключ для сравнения (по умолчанию "uuid")
 */
export function upsertItem<T extends Record<string, any>>(
	items: Ref<T[]>,
	newItem: T,
	key: keyof T = "uuid"
) {
	const index = items.value.findIndex(item => item[key] === newItem[key]);

	if (index !== -1) {
		items.value[index] = newItem;
	} else {
		items.value.push(newItem);
	}
}


export function mediaUrl(path: string | null | undefined, fallback?: string): string | undefined {
	if (!path) return fallback;
	return path;
}

/**
 * Открывает путь в новой вкладке (относительно текущего origin).
 * @param path - путь с query-параметрами, напр. "/applications/review?applications_opened_row=..."
 */
export function openInNewTab(path: string): void {
	window.open(`${window.location.origin}${path}`, '_blank');
}


export const useShare = () => {
	const shareToPlatform = (platform: 'whatsapp' | 'telegram', message: string, url: string) => {
		let shareUrl = ''

		if (platform === 'whatsapp') {
			shareUrl = `https://wa.me/?text=${encodeURIComponent(`${message} ${url}`)}`
		} else if (platform === 'telegram') {
			shareUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(message)}`
		}

		open(shareUrl, '_blank')
	}

	return {
		shareToPlatform
	}
}