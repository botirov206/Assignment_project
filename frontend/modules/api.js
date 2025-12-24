export const API_BASE_URL = 'https://opentdb.com';

export async function getCategories() {
    try {
        const response = await fetch(`${API_BASE_URL}/api_category.php`);
        const data = await response.json();
        return data.trivia_categories;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

export async function getQuestions(amount, category, difficulty) {
    let url = `${API_BASE_URL}/api.php?amount=${amount}`;
    if (category) url += `&category=${category}`;
    if (difficulty) url += `&difficulty=${difficulty}`;
    url += `&type=multiple`; // We only want multiple choice for this app

    try {
        const response = await fetch(url);
        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error fetching questions:', error);
        return [];
    }
}
