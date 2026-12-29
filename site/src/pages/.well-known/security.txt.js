import { plain } from '../../lib/respond.js';
import { absolute } from '../../lib/urls.js';

export const GET = () =>
  plain(
    [
      'Contact: https://github.com/koedame/security/security/advisories/new',
      'Expires: 2027-12-01T00:00:00Z',
      'Preferred-Languages: en',
      `Canonical: ${absolute('/.well-known/security.txt')}`,
      '',
    ].join('\n'),
  );
