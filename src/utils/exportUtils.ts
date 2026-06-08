import html2canvas from 'html2canvas';
import type { ShoppingItem, Vegetable } from '../types';

function formatDateYYYYMMDD(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

export async function exportAsImage(elementId: string, filename?: string): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  const canvas = await html2canvas(element, {
    backgroundColor: '#ffffff',
    scale: 2,
    useCORS: true,
  });

  const link = document.createElement('a');
  link.download = filename || `买菜清单_${formatDateYYYYMMDD(new Date())}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function generateShareText(items: ShoppingItem[], vegetables: Vegetable[]): string {
  const vegetableMap = new Map(vegetables.map(v => [v.id, v]));
  const lines: string[] = ['今日买菜清单：'];

  items.forEach((item, index) => {
    const vegetable = vegetableMap.get(item.vegetableId);
    if (vegetable) {
      lines.push(`${index + 1}. ${vegetable.name} x${item.quantity}`);
    }
  });

  return lines.join('\n');
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand('copy');
    document.body.removeChild(textarea);
    return success;
  }
}

export function downloadDataAsJSON(data: unknown, filename: string): void {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
