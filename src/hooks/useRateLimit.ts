import { useState, useCallback } from "react";

interface RateLimitConfig {
  maxAttempts: number;
  windowMs: number;
}

interface RateLimitState {
  isLimited: boolean;
  remainingAttempts: number;
  resetTime: number | null;
}

const STORAGE_KEY = "booking_rate_limit";

interface StoredRateLimitData {
  attempts: number;
  windowStart: number;
}

export const useRateLimit = ({ maxAttempts = 3, windowMs = 60000 }: RateLimitConfig) => {
  const getStoredData = (): StoredRateLimitData | null => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return null;
      return JSON.parse(stored);
    } catch {
      return null;
    }
  };

  const setStoredData = (data: StoredRateLimitData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // localStorage may not be available
    }
  };

  const clearStoredData = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // localStorage may not be available
    }
  };

  const checkRateLimit = useCallback((): RateLimitState => {
    const now = Date.now();
    const stored = getStoredData();

    if (!stored) {
      return { isLimited: false, remainingAttempts: maxAttempts, resetTime: null };
    }

    const windowExpired = now - stored.windowStart >= windowMs;
    
    if (windowExpired) {
      clearStoredData();
      return { isLimited: false, remainingAttempts: maxAttempts, resetTime: null };
    }

    const isLimited = stored.attempts >= maxAttempts;
    const remainingAttempts = Math.max(0, maxAttempts - stored.attempts);
    const resetTime = stored.windowStart + windowMs;

    return { isLimited, remainingAttempts, resetTime };
  }, [maxAttempts, windowMs]);

  const recordAttempt = useCallback((): boolean => {
    const now = Date.now();
    const stored = getStoredData();

    if (!stored || now - stored.windowStart >= windowMs) {
      // Start new window
      setStoredData({ attempts: 1, windowStart: now });
      return true;
    }

    if (stored.attempts >= maxAttempts) {
      return false; // Rate limited
    }

    // Increment attempts
    setStoredData({ attempts: stored.attempts + 1, windowStart: stored.windowStart });
    return true;
  }, [maxAttempts, windowMs]);

  const [state, setState] = useState<RateLimitState>(checkRateLimit);

  const attempt = useCallback((): boolean => {
    const allowed = recordAttempt();
    setState(checkRateLimit());
    return allowed;
  }, [recordAttempt, checkRateLimit]);

  const refresh = useCallback(() => {
    setState(checkRateLimit());
  }, [checkRateLimit]);

  return {
    ...state,
    attempt,
    refresh,
  };
};
