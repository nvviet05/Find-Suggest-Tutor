import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { Calendar, Clock, MapPin, User, Trash2, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function MySessions() {
  const studentId = "student-001"; // Mock student ID
  const { data: sessions = [], isLoading, refetch } = trpc.session.getByStudent.useQuery({
    studentId,
  });
  const cancelSessionMutation = trpc.session.cancel.useMutation();

  const handleCancelSession = async (sessionId: string) => {
    if (!confirm("Are you sure you want to cancel this session?")) {
      return;
    }

    try {
      await cancelSessionMutation.mutateAsync({ sessionId });
      toast.success("Session cancelled successfully");
      refetch();
    } catch (error) {
      toast.error("Failed to cancel session");
    }
  };

  const scheduledSessions = sessions.filter((s) => s.status === "scheduled");
  const completedSessions = sessions.filter((s) => s.status === "completed");
  const cancelledSessions = sessions.filter((s) => s.status === "cancelled");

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
        <h1 className="text-3xl font-bold mb-2">My Sessions</h1>
        <p className="text-gray-600 mb-8">View and manage your tutoring sessions</p>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading sessions...</p>
          </div>
        ) : sessions.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No sessions booked yet</p>
              <Link href="/browse">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Browse Tutors
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Scheduled Sessions */}
            {scheduledSessions.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <AlertCircle className="h-6 w-6 text-blue-600" />
                  Upcoming Sessions ({scheduledSessions.length})
                </h2>
                <div className="grid gap-4">
                  {scheduledSessions.map((session) => (
                    <Card key={session.id} className="hover:shadow-lg transition">
                      <CardContent className="pt-6">
                        <div className="grid md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Topic</p>
                            <p className="font-semibold text-lg">{session.topic}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              <span className="font-medium">{session.date} at {session.time}</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Duration</p>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span className="font-medium">{session.duration} minutes</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Meeting Type</p>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-gray-400" />
                              <span className="capitalize font-medium">{session.type}</span>
                            </div>
                          </div>
                          {session.location && (
                            <div>
                              <p className="text-sm text-gray-600 mb-1">Location</p>
                              <p className="font-medium">{session.location}</p>
                            </div>
                          )}
                        </div>

                        {session.notes && (
                          <div className="mb-4 p-3 bg-gray-50 rounded">
                            <p className="text-sm text-gray-600 mb-1">Notes</p>
                            <p className="text-gray-700">{session.notes}</p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Link href={`/feedback?sessionId=${session.id}`}>
                            <Button variant="outline" size="sm">
                              Provide Feedback
                            </Button>
                          </Link>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleCancelSession(session.id)}
                            disabled={cancelSessionMutation.isPending}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Cancel
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Completed Sessions */}
            {completedSessions.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  Completed Sessions ({completedSessions.length})
                </h2>
                <div className="grid gap-4">
                  {completedSessions.map((session) => (
                    <Card key={session.id} className="opacity-75">
                      <CardContent className="pt-6">
                        <div className="grid md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Topic</p>
                            <p className="font-semibold text-lg">{session.topic}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              <span className="font-medium">{session.date} at {session.time}</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Duration</p>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span className="font-medium">{session.duration} minutes</span>
                            </div>
                          </div>
                        </div>

                        <Link href={`/feedback?sessionId=${session.id}`}>
                          <Button variant="outline" size="sm">
                            View/Edit Feedback
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Cancelled Sessions */}
            {cancelledSessions.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4 text-gray-500">
                  Cancelled Sessions ({cancelledSessions.length})
                </h2>
                <div className="grid gap-4">
                  {cancelledSessions.map((session) => (
                    <Card key={session.id} className="opacity-50">
                      <CardContent className="pt-6">
                        <div className="grid md:grid-cols-3 gap-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Topic</p>
                            <p className="font-semibold text-lg line-through">{session.topic}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              <span className="font-medium">{session.date} at {session.time}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded text-sm font-medium">
                              Cancelled
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
