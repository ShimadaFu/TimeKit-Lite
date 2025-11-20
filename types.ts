export enum TimeUnit {
  SECONDS = 'seconds',
  MILLISECONDS = 'milliseconds'
}

export interface ConversionResult {
  formatted: string;
  iso: string;
  timestamp: number;
}

export interface HistoricalFactResponse {
  fact: string;
}

// Icon props for lucide-react icons if we were using the library, 
// but we will use SVG directly for zero-dependency
export interface SvgIconProps {
  className?: string;
}