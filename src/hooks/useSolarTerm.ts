import { useMemo } from 'react';
import {
  getSolarTermByDate,
  getCurrentDate,
  getCurrentMonth,
  getSeasonName,
  formatDate as formatDateUtil,
} from '../utils/dateUtils';
import { solarTerms } from '../data/solarTerms';
import { SolarTerm } from '../types';

export function useSolarTerm() {
  const currentDate = getCurrentDate();
  const currentMonth = getCurrentMonth();

  const currentTerm = useMemo(() => {
    return getSolarTermByDate(currentDate);
  }, [currentDate]);

  const currentMonthTerms = useMemo(() => {
    return solarTerms.filter((term) => term.month === currentMonth);
  }, [currentMonth]);

  const currentSeason = useMemo(() => {
    return getSeasonName(currentMonth);
  }, [currentMonth]);

  const currentTips = useMemo(() => {
    return currentTerm?.tips || [];
  }, [currentTerm]);

  const formatDate = (date: Date): string => {
    return formatDateUtil(date);
  };

  return {
    currentTerm,
    currentMonthTerms,
    currentSeason,
    currentTips,
    formatDate,
  };
}
