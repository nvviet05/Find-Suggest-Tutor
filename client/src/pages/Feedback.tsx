import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Link } from "wouter";
import { Star, Send } from "lucide-react";
import { toast } from "sonner";

export default function Feedback() {
  const [location] = useLocation();
  const queryParams = new URLSearchParams(location.split("?")[1] || "");
  const sessionId = queryParams.get("sessionId") || "";

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: sessions = [] } = trpc.session.list.useQuery();
  const { data: feedbacks = [] } = trpc.feedback.list.useQuery();
  const submitFeedbackMutation = trpc.feedback.submit.useMutation();

  const currentSession = sessions.find((s) => s.id === sessionId);
  const sessionFeedback = feedbacks.find((f) => f.sessionId === sessionId);

  const handleSubmitFeedback = async () => {
    if (!currentSession) {
      toast.error("Session not found");
      return;
    }

    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write a comment");
      return;
    }

    setIsSubmitting(true);
    try {
      await submitFeedbackMutation.mutateAsync({
        sessionId: currentSession.id,
        studentId: currentSession.studentId,
        tutorId: currentSession.tutorId,
        rating,
        comment,
      });
      toast.success("Feedback submitted successfully!");
      setRating(0);
      setComment("");
    } catch (error) {
      toast.error("Failed to submit feedback");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container py-4">
          <Link href="/">
            <a className="text-blue-600 hover:text-blue-700 text-sm font-medium">← Back to Home</a>
          </Link>
        </div>
      </header>

      <div className="container py-8">
        <h1 className="text-3xl font-bold mb-2">Feedback</h1>
        <p className="text-gray-600 mb-8">Share your experience with your tutor</p>

        {!sessionId ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-gray-600 mb-4">Select a session to provide feedback</p>
              <Link href="/my-sessions">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  View My Sessions
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : !currentSession ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-gray-600 mb-4">Session not found</p>
              <Link href="/my-sessions">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Back to Sessions
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Session Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Topic</p>
                      <p className="font-semibold">{currentSession.topic}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="font-semibold">{currentSession.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Time</p>
                      <p className="font-semibold">{currentSession.time}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="font-semibold">{currentSession.duration} minutes</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Feedback Form */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Your Feedback</CardTitle>
                  <CardDescription>
                    Help us improve by sharing your experience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Rating */}
                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      How would you rate this session?
                    </Label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="transition"
                        >
                          <Star
                            className={`h-8 w-8 ${
                              star <= (hoverRating || rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    {rating > 0 && (
                      <p className="text-sm text-gray-600 mt-2">
                        You rated this session {rating} out of 5 stars
                      </p>
                    )}
                  </div>

                  {/* Comment */}
                  <div>
                    <Label htmlFor="comment" className="text-base font-semibold mb-2 block">
                      What did you think about the session?
                    </Label>
                    <Textarea
                      id="comment"
                      placeholder="Share your thoughts, what you learned, and any suggestions for improvement..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={6}
                      className="resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      {comment.length} characters
                    </p>
                  </div>

                  {/* Submit Button */}
                  <Button
                    onClick={handleSubmitFeedback}
                    disabled={isSubmitting || rating === 0 || !comment.trim()}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    size="lg"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    {isSubmitting ? "Submitting..." : "Submit Feedback"}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Existing Feedback */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Your Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  {sessionFeedback ? (
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-2">Rating</p>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < sessionFeedback.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm font-semibold mt-1">
                          {sessionFeedback.rating} out of 5
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600 mb-2">Comment</p>
                        <p className="text-gray-700 text-sm">
                          {sessionFeedback.comment}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          Submitted on {sessionFeedback.createdAt}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-600 text-sm">
                      No feedback submitted yet for this session
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
