import type React from 'react';

export interface Review {
  id: number;
  rating: number;
  reviewerName: string;
  date: string;
  comment?: string;
}

export interface Doctor {
  id: number;
  name: string;
  rating: number;
  reviewCount: number;
  specialty: string;
  areaOfExpertise?: string;
  chatPrice: number;
  videoPrice: number;
  tags: string[];
  imageUrl: string;
  isOnline: boolean;
  isRecommended: boolean;
  clinic: string;
  qualifications?: string[];
  schedule?: string;
  consultedCount?: number;
  reviews?: Review[];
}

export interface TreatmentCategory {
  id: number;
  name: string;
  Icon: React.FC<{ className?: string }>;
}
