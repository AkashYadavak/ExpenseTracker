

export function getCategoryUsage(transactions) {
    return transactions.reduce((usage, transaction) => {
        const CategoryId = transaction.categoryId;
        if (!CategoryId) {
            return usage;
        }

        usage[CategoryId] = (usage[CategoryId] ?? 0) + 1;

        return usage;

    }, {});
};



export function getCategoryRanking(transactions) {
    const categoryWithFreq = getCategoryUsage(transactions);

    const maxUsageCount = Math.max(...Object.values(categoryWithFreq), 0)


    for (const category of Object.keys(categoryWithFreq)) {
        categoryWithFreq[category] = Math.round((categoryWithFreq[category] / maxUsageCount) * 10)/10;
    }

    return Object.entries(categoryWithFreq).toSorted((a, b) => (b[1] - a[1]));


};