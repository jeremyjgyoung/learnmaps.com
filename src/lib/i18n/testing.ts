// Run before every test file: the tests read the site's words in English, as the root
// layout would have put them in use.

import english from './en/index.ts';
import { use } from './index.ts';

use('en', english);
