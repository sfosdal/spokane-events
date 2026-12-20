#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://spokane.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/spokane-events/archive/events-archive.json',
});
