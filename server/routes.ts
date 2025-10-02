import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPracticeSessionSchema } from "@shared/schema";
import { calculateRank } from "./utils/rankCalculator";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Generate questions based on topic
  app.post("/api/quiz/generate", async (req, res) => {
    try {
      const { topic, count = 15 } = req.body;
      
      if (!topic) {
        return res.status(400).json({ error: "Topic is required" });
      }

      const questions = await storage.getQuestionsByTopic(topic, count);
      
      // Return questions without correct answers
      const questionsWithoutAnswers = questions.map(({ correctAnswer, ...q }) => q);
      
      res.json({ 
        questions: questionsWithoutAnswers,
        topic 
      });
    } catch (error) {
      console.error("Error generating quiz:", error);
      res.status(500).json({ error: "Failed to generate quiz" });
    }
  });

  // Submit quiz answers and get score
  app.post("/api/quiz/submit", async (req, res) => {
    try {
      const schema = z.object({
        topic: z.string(),
        questionIds: z.array(z.string()),
        answers: z.array(z.string()),
      });

      const { topic, questionIds, answers } = schema.parse(req.body);

      if (questionIds.length !== answers.length) {
        return res.status(400).json({ error: "Mismatch between questions and answers" });
      }

      // Get all questions to check answers
      const allQuestions = await storage.getQuestionsByTopic(topic, 50);
      const questionMap = new Map(allQuestions.map(q => [q.id, q]));

      let correct = 0;
      let incorrect = 0;
      let skipped = 0;

      questionIds.forEach((qId, index) => {
        const question = questionMap.get(qId);
        const answer = answers[index];

        if (!answer || answer === "") {
          skipped++;
        } else if (question && answer === question.correctAnswer) {
          correct++;
        } else {
          incorrect++;
        }
      });

      const score = correct;
      const totalQuestions = questionIds.length;
      const estimatedRankRange = calculateRank(score, totalQuestions);

      // Save practice session
      const session = await storage.createPracticeSession({
        topic,
        score,
        totalQuestions,
        correct,
        incorrect,
        skipped,
        estimatedRankRange,
      });

      res.json({
        sessionId: session.id,
        score,
        totalQuestions,
        correct,
        incorrect,
        skipped,
        estimatedRankRange,
        percentage: Math.round((score / totalQuestions) * 100),
      });
    } catch (error) {
      console.error("Error submitting quiz:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request data" });
      }
      res.status(500).json({ error: "Failed to submit quiz" });
    }
  });

  // Get practice history
  app.get("/api/practice/history", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const sessions = await storage.getPracticeSessions(limit);
      res.json(sessions);
    } catch (error) {
      console.error("Error fetching practice history:", error);
      res.status(500).json({ error: "Failed to fetch practice history" });
    }
  });

  // Get user stats
  app.get("/api/practice/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Get single practice session
  app.get("/api/practice/:id", async (req, res) => {
    try {
      const session = await storage.getPracticeSessionById(req.params.id);
      
      if (!session) {
        return res.status(404).json({ error: "Practice session not found" });
      }

      res.json(session);
    } catch (error) {
      console.error("Error fetching practice session:", error);
      res.status(500).json({ error: "Failed to fetch practice session" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
