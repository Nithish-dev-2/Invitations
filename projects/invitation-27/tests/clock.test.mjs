import test from 'node:test'
import assert from 'node:assert/strict'
import { remaining } from '../src/clock.ts'

const target = Date.parse('2027-02-11T04:00:00+05:30')
test('The IST start is 22:30 UTC on the previous day', () => {
  assert.equal(new Date(target).toISOString(), '2027-02-10T22:30:00.000Z')
})
test('Time is based on absolute elapsed milliseconds across days and years', () => {
  assert.deepEqual(remaining(target, Date.parse('2026-12-23T12:26:15+05:30')), ['49', '15', '33', '45'])
  assert.deepEqual(remaining(target, target - 86400000), ['01', '00', '00', '00'])
  assert.deepEqual(remaining(target, target - 86399000), ['00', '23', '59', '59'])
})
test('A resumed phone shows current values without replaying missed ticks', () => {
  assert.deepEqual(remaining(target, target - 3600000), ['00','01','00','00'])
  assert.deepEqual(remaining(target, target - 83000), ['00','00','01','23'])
})
test('Last partial second, start, and post-wedding values', () => {
  assert.deepEqual(remaining(target, target - 1), ['00','00','00','01'])
  for (const epoch of [target, target + 86400000]) {
    assert.deepEqual(remaining(target, epoch), ['00','00','00','00'])
  }
})
