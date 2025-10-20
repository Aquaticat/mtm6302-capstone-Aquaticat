import { Elysia } from 'elysia'

import {readFile} from 'node:fs/promises';

const jsonl = await readFile(`${import.meta.dirname}/feed.jsonl`, 'utf8');

const records = jsonl
	.split('\n')
	.filter(line => line.trim())
	.map(line => JSON.parse(line));

const dates = records.map(r => r.date).toSorted();

const app = new Elysia({})
	.get('/', ({ query, set }) => {
		const { date } = query;

		if (!date) {
			set.status = 400;
			return { error: 'Missing date query parameter' };
		}

		if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
			set.status = 400;
			return { error: 'Invalid date format. Expected yyyy-mm-dd' };
		}

		const record = records.find(r => r.date === date);

		if (!record) {
			set.status = 404;
			return {
				error: 'No record found for the specified date',
				earliestAvailableDate: dates.at(0),
        latestAvailableDate: dates.at(-1),
			};
		}

		return record;
	})
	.listen(10001, ({ hostname, port }) => {
		console.log(
			`🦊 Elysia is running at ${hostname}:${port}`
		)
	})
