// The site in Brazilian Portuguese. See the README for how a language is put together.

import type { Language } from '../index.ts';
import type { Messages } from '../en/index.ts';
import { account } from './account.ts';
import { atlas } from './atlas.ts';
import data from './data.json';
import { games } from './games.ts';
import { learn } from './learn.ts';
import { naming } from './naming.ts';
import { quiz } from './quiz.ts';
import { round } from './round.ts';
import { shell } from './shell.ts';

const messages: Messages = { shell, atlas, learn, round, quiz, games, naming, account };

export default { messages, data } satisfies Language;
