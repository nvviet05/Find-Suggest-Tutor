import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock context for testing
function createMockContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Tutor API", () => {
  let ctx: TrpcContext;
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  describe("tutor.list", () => {
    it("should return all tutors", async () => {
      const tutors = await caller.tutor.list();
      expect(Array.isArray(tutors)).toBe(true);
      expect(tutors.length).toBeGreaterThan(0);
      expect(tutors[0]).toHaveProperty("id");
      expect(tutors[0]).toHaveProperty("name");
      expect(tutors[0]).toHaveProperty("expertise");
    });
  });

  describe("tutor.search", () => {
    it("should search tutors by name", async () => {
      const results = await caller.tutor.search({ query: "Nguyễn" });
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].name).toContain("Nguyễn");
    });

    it("should search tutors by expertise", async () => {
      const results = await caller.tutor.search({ expertise: "Mathematics" });
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].expertise).toContain("Mathematics");
    });

    it("should return empty array for no matches", async () => {
      const results = await caller.tutor.search({ query: "NonExistent" });
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBe(0);
    });
  });

  describe("tutor.getById", () => {
    it("should return a tutor by ID", async () => {
      const tutor = await caller.tutor.getById({ id: "tutor-001" });
      expect(tutor).not.toBeNull();
      expect(tutor?.id).toBe("tutor-001");
      expect(tutor?.name).toBe("Dr. Nguyễn Văn A");
    });

    it("should return null for non-existent tutor", async () => {
      const tutor = await caller.tutor.getById({ id: "non-existent" });
      expect(tutor).toBeNull();
    });
  });

  describe("tutor.suggest", () => {
    it("should suggest tutors based on support needs", async () => {
      const suggestions = await caller.tutor.suggest({
        supportNeeds: ["Mathematics", "Calculus"],
      });
      expect(Array.isArray(suggestions)).toBe(true);
      expect(suggestions.length).toBeGreaterThan(0);
      expect(suggestions[0].expertise).toContain("Mathematics");
    });

    it("should filter by meeting type preference", async () => {
      const suggestions = await caller.tutor.suggest({
        supportNeeds: ["Physics"],
        preferredMeetingType: "in-person",
      });
      expect(Array.isArray(suggestions)).toBe(true);
      suggestions.forEach((tutor) => {
        expect(tutor.meetingType).toContain("in-person");
      });
    });

    it("should return top 5 matching tutors", async () => {
      const suggestions = await caller.tutor.suggest({
        supportNeeds: ["Programming"],
      });
      expect(Array.isArray(suggestions)).toBe(true);
      expect(suggestions.length).toBeLessThanOrEqual(5);
      expect(suggestions.length).toBeGreaterThan(0);
    });
  });
});

describe("Session API", () => {
  let ctx: TrpcContext;
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  describe("session.list", () => {
    it("should return all sessions", async () => {
      const sessions = await caller.session.list();
      expect(Array.isArray(sessions)).toBe(true);
    });
  });

  describe("session.getByStudent", () => {
    it("should return sessions for a student", async () => {
      const sessions = await caller.session.getByStudent({
        studentId: "student-001",
      });
      expect(Array.isArray(sessions)).toBe(true);
      sessions.forEach((session) => {
        expect(session.studentId).toBe("student-001");
      });
    });
  });

  describe("session.getByTutor", () => {
    it("should return sessions for a tutor", async () => {
      const sessions = await caller.session.getByTutor({
        tutorId: "tutor-001",
      });
      expect(Array.isArray(sessions)).toBe(true);
      sessions.forEach((session) => {
        expect(session.tutorId).toBe("tutor-001");
      });
    });
  });

  describe("session.book", () => {
    it("should book a new session", async () => {
      const session = await caller.session.book({
        tutorId: "tutor-001",
        studentId: "student-001",
        date: "2025-12-05",
        time: "10:00",
        duration: 60,
        type: "online",
        topic: "Calculus Review",
        notes: "Focus on integration",
      });
      expect(session).toHaveProperty("id");
      expect(session.status).toBe("scheduled");
      expect(session.tutorId).toBe("tutor-001");
      expect(session.studentId).toBe("student-001");
    });
  });

  describe("session.cancel", () => {
    it("should cancel a session", async () => {
      // First book a session
      const booked = await caller.session.book({
        tutorId: "tutor-001",
        studentId: "student-001",
        date: "2025-12-05",
        time: "10:00",
        duration: 60,
        type: "online",
        topic: "Calculus Review",
      });

      // Then cancel it
      const cancelled = await caller.session.cancel({ sessionId: booked.id });
      expect(cancelled?.status).toBe("cancelled");
    });
  });
});

describe("Feedback API", () => {
  let ctx: TrpcContext;
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  describe("feedback.list", () => {
    it("should return all feedback", async () => {
      const feedbacks = await caller.feedback.list();
      expect(Array.isArray(feedbacks)).toBe(true);
    });
  });

  describe("feedback.getByTutor", () => {
    it("should return feedback for a tutor", async () => {
      const feedbacks = await caller.feedback.getByTutor({
        tutorId: "tutor-003",
      });
      expect(Array.isArray(feedbacks)).toBe(true);
      feedbacks.forEach((feedback) => {
        expect(feedback.tutorId).toBe("tutor-003");
      });
    });
  });

  describe("feedback.submit", () => {
    it("should submit new feedback", async () => {
      const feedback = await caller.feedback.submit({
        sessionId: "session-001",
        studentId: "student-001",
        tutorId: "tutor-001",
        rating: 5,
        comment: "Great session!",
      });
      expect(feedback).toHaveProperty("id");
      expect(feedback.rating).toBe(5);
      expect(feedback.comment).toBe("Great session!");
    });

    it("should validate rating range", async () => {
      try {
        await caller.feedback.submit({
          sessionId: "session-001",
          studentId: "student-001",
          tutorId: "tutor-001",
          rating: 6, // Invalid: > 5
          comment: "Great session!",
        });
        expect.fail("Should have thrown validation error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });
});
