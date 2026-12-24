/*
 * The example runners behind the four plan pages, the small charts and the guides. They are
 * made up, and every page that shows one says whose plan it is.
 */
import { EXAMPLE_DAY, addDays } from './dates';
import { writeQuery } from './address';
import { SHAPE, buildPlan, type Plan, type Settings } from './plan';
import { RACES, type RaceId } from './race';

const RUNNERS: Record<RaceId, Pick<Settings, 'result' | 'days' | 'longest'>> = {
  '5k': { result: { metres: RACES['5k'].metres, seconds: 1500 }, days: 4, longest: 7 },
  '10k': { result: { metres: RACES['10k'].metres, seconds: 3000 }, days: 4, longest: 9 },
  half: { result: { metres: RACES['10k'].metres, seconds: 3000 }, days: 4, longest: 12 },
  marathon: { result: { metres: RACES.half.metres, seconds: 6600 }, days: 5, longest: 16 },
};

const settingsOf = (race: RaceId): Settings => ({
  ...RUNNERS[race],
  race,
  date: addDays(EXAMPLE_DAY, SHAPE[race].most * 7 - 1),
  longDay: 7,
});

const plans = new Map<RaceId, Plan>();
export function examplePlan(race: RaceId): Plan {
  const found = plans.get(race) ?? buildPlan(settingsOf(race), EXAMPLE_DAY);
  plans.set(race, found);
  return found;
}

/** The example as an address without a date, so the builder counts from a real Sunday ahead. */
export const exampleQuery = (race: RaceId) =>
  writeQuery({ settings: settingsOf(race), moves: {}, unit: 'km' }).replace(/&date=[^&]+/, '');
