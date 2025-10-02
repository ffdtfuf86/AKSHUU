import { type User, type InsertUser, type Question, type PracticeSession, type InsertPracticeSession } from "@shared/schema";
import { randomUUID } from "crypto";
import { questionBank } from "./utils/questionBank";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getQuestionsByTopic(topic: string, count: number): Promise<Question[]>;
  
  createPracticeSession(session: InsertPracticeSession): Promise<PracticeSession>;
  getPracticeSessions(limit?: number): Promise<PracticeSession[]>;
  getPracticeSessionById(id: string): Promise<PracticeSession | undefined>;
  
  getStats(): Promise<{
    totalSessions: number;
    totalQuestions: number;
    averageScore: number;
    currentStreak: number;
    bestRank: string;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private questions: Map<string, Question>;
  private practiceSessions: Map<string, PracticeSession>;

  constructor() {
    this.users = new Map();
    this.questions = new Map();
    this.practiceSessions = new Map();
    
    this.initializeQuestions();
  }

  private initializeQuestions() {
    questionBank.forEach((q) => {
      const id = randomUUID();
      this.questions.set(id, { ...q, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getQuestionsByTopic(topic: string, count: number = 15): Promise<Question[]> {
    const normalizedTopic = topic.toLowerCase().trim();
    
    const allQuestions = Array.from(this.questions.values());
    const matchedQuestions = allQuestions.filter(q => 
      q.topic.toLowerCase().includes(normalizedTopic) ||
      q.subject.toLowerCase().includes(normalizedTopic) ||
      normalizedTopic.includes(q.topic.toLowerCase()) ||
      normalizedTopic.includes(q.subject.toLowerCase())
    );

    if (matchedQuestions.length === 0) {
      const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
      return shuffled.slice(0, count);
    }

    if (matchedQuestions.length <= count) {
      return matchedQuestions;
    }

    const shuffled = [...matchedQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  async createPracticeSession(insertSession: InsertPracticeSession): Promise<PracticeSession> {
    const id = randomUUID();
    const session: PracticeSession = {
      ...insertSession,
      id,
      completedAt: new Date(),
    };
    this.practiceSessions.set(id, session);
    return session;
  }

  async getPracticeSessions(limit: number = 10): Promise<PracticeSession[]> {
    const sessions = Array.from(this.practiceSessions.values())
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime())
      .slice(0, limit);
    return sessions;
  }

  async getPracticeSessionById(id: string): Promise<PracticeSession | undefined> {
    return this.practiceSessions.get(id);
  }

  async getStats(): Promise<{
    totalSessions: number;
    totalQuestions: number;
    averageScore: number;
    currentStreak: number;
    bestRank: string;
  }> {
    const sessions = Array.from(this.practiceSessions.values());
    
    if (sessions.length === 0) {
      return {
        totalSessions: 0,
        totalQuestions: 0,
        averageScore: 0,
        currentStreak: 0,
        bestRank: "N/A",
      };
    }

    const totalQuestions = sessions.reduce((sum, s) => sum + s.totalQuestions, 0);
    const totalCorrect = sessions.reduce((sum, s) => sum + s.correct, 0);
    const averageScore = Math.round((totalCorrect / totalQuestions) * 100);

    const sortedSessions = sessions
      .sort((a, b) => a.completedAt.getTime() - b.completedAt.getTime());

    let currentStreak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = sortedSessions.length - 1; i >= 0; i--) {
      const sessionDate = new Date(sortedSessions[i].completedAt);
      sessionDate.setHours(0, 0, 0, 0);
      
      const daysDiff = Math.floor((today.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === currentStreak || (currentStreak === 0 && daysDiff <= 1)) {
        currentStreak++;
      } else {
        break;
      }
    }

    const bestRankSession = sessions.reduce((best, current) => {
      const bestRankNum = parseInt(best.estimatedRankRange.split('-')[0].replace(/,/g, ''));
      const currentRankNum = parseInt(current.estimatedRankRange.split('-')[0].replace(/,/g, '').replace('+', ''));
      return currentRankNum < bestRankNum ? current : best;
    });

    return {
      totalSessions: sessions.length,
      totalQuestions,
      averageScore,
      currentStreak,
      bestRank: bestRankSession.estimatedRankRange,
    };
  }
}

export const storage = new MemStorage();
