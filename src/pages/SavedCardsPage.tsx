import type { CardConfig, SavedCardRecord } from '../types/card';
import { SavedCardsSection } from '../components/SavedCardsSection';

interface SavedCardsPageProps {
  records: SavedCardRecord[];
  onLoad: (record: SavedCardRecord) => void;
  onPreview: (record: SavedCardRecord) => void;
  onDuplicate: (record: SavedCardRecord) => void;
  onToggleFavorite: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  onImportProject: (config: CardConfig) => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

export function SavedCardsPage(props: SavedCardsPageProps) {
  return <SavedCardsSection {...props} />;
}
