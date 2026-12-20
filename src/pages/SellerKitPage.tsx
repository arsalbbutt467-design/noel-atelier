import type { CardConfig } from '../types/card';
import { SellerKitSection } from '../components/SellerKitSection';

interface SellerKitPageProps {
  onPreviewSample: (config: CardConfig) => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

export function SellerKitPage({ onPreviewSample, onNotify }: SellerKitPageProps) {
  return (
    <SellerKitSection onPreviewSample={onPreviewSample} onNotify={onNotify} />
  );
}
