import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<ImageMetadata>('../assets/projects/*/*.webp', {
  eager: true,
  import: 'default',
});

const altText: Record<string, string[]> = {
  plouto: [
    'Plouto overview with the latest net worth, its change and an asset breakdown',
    'Plouto spending for the month with a month-by-month bar chart',
    'Plouto new check-in sheet for ticking accounts and typing balances',
    'Plouto history with an allocation donut chart by category',
    'Plouto in dark mode with a net worth bar chart by month and recent check-ins',
    'Plouto overview after three drops in a row, with a sad mascot',
    'Plouto settings with the privacy note, appearance and app icon picker',
    'Plouto settings with app lock, reminder, and backup export and import',
  ],
  oxide: [
    'Oxide Hub store with Oxide Post featured and the installed apps of the suite',
    'Oxide Post HTTP workspace with a GET request and its JSON response',
    'Oxide Mail inbox with a message open in the reading pane',
    'Oxide Board kanban board with To do, In progress and Done lanes',
  ],
  'belgian-train': [
    'Belgian Train showing coupled 3D train sets of IC 2341 between buildings in Brussels',
    'Belgian Train following IC 3216 to Dendermonde, with its train card and upcoming stops',
    'Belgian Train details for IC 3216 listing each carriage with seats and facilities',
    'Belgian Train cab view of IC 3216 with speed, brake pressure and next stop on the dashboard',
    'Belgian Train ride-along view behind IC 3216 with trip progress and a height profile',
    'Belgian Train country view of Belgium with a train shown as a dot near Mechelen',
    'Belgian Train city view with the IC 3033 line-number pill near Mechelen',
    'Belgian Train street view with true-scale train cars on the tracks',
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
    'Harbor container list with running containers, CPU and memory use, and a grouped Compose project',
    'Harbor container page with CPU and memory graphs and logs',
    'Harbor analytics with a day of CPU, memory, network and disk history and the biggest spikes',
    'Harbor new app dialog with PostgreSQL, MySQL, Redis and WordPress',
    'Harbor volumes and networks with the containers that use them',
    'Harbor email alert settings',
    'Harbor command palette listing pages and containers',
    'Harbor container list in the light theme',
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
