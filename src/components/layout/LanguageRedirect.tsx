"use client";

import { useEffect } from "react";
import { buildPageLink } from "@/utils/language-paths";
import { findPreferredLanguage } from "@/utils/preferred-language";

/** Shows nothing. Sends the visitor to the home page in their preferred language. */
export default function LanguageRedirect() {
  useEffect(() => {
    window.location.replace(buildPageLink(findPreferredLanguage(), ""));
  }, []);

  return null;
}
