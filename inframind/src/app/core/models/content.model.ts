export interface NavItem {
  id: string;
  labelKey: string;
  route?: string;
  order: number;
  children?: NavItem[];
}

export interface SolutionItem {
  id: string;
  slug: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  order: number;
  /** Slug of the brand (product) behind this solution */
  brand?: string;
  /** Industry ids this solution is most relevant to */
  industries?: string[];
}

export interface IndustryItem {
  id: string;
  slug: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  order: number;
}

export interface BrandItem {
  id: string;
  slug: string;
  titleKey: string;
  descriptionKey: string;
  logo?: string;
  icon?: string;
  order: number;
}

export interface ServiceItem {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  order: number;
}
