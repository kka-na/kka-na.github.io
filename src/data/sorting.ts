const monthOrder: Record<string, number> = {
	jan: 1,
	feb: 2,
	mar: 3,
	apr: 4,
	may: 5,
	jun: 6,
	jul: 7,
	aug: 8,
	sep: 9,
	oct: 10,
	nov: 11,
	dec: 12,
};

interface DatedItem {
	year: string;
}

const toSortValue = (dateLabel: string) => {
	const koreanDate = dateLabel.match(/(\d{4})\.(\d{1,2})\.(\d{1,2})/);

	if (koreanDate) {
		const [, year, month, day] = koreanDate;

		return Number(year) * 10000 + Number(month) * 100 + Number(day);
	}

	const englishDate = dateLabel.match(/([A-Za-z]+)\.?\s+(\d{1,2}),\s+(\d{4})/);

	if (englishDate) {
		const [, monthName, day, year] = englishDate;
		const month = monthOrder[monthName.slice(0, 3).toLowerCase()] ?? 0;

		return Number(year) * 10000 + month * 100 + Number(day);
	}

	const year = dateLabel.match(/\d{4}/)?.[0];

	return year ? Number(year) * 10000 : Number.NEGATIVE_INFINITY;
};

export const sortLatestFirst = <Item extends DatedItem>(items: Item[]) =>
	[...items].sort((firstItem, secondItem) => toSortValue(secondItem.year) - toSortValue(firstItem.year));
