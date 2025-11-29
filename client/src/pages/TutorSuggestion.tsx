import { useState } from "react";
import type { inferRouterOutputs } from "@trpc/server";
import type { AppRouter } from "../../../server/routers";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Link } from "wouter";
import { Lightbulb, Star, MapPin, Clock, ArrowRight } from "lucide-react";
import { toast } from "sonner";

type RouterOutputs = inferRouterOutputs<AppRouter>;
type SuggestedTutor = RouterOutputs["tutor"]["suggest"][number];

const SUBJECTS = [
  "Mathematics",
  "Calculus",
  "Linear Algebra",
  "Physics",
  "Mechanics",
  "Thermodynamics",
  "Programming",
  "Python",
  "Data Structures",
  "Chemistry",
  "Organic Chemistry",
  "General Chemistry",
  "English",
  "Technical Writing",
  "Communication",
  "Database Design",
  "SQL",
  "System Design",
];

export default function TutorSuggestion() {
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [meetingType, setMeetingType] = useState<"online" | "in-person" | undefined>();
  const [suggestions, setSuggestions] = useState<SuggestedTutor[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [isPending, setIsPending] = useState(false);
  const utils = trpc.useUtils();

  const handleToggleNeed = (subject: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const handleGetSuggestions = async () => {
    if (selectedNeeds.length === 0) {
      toast.error("Please select at least one subject");
      return;
    }

    setIsPending(true);
    try {
      const result = await utils.tutor.suggest.fetch({
        supportNeeds: selectedNeeds,
        preferredMeetingType: meetingType,
      });
      setSuggestions(result);
      setHasSearched(true);
      if (result.length === 0) {
        toast.info("No tutors found matching your criteria");
      }
    } catch (error) {
      toast.error("Failed to get suggestions");
    } finally {
      setIsPending(false);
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
        <div className="grid md:grid-cols-3 gap-8">
          {/* Sidebar - Selection */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-blue-600" />
                  Get Suggestions
                </CardTitle>
                <CardDescription>
                  Tell us what you need help with
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Subjects */}
                <div>
                  <h3 className="font-semibold text-sm mb-3">What do you need help with?</h3>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {SUBJECTS.map((subject) => (
                      <div key={subject} className="flex items-center space-x-2">
                        <Checkbox
                          id={subject}
                          checked={selectedNeeds.includes(subject)}
                          onCheckedChange={() => handleToggleNeed(subject)}
                        />
                        <Label htmlFor={subject} className="text-sm cursor-pointer">
                          {subject}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Meeting Type */}
                <div>
                  <h3 className="font-semibold text-sm mb-3">Preferred Meeting Type</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="any"
                        name="meeting"
                        checked={meetingType === undefined}
                        onChange={() => setMeetingType(undefined)}
                        className="cursor-pointer"
                      />
                      <Label htmlFor="any" className="text-sm cursor-pointer">
                        Any
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="online"
                        name="meeting"
                        checked={meetingType === "online"}
                        onChange={() => setMeetingType("online")}
                        className="cursor-pointer"
                      />
                      <Label htmlFor="online" className="text-sm cursor-pointer">
                        Online
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="in-person"
                        name="meeting"
                        checked={meetingType === "in-person"}
                        onChange={() => setMeetingType("in-person")}
                        className="cursor-pointer"
                      />
                      <Label htmlFor="in-person" className="text-sm cursor-pointer">
                        In-person
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Get Suggestions Button */}
                <Button
                  onClick={handleGetSuggestions}
                  disabled={isPending || selectedNeeds.length === 0}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {isPending ? "Finding tutors..." : "Get Suggestions"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content - Results */}
          <div className="md:col-span-2">
            <div>
              <h1 className="text-3xl font-bold mb-2">Personalized Tutor Suggestions</h1>
              <p className="text-gray-600 mb-8">
                Based on your learning needs, here are our recommended tutors
              </p>

              {!hasSearched ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <Lightbulb className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Select your subjects and click "Get Suggestions" to find the perfect tutor</p>
                  </CardContent>
                </Card>
              ) : suggestions.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <p className="text-gray-600">No tutors found matching your criteria. Try selecting different subjects.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {suggestions.map((tutor, index) => (
                    <Card key={tutor.id} className="hover:shadow-lg transition">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                #{index + 1} Match
                              </span>
                            </div>
                            <h3 className="text-xl font-bold">{tutor.name}</h3>
                            <p className="text-sm text-gray-600">{tutor.department}</p>
                          </div>
                          <div className="flex items-center gap-1 bg-yellow-50 px-3 py-2 rounded">
                            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                            <span className="font-bold">{tutor.rating}</span>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-4">{tutor.bio}</p>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-xs font-semibold text-gray-700 mb-2">Expertise:</p>
                            <div className="flex flex-wrap gap-1">
                              {tutor.expertise.slice(0, 3).map((exp: string) => (
                                <span
                                  key={exp}
                                  className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded"
                                >
                                  {exp}
                                </span>
                              ))}
                              {tutor.expertise.length > 3 && (
                                <span className="inline-block text-xs text-gray-600">+{tutor.expertise.length - 3}</span>
                              )}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-700 mb-2">Info:</p>
                            <div className="space-y-1 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {tutor.yearsOfExperience}y exp
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {tutor.meetingType.join(", ")}
                              </div>
                            </div>
                          </div>
                        </div>

                        <Link href={`/tutor/${tutor.id}`}>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            View Profile
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
