function isValidDate(dateStr) {
    // 1. Check exact format
    if (! /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        return false;
    }

    // 2. check calendar validity in UTC to avoid timezone shifts
    const date = new Date(`${dateStr}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) {
        return false;
    }

    // 3. Ensure JS didnot auto-rollover an invalid date (e.g., Feb 30 -> Mar 2)

    return date.toISOString().startsWith(dateStr);

}



export function getCategoryUsage(transactions) {
    return transactions.reduce((usage, transaction) => {
        const categoryId = transaction.categoryId;
        if (!categoryId) {
            return usage;
        }

        usage[categoryId] = (usage[categoryId] ?? 0) + 1;

        return usage;

    }, {});
};



export function getCategoryRanking(transactions) {
    const categoryWithFreq = getCategoryUsage(transactions);

    const maxUsageCount = Math.max(...Object.values(categoryWithFreq), 0)


    for (const category of Object.keys(categoryWithFreq)) {
        categoryWithFreq[category] = (categoryWithFreq[category] / maxUsageCount);
    }

    return Object.entries(categoryWithFreq).sort((a, b) => (b[1] - a[1]));


};

export function getCategoryLastUsed(transactions) {
    return transactions.reduce((lastUsed, transaction) => {
        if (transaction.categoryId) {
            
            if (isValidDate(transaction.date)) {
                const categoryId = transaction.categoryId;

                if (categoryId in lastUsed) {
                    lastUsed[categoryId] = lastUsed[categoryId] < transaction.date ? transaction.date : lastUsed[categoryId];
                } else {
                    lastUsed[categoryId] = transaction.date;
                }
            }

        }
        return lastUsed;
    }, {})
}