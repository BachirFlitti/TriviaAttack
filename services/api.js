import axios from 'axios';

const API_URL = 'https://opentdb.com/api.php?amount=30&category=9&difficulty=medium&type=multiple';

export const getQuestions = async () => {
    try {
        const response = await axios.get(API_URL);

        return response.data.results;
    } catch (error) {
        console.log('Error fetching questions:', error);
        return [];
    }
};
