import type { CardConfig, CardTemplate, RecentDesignItem } from '../types/card';
import { TemplateLibrarySection } from '../components/TemplateLibrarySection';

interface TemplatesPageProps {
  activeTemplateId?: string;
  favoriteIds: string[];
  recents: RecentDesignItem[];
  onToggleFavorite: (templateId: string) => void;
  onSelectTemplate: (template: CardTemplate) => void;
  onPreviewTemplate: (template: CardTemplate) => void;
  onSelectRecent: (config: CardConfig, label: string) => void;
}

export function TemplatesPage({
  activeTemplateId,
  favoriteIds,
  recents,
  onToggleFavorite,
  onSelectTemplate,
  onPreviewTemplate,
  onSelectRecent,
}: TemplatesPageProps) {
  return (
    <TemplateLibrarySection
      activeTemplateId={activeTemplateId}
      favoriteIds={favoriteIds}
      recents={recents}
      onToggleFavorite={onToggleFavorite}
      onSelectTemplate={onSelectTemplate}
      onPreviewTemplate={onPreviewTemplate}
      onSelectRecent={onSelectRecent}
    />
  );
}
