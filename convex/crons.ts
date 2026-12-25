import { cronJobs } from 'convex/server';
import { internal } from './_generated/api';

const crons = cronJobs();

// Runs active saved lead searches every morning at 08:00 UTC (respects dailyPlacesLimit)
crons.daily(
  'daily-lead-finder',
  { hourUTC: 8, minuteUTC: 0 },
  internal.finder.runScheduledSearchJobs
);

export default crons;
