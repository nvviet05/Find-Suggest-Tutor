import { useState } from "react";
import { useRoute, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Star, MapPin, Clock, Mail, BookOpen } from "lucide-react";
import { toast } from "sonner";

export default function TutorProfile() {
  const [, params] = useRoute("/tutor/:id");
  const tutorId = params?.id || "";

  const { data: tutor, isLoading } = trpc.tutor.getById.useQuery({ id: tutorId });
  const { data: feedbacks = [] } = trpc.feedback.getByTutor.useQuery({ tutorId });
  const bookSessionMutation = trpc.session.book.useMutation();

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    duration: "60",
    type: "online" as "online" | "in-person",
    topic: "",
    location: "",
    notes: "",
  });

  const handleBookSession = async () => {
    if (!bookingData.date || !bookingData.time || !bookingData.topic) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      await bookSessionMutation.mutateAsync({
        tutorId,
        studentId: "student-001", // Mock student ID
        date: bookingData.date,
        time: bookingData.time,
        duration: parseInt(bookingData.duration),
        type: bookingData.type,
        topic: bookingData.topic,
        location: bookingData.location || undefined,
        notes: bookingData.notes || undefined,
      });
      toast.success("Session booked successfully!");
      setBookingOpen(false);
      setBookingData({
        date: "",
        time: "",
        duration: "60",
        type: "online",
        topic: "",
        location: "",
        notes: "",
      });
    } catch (error) {
      toast.error("Failed to book session");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading tutor profile...</p>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Tutor not found</p>
          <Link href="/browse">
            <Button>Back to Browse</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container py-4">
          <Link href="/browse">
            <a className="text-blue-600 hover:text-blue-700 text-sm font-medium">← Back to Browse</a>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="container py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl">{tutor.name}</CardTitle>
                    <CardDescription className="text-base mt-2">{tutor.department}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2 bg-yellow-50 px-3 py-2 rounded-lg">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-lg font-bold">{tutor.rating}</span>
                    <span className="text-sm text-gray-600">({tutor.reviewCount} reviews)</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Bio */}
                <div>
                  <h3 className="font-semibold text-lg mb-2">About</h3>
                  <p className="text-gray-700">{tutor.bio}</p>
                </div>

                {/* Expertise */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">Areas of Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {tutor.expertise.map((exp) => (
                      <span
                        key={exp}
                        className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">Contact Information</h3>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Mail className="h-5 w-5 text-gray-400" />
                    {tutor.email}
                  </div>
                </div>

                {/* Experience */}
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-blue-50">
                    <CardContent className="pt-6">
                      <p className="text-3xl font-bold text-blue-600">{tutor.yearsOfExperience}</p>
                      <p className="text-sm text-gray-600">Years of Experience</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-green-50">
                    <CardContent className="pt-6">
                      <p className="text-3xl font-bold text-green-600">{tutor.meetingType.length}</p>
                      <p className="text-sm text-gray-600">Meeting Types</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Availability */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">Availability</h3>
                  <div className="space-y-2">
                    {tutor.availability.map((slot, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700">
                        <Clock className="h-5 w-5 text-gray-400" />
                        <span>{slot.day}</span>
                        <span className="text-gray-400">•</span>
                        <span>{slot.startTime} - {slot.endTime}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Meeting Types */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">Meeting Types</h3>
                  <div className="flex gap-2">
                    {tutor.meetingType.map((type) => (
                      <div key={type} className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded">
                        <MapPin className="h-4 w-4 text-gray-600" />
                        <span className="capitalize">{type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Student Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                {feedbacks.length === 0 ? (
                  <p className="text-gray-600">No reviews yet</p>
                ) : (
                  <div className="space-y-4">
                    {feedbacks.map((feedback) => (
                      <div key={feedback.id} className="border-b pb-4 last:border-b-0">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < feedback.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-500">{feedback.createdAt}</span>
                        </div>
                        <p className="text-gray-700">{feedback.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Book Session */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Book a Session</CardTitle>
              </CardHeader>
              <CardContent>
                <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 mb-4">
                      <BookOpen className="mr-2 h-5 w-5" />
                      Schedule Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Book a Session with {tutor.name}</DialogTitle>
                      <DialogDescription>
                        Fill in the details to schedule your tutoring session
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="date">Date *</Label>
                        <Input
                          id="date"
                          type="date"
                          value={bookingData.date}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, date: e.target.value })
                          }
                        />
                      </div>

                      <div>
                        <Label htmlFor="time">Time *</Label>
                        <Input
                          id="time"
                          type="time"
                          value={bookingData.time}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, time: e.target.value })
                          }
                        />
                      </div>

                      <div>
                        <Label htmlFor="duration">Duration (minutes)</Label>
                        <Select value={bookingData.duration} onValueChange={(value) =>
                          setBookingData({ ...bookingData, duration: value })
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="60">1 hour</SelectItem>
                            <SelectItem value="90">1.5 hours</SelectItem>
                            <SelectItem value="120">2 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="type">Meeting Type</Label>
                        <Select value={bookingData.type} onValueChange={(value: any) =>
                          setBookingData({ ...bookingData, type: value })
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="online">Online</SelectItem>
                            <SelectItem value="in-person">In-person</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="topic">Topic *</Label>
                        <Input
                          id="topic"
                          placeholder="What do you want to learn?"
                          value={bookingData.topic}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, topic: e.target.value })
                          }
                        />
                      </div>

                      {bookingData.type === "in-person" && (
                        <div>
                          <Label htmlFor="location">Location</Label>
                          <Input
                            id="location"
                            placeholder="Meeting location"
                            value={bookingData.location}
                            onChange={(e) =>
                              setBookingData({ ...bookingData, location: e.target.value })
                            }
                          />
                        </div>
                      )}

                      <div>
                        <Label htmlFor="notes">Additional Notes</Label>
                        <Textarea
                          id="notes"
                          placeholder="Any additional information..."
                          value={bookingData.notes}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, notes: e.target.value })
                          }
                        />
                      </div>

                      <Button
                        onClick={handleBookSession}
                        disabled={bookSessionMutation.isPending}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        {bookSessionMutation.isPending ? "Booking..." : "Confirm Booking"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Clock className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Flexible Scheduling</p>
                      <p className="text-gray-600">Choose your preferred time</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Multiple Meeting Types</p>
                      <p className="text-gray-600">Online or in-person</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Star className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Highly Rated</p>
                      <p className="text-gray-600">{tutor.rating} stars average</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
