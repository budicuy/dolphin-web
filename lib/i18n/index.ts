import { en } from "./en";
import { id } from "./id";
import type { Locale, SiteDictionary } from "./types";

const dictionaries: Record<Locale, SiteDictionary> = {
  en,
  id,
};

export function getDictionary(locale: Locale): SiteDictionary {
  return dictionaries[locale];
}

export type {
  ChapterId,
  FaqItemCopy,
  FeatureItemCopy,
  GameId,
  GameItemCopy,
  InstallStepCopy,
  Locale,
  ProtonMetricCopy,
  RulerChapterCopy,
  SiteDictionary,
  TourMode,
  TourPinCopy,
  TourSlideCopy,
  TourSlideId,
} from "./types";
