
export interface SnowReport {
  baseDepth: string;
  newSnow24h: string;
  status: 'Open' | 'Closed' | 'Limited';
  lastUpdated: string;
}

export interface MountainData {
  id: string;
  name: string;
  distance: string;
  travelTime: string;
  ticketPrice: string;
  snowReport: SnowReport;
  trafficStatus: string;
  description: string;
  websiteUrl: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ReportResult {
  mountains: MountainData[];
  sources: GroundingSource[];
  summary: string;
}
