import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { TUTORS, STUDENTS, SESSIONS, FEEDBACKS } from "./data";
import type { Tutor } from "./data";

function computeTutorMatchScore(
  tutor: Tutor,
  input: {
    supportNeeds: string[];
    preferredMeetingType?: "online" | "in-person";
  },
): number {
  // Nếu có prefer meeting type mà tutor không hỗ trợ thì loại luôn
  if (
    input.preferredMeetingType &&
    !tutor.meetingType.includes(input.preferredMeetingType)
  ) {
    return 0;
  }

  let score = 0;

  // +2 điểm cho mỗi nhu cầu support trùng với expertise
  for (const need of input.supportNeeds) {
    if (
      tutor.expertise.some((exp) =>
        exp.toLowerCase().includes(need.toLowerCase()),
      )
    ) {
      score += 2;
    }
  }

  // Thêm rating làm tiebreaker (giữ nguyên logic cũ)
  score += tutor.rating * 0.5;

  return score;
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  tutor: router({
    // Get all tutors
    list: publicProcedure.query(() => {
      return TUTORS;
    }),

    // Search tutors by expertise or name
    search: publicProcedure
      .input(
        z.object({
          query: z.string().optional(),
          expertise: z.string().optional(),
        })
      )
      .query(({ input }) => {
        let results = TUTORS;

        if (input.query) {
          const lowerQuery = input.query.toLowerCase();
          results = results.filter(
            (tutor) =>
              tutor.name.toLowerCase().includes(lowerQuery) ||
              tutor.expertise.some((exp) =>
                exp.toLowerCase().includes(lowerQuery)
              )
          );
        }

        if (input.expertise) {
          const lowerExpertise = input.expertise.toLowerCase();
          results = results.filter((tutor) =>
            tutor.expertise.some((exp) =>
              exp.toLowerCase().includes(lowerExpertise)
            )
          );
        }

        return results;
      }),

    // Get tutor by ID
    getById: publicProcedure
      .input(z.object({ id: z.string() }))
      .query(({ input }) => {
        return TUTORS.find((t) => t.id === input.id) || null;
      }),

    // Get tutor suggestions based on student needs
    suggest: publicProcedure
      .input(
        z.object({
          supportNeeds: z.array(z.string()),
          preferredMeetingType: z.enum(["online", "in-person"]).optional(),
        }),
      )
      .query(({ input }) => {
        const scoredTutors = TUTORS.map((tutor) => ({
          ...tutor,
          matchScore: computeTutorMatchScore(tutor, input),
        }));

        // Sort by score and return top matches
        return scoredTutors
          .filter((t) => t.matchScore > 0)
          .sort((a, b) => b.matchScore - a.matchScore)
          .slice(0, 5)
          .map(({ matchScore, ...tutor }) => tutor);
      }),
  }),

  session: router({
    // Get all sessions
    list: publicProcedure.query(() => {
      return SESSIONS;
    }),

    // Get sessions for a specific student
    getByStudent: publicProcedure
      .input(z.object({ studentId: z.string() }))
      .query(({ input }) => {
        return SESSIONS.filter((s) => s.studentId === input.studentId);
      }),

    // Get sessions for a specific tutor
    getByTutor: publicProcedure
      .input(z.object({ tutorId: z.string() }))
      .query(({ input }) => {
        return SESSIONS.filter((s) => s.tutorId === input.tutorId);
      }),

    // Book a new session
    book: publicProcedure
      .input(
        z.object({
          tutorId: z.string(),
          studentId: z.string(),
          date: z.string(),
          time: z.string(),
          duration: z.number(),
          type: z.enum(["online", "in-person"]),
          topic: z.string(),
          location: z.string().optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(({ input }) => {
        const newSession = {
          id: `session-${Date.now()}`,
          ...input,
          status: "scheduled" as const,
        };
        SESSIONS.push(newSession);
        return newSession;
      }),

    // Cancel a session
    cancel: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .mutation(({ input }) => {
        const session = SESSIONS.find((s) => s.id === input.sessionId);
        if (session) {
          session.status = "cancelled";
        }
        return session || null;
      }),
  }),

  feedback: router({
    // Get all feedback
    list: publicProcedure.query(() => {
      return FEEDBACKS;
    }),

    // Get feedback for a specific tutor
    getByTutor: publicProcedure
      .input(z.object({ tutorId: z.string() }))
      .query(({ input }) => {
        return FEEDBACKS.filter((f) => f.tutorId === input.tutorId);
      }),

    // Submit feedback for a session
    submit: publicProcedure
      .input(
        z.object({
          sessionId: z.string(),
          studentId: z.string(),
          tutorId: z.string(),
          rating: z.number().min(1).max(5),
          comment: z.string(),
        })
      )
      .mutation(({ input }) => {
        const newFeedback = {
          id: `feedback-${Date.now()}`,
          ...input,
          createdAt: new Date().toISOString().split("T")[0],
        };
        FEEDBACKS.push(newFeedback);
        return newFeedback;
      }),
  }),
});

export type AppRouter = typeof appRouter;
