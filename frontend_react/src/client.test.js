/**
 * Regression test for the `@sanity/image-url` v2 API.
 *
 * v2 exposes `createImageUrlBuilder` as a named export (the default export is
 * deprecated). The client module must use the named export so image URLs keep
 * working when the deprecated default export is no longer provided.
 */
const mockBuilderCalls = [];

const mockCreateClient = (config) => config;

const mockCreateImageUrlBuilder = (client) => {
  mockBuilderCalls.push(client);
  return {
    image: (source) => ({
      width: (width) => ({
        url: () => `https://cdn.sanity.io/images/example/production/${source}-${width}.png`,
      }),
    }),
  };
};

jest.mock('@sanity/client', () => ({
  createClient: mockCreateClient,
}));

jest.mock('@sanity/image-url', () => ({
  createImageUrlBuilder: mockCreateImageUrlBuilder,
}));

describe('client urlFor', () => {
  it('builds image URLs through the named createImageUrlBuilder export', () => {
    const { urlFor } = require('./client');

    const url = urlFor('image-test-asset').width(200).url();

    expect(mockBuilderCalls).toHaveLength(1);
    expect(mockBuilderCalls[0]).toEqual(expect.objectContaining({ projectId: 'xfzpmdwd' }));
    expect(url).toBe('https://cdn.sanity.io/images/example/production/image-test-asset-200.png');
  });
});
