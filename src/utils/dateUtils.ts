import type { SolarTerm } from '../data/solarTerms';
import { solarTerms } from '../data/solarTerms';
import { monthNames } from '../types';

export function getCurrentMonth(): number {
  return new Date().getMonth() + 1;
}

export function getMonthName(month: number): string {
  return monthNames[month - 1] || '';
}

export function getCurrentDate(): Date {
  return new Date();
}

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
}

export function getSolarTermByDate(date: Date): SolarTerm | null {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const monthTerms = solarTerms.filter(term => term.month === month);

  for (const term of monthTerms) {
    const dateRange = term.date.match(/(\d+)月(\d+)-(\d+)日/);
    if (dateRange) {
      const startDay = parseInt(dateRange[2], 10);
      const endDay = parseInt(dateRange[3], 10);
      if (day >= startDay && day <= endDay) {
        return term;
      }
    }
  }

  return null;
}

export function isInSeason(seasonMonths: number[], month: number): boolean {
  return seasonMonths.includes(month);
}

export function getSeasonName(month: number): string {
  if (month >= 3 && month <= 5) {
    return '春';
  } else if (month >= 6 && month <= 8) {
    return '夏';
  } else if (month >= 9 && month <= 11) {
    return '秋';
  } else {
    return '冬';
  }
}

export function getMonthRangeText(months: number[]): string {
  if (months.length === 0) return '';

  const sorted = [...months].sort((a, b) => a - b);
  const ranges: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === prev + 1) {
      prev = sorted[i];
    } else {
      ranges.push(start === prev ? `${start}月` : `${start}-${prev}月`);
      start = sorted[i];
      prev = sorted[i];
    }
  }

  ranges.push(start === prev ? `${start}月` : `${start}-${prev}月`);

  return ranges.join(', ');
}
