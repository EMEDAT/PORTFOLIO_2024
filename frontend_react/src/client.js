import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

export const client = createClient({
  projectId: 'xfzpmdwd',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-03-21',
});

const builder = createImageUrlBuilder(client);

export const urlFor = (source) => builder.image(source);
