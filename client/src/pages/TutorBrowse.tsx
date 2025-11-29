import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { Search, Star, MapPin, Clock } from "lucide-react";

export default function TutorBrowse() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExpertise, setSelectedExpertise] = useState("");

  const { data: tutors = [], isLoading } = trpc.tutor.search.useQuery({
    query: searchQuery,
    expertise: selectedExpertise,
  });

  const expertiseOptions = [
    "Mathematics",
    "Physics",
    "Programming",
    "Chemistry",
    "English",
    "Database Design",
  ];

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

      {/* Search Section */}
      <section className="bg-white border-b">
        <div className="container py-8">
          <h1 className="text-3xl font-bold mb-6">Browse Tutors</h1>

          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search by name or expertise..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Expertise Filter */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Filter by Expertise:</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedExpertise === "" ? "default" : "outline"}
                  onClick={() => setSelectedExpertise("")}
                  size="sm"
                >
                  All
                </Button>
                {expertiseOptions.map((expertise) => (
                  <Button
                    key={expertise}
                    variant={selectedExpertise === expertise ? "default" : "outline"}
                    onClick={() => setSelectedExpertise(expertise)}
                    size="sm"
                  >
                    {expertise}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-8">
        <div className="container">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading tutors...</p>
            </div>
          ) : tutors.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No tutors found. Try adjusting your search.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutors.map((tutor) => (
                <Card key={tutor.id} className="hover:shadow-lg transition">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{tutor.name}</CardTitle>
                        <CardDescription>{tutor.department}</CardDescription>
                      </div>
                      <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{tutor.rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Bio */}
                    <p className="text-sm text-gray-600">{tutor.bio}</p>

                    {/* Expertise */}
                    <div>
                      <p className="text-xs font-semibold text-gray-700 mb-2">Expertise:</p>
                      <div className="flex flex-wrap gap-1">
                        {tutor.expertise.map((exp) => (
                          <span
                            key={exp}
                            className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded"
                          >
                            {exp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Meeting Type */}
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      {tutor.meetingType.join(", ")}
                    </div>

                    {/* Experience */}
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      {tutor.yearsOfExperience} years experience
                    </div>

                    {/* Reviews */}
                    <p className="text-xs text-gray-500">{tutor.reviewCount} reviews</p>

                    {/* View Profile Button */}
                    <Link href={`/tutor/${tutor.id}`}>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        View Profile
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
