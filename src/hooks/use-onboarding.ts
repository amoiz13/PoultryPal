"use client";

import { useState, useEffect, useCallback } from "react";

export function useOnboarding() {
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  useEffect(() => {
    try {
      const onboardingComplete = localStorage.getItem("onboardingComplete");
      if (onboardingComplete !== "true") {
        setIsOnboardingOpen(true);
      }
    } catch (e) {
        console.error("Failed to access localStorage", e);
    }
  }, []);

  const openOnboarding = useCallback(() => {
    setIsOnboardingOpen(true);
  }, []);

  const setOnboardingOpen = useCallback((open: boolean) => {
    setIsOnboardingOpen(open);
  }, []);

  return {
    isOnboardingOpen,
    setOnboardingOpen,
    openOnboarding,
  };
}
