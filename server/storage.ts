import { type Question, type InsertQuestion, type Session, type InsertSession, type CanvasComponent, type InsertCanvasComponent } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Questions
  getQuestions(): Promise<Question[]>;
  getQuestionsByCategory(category: string): Promise<Question[]>;
  getQuestionsByDifficulty(difficulty: string): Promise<Question[]>;
  getQuestion(id: string): Promise<Question | undefined>;
  createQuestion(question: InsertQuestion): Promise<Question>;

  // Sessions
  getSessions(): Promise<Session[]>;
  getSession(id: string): Promise<Session | undefined>;
  createSession(session: InsertSession): Promise<Session>;
  updateSession(id: string, updates: Partial<Session>): Promise<Session | undefined>;
  
  // Canvas Components
  getComponentsBySession(sessionId: string): Promise<CanvasComponent[]>;
  createComponent(component: InsertCanvasComponent): Promise<CanvasComponent>;
  updateComponent(id: string, updates: Partial<CanvasComponent>): Promise<CanvasComponent | undefined>;
  deleteComponent(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private questions: Map<string, Question>;
  private sessions: Map<string, Session>;
  private components: Map<string, CanvasComponent>;

  constructor() {
    this.questions = new Map();
    this.sessions = new Map();
    this.components = new Map();
    this.seedQuestions();
  }

  private seedQuestions() {
    const sampleQuestions: Question[] = [
      {
        id: "1",
        title: "Design Twitter",
        description: "Design a social media platform like Twitter that allows users to post tweets, follow other users, and view timelines.",
        requirements: [
          "Users can post tweets (280 characters)",
          "Follow/unfollow other users",
          "View home timeline",
          "Search functionality",
          "Real-time notifications"
        ],
        scale: "300M DAU, 150M tweets/day",
        category: "social",
        difficulty: "medium",
        timeLimit: 45
      },
      {
        id: "2",
        title: "Design WhatsApp",
        description: "Design a real-time messaging application that supports one-on-one and group conversations.",
        requirements: [
          "Real-time messaging",
          "Group chats",
          "Media sharing (images, videos)",
          "Message delivery status",
          "Online/offline status"
        ],
        scale: "2B MAU, 100B messages/day",
        category: "chat",
        difficulty: "easy",
        timeLimit: 30
      },
      {
        id: "3",
        title: "Design Amazon",
        description: "Design an e-commerce platform that handles product catalog, inventory, payments, and recommendations.",
        requirements: [
          "Product catalog management",
          "Inventory tracking",
          "Payment processing",
          "Recommendation engine",
          "Order management",
          "Search functionality"
        ],
        scale: "300M customers, 1M transactions/hour",
        category: "ecommerce",
        difficulty: "hard",
        timeLimit: 60
      },
      {
        id: "4",
        title: "Design Netflix",
        description: "Design a video streaming platform that can handle millions of concurrent users watching content.",
        requirements: [
          "Video streaming",
          "Content recommendation",
          "User profiles",
          "Content delivery network",
          "Video transcoding",
          "Analytics"
        ],
        scale: "200M subscribers, 1B hours watched/day",
        category: "streaming",
        difficulty: "medium",
        timeLimit: 45
      },
      {
        id: "5",
        title: "Design URL Shortener",
        description: "Design a service like bit.ly that shortens long URLs and provides analytics.",
        requirements: [
          "Short URL generation",
          "URL redirection",
          "Analytics tracking",
          "Custom domains",
          "Expiration dates",
          "Rate limiting"
        ],
        scale: "100M URLs/month, 10:1 read/write ratio",
        category: "data",
        difficulty: "medium",
        timeLimit: 30
      }
    ];

    sampleQuestions.forEach(question => {
      this.questions.set(question.id, question);
    });
  }

  async getQuestions(): Promise<Question[]> {
    return Array.from(this.questions.values());
  }

  async getQuestionsByCategory(category: string): Promise<Question[]> {
    return Array.from(this.questions.values()).filter(q => q.category === category);
  }

  async getQuestionsByDifficulty(difficulty: string): Promise<Question[]> {
    return Array.from(this.questions.values()).filter(q => q.difficulty === difficulty);
  }

  async getQuestion(id: string): Promise<Question | undefined> {
    return this.questions.get(id);
  }

  async createQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const id = randomUUID();
    const question: Question = { ...insertQuestion, id };
    this.questions.set(id, question);
    return question;
  }

  async getSessions(): Promise<Session[]> {
    return Array.from(this.sessions.values());
  }

  async getSession(id: string): Promise<Session | undefined> {
    return this.sessions.get(id);
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const id = randomUUID();
    const session: Session = { ...insertSession, id };
    this.sessions.set(id, session);
    return session;
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session | undefined> {
    const session = this.sessions.get(id);
    if (!session) return undefined;
    
    const updatedSession = { ...session, ...updates };
    this.sessions.set(id, updatedSession);
    return updatedSession;
  }

  async getComponentsBySession(sessionId: string): Promise<CanvasComponent[]> {
    return Array.from(this.components.values()).filter(c => c.sessionId === sessionId);
  }

  async createComponent(insertComponent: InsertCanvasComponent): Promise<CanvasComponent> {
    const id = randomUUID();
    const component: CanvasComponent = { ...insertComponent, id };
    this.components.set(id, component);
    return component;
  }

  async updateComponent(id: string, updates: Partial<CanvasComponent>): Promise<CanvasComponent | undefined> {
    const component = this.components.get(id);
    if (!component) return undefined;
    
    const updatedComponent = { ...component, ...updates };
    this.components.set(id, updatedComponent);
    return updatedComponent;
  }

  async deleteComponent(id: string): Promise<boolean> {
    return this.components.delete(id);
  }
}

export const storage = new MemStorage();
