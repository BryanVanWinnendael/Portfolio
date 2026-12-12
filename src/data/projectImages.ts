import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<ImageMetadata>('../assets/projects/*/*.webp', {
  eager: true,
  import: 'default',
});

const altText: Record<string, string[]> = {
  plouto: [
    'Plouto overview with the latest net worth and a growth chart',
    'Plouto history with an allocation donut chart',
    'Plouto accounts list with balances and observation dates',
    'Plouto settings with appearance, backup, app lock and privacy',
  ],
  'go-things': [
    'Go Hub store with the featured app and the list of apps in the suite',
    'Go Post HTTP workspace with a request and its JSON response',
    'Go Mail inbox with a message open in the reading pane',
    'Go Board kanban board with To do, In progress and Done lanes',
  ],
  'belgian-train': [
    'Belgian Train showing true-scale 3D trains between buildings at Brussel-Noord',
    'Belgian Train country view of Belgium with a train shown as a dot near Mechelen',
    'Belgian Train city view with the IC 3033 line-number pill near Mechelen',
    'Belgian Train street view with true-scale train cars on the tracks',
    'Belgian Train detail panel for IC 3033 with its route highlighted along the rails',
  ],
  'shopping-list': [
    'Shopping List app shown on three phone screens',
    'Shopping List architecture diagram',
  ],
  noted: [
    'Noted theme market with dark purple and green themes',
    'Noted editor showing heading blocks',
    'Noted sidebar and note editor',
    'Noted gallery and workspace view',
  ],
  harbor: [
    'Harbor container actions menu',
    'Harbor container list with resource usage',
    'Harbor container details and logs',
    'Harbor system information and storage',
  ],
  netweb: [
    'Netweb host lookup screen',
    'Netweb host lookup results',
    'Netweb empty search state',
    'Netweb free ports screen',
    'Netweb guest accounts screen',
  ],
  'point-cloud-processor': [
    'Point Cloud Processor upload screen',
    'Point Cloud Processor settings panel',
    'Point Cloud Processor 3D point cloud segmentation',
  ],
};

export function getProjectImages(slug: string) {
  const prefix = `../assets/projects/${slug}/`;

  return Object.entries(modules)
    .filter(([path]) => path.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src], index) => ({
      src,
      alt: altText[slug]?.[index] ?? `${slug.replace(/-/g, ' ')} screenshot ${index + 1}`,
    }));
}
