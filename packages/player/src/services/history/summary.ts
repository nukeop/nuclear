import sum from 'lodash-es/sum';
import { DateTime } from 'luxon';

import type {
  HistoryHost,
  HistorySummaryPeriod,
  TopAlbum,
  TopArtist,
  TopTrack,
} from '@nuclearplayer/plugin-sdk';

import { commands } from '../tauri/bindings';
import { rethrowAsError } from '../tauri/results';
import { formatListeningDuration } from './format';

type Period = { label: string; from: (now: DateTime) => number };

const PERIODS: Record<HistorySummaryPeriod, Period> = {
  week: {
    label: 'Last 7 days',
    from: (now) => now.minus({ days: 7 }).toMillis(),
  },
  month: {
    label: 'Last 30 days',
    from: (now) => now.minus({ days: 30 }).toMillis(),
  },
  year: {
    label: 'Last 365 days',
    from: (now) => now.minus({ days: 365 }).toMillis(),
  },
  all: { label: 'All time', from: () => 0 },
};

type SummaryData = {
  label: string;
  totalMs: number;
  artists: TopArtist[];
  albums: TopAlbum[];
  tracks: TopTrack[];
};

type Stats = Pick<TopArtist, 'msPlayed' | 'plays'>;

type Section = { heading: string; lines: string[] };

class ListeningSummary {
  constructor(private readonly data: SummaryData) {}

  toText() {
    const { label, totalMs, artists, albums, tracks } = this.data;
    const sections = [
      {
        heading: 'Top artists',
        lines: artists.map((top) => this.line(top.name, top)),
      },
      {
        heading: 'Top albums',
        lines: albums.map((top) =>
          this.line(this.byArtists(top.title, [top.artist]), top),
        ),
      },
      {
        heading: 'Top tracks',
        lines: tracks.map((top) =>
          this.line(this.byArtists(top.title, top.artists), top),
        ),
      },
    ].filter((section) => section.lines.length > 0);

    if (totalMs === 0 && sections.length === 0) {
      return `${label}: no plays`;
    }
    const heading = `${label}: ${formatListeningDuration(totalMs)} listened`;
    return [heading, ...sections.map((section) => this.section(section))].join(
      '\n\n',
    );
  }

  private section({ heading, lines }: Section) {
    const numbered = lines.map((line, index) => `${index + 1}. ${line}`);
    return [heading, ...numbered].join('\n');
  }

  private line(label: string, { msPlayed, plays }: Stats) {
    const duration = formatListeningDuration(msPlayed);
    if (plays === 1) {
      return `${label}: ${duration}, 1 play`;
    }
    return `${label}: ${duration}, ${plays} plays`;
  }

  private byArtists(title: string, artists: string[]) {
    if (artists.length === 0) {
      return title;
    }
    return `${title} by ${artists.join(', ')}`;
  }
}

export const summarize = async (
  host: HistoryHost,
  period: HistorySummaryPeriod,
  limit = 10,
) => {
  const { label, from } = PERIODS[period];
  const now = DateTime.now();
  const range = { from: from(now), to: now.toMillis() };

  const [hourly, artists, albums, tracks] = await Promise.all([
    commands.historyHourlyListeningTime(range).catch(rethrowAsError),
    host.getTopArtists(range, limit),
    host.getTopAlbums(range, limit),
    host.getTopTracks(range, limit),
  ]);

  return new ListeningSummary({
    label,
    totalMs: sum(hourly.values),
    artists,
    albums,
    tracks,
  }).toText();
};
