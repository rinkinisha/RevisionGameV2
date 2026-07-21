/**
 * api/gemini.js
 * Utility service to interact with the Backend AI routes.
 */

import API from './axios';

export const generateStageQuestion = async (apiKey, topic, stageType) => {
  try {
    const response = await API.post('/ai/generate', { topic, stageType });
    if (response.data && response.data.success) {
      let qData = response.data.data;
      if (stageType === 'memory') {
        if (qData && !Array.isArray(qData)) {
          if (Array.isArray(qData.questions)) {
            qData = qData.questions;
          } else if (Array.isArray(qData.data)) {
            qData = qData.data;
          }
        }
      }
      return qData;
    }
    throw new Error('Failed to generate question');
  } catch (error) {
    console.error('Error generating question:', error);
    throw error;
  }
};

export const evaluateAnswer = async (apiKey, question, userAnswer) => {
  try {
    const response = await API.post('/ai/evaluate', { question, userAnswer });
    if (response.data && response.data.success) {
      return response.data.data;
    }
    throw new Error('Failed to evaluate answer');
  } catch (error) {
    console.error('Error evaluating answer:', error);
    return {
      isCorrect: userAnswer.length > 5,
      score: userAnswer.length > 5 ? 50 : 0,
      feedback: "Network error checking your answer. We'll accept this for now!"
    };
  }
};

export const extractTopicsFromReflection = async (apiKey, reflectionText) => {
  return [];
};
