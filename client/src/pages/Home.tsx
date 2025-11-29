import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { BookOpen, Search, Lightbulb, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Find/Suggest Tutor</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/browse">
              <a className="text-gray-600 hover:text-blue-600 transition">Browse Tutors</a>
            </Link>
            <Link href="/suggest">
              <a className="text-gray-600 hover:text-blue-600 transition">Get Suggestions</a>
            </Link>
            <Link href="/my-sessions">
              <a className="text-gray-600 hover:text-blue-600 transition">My Sessions</a>
            </Link>
            <Link href="/feedback">
              <a className="text-gray-600 hover:text-blue-600 transition">Feedback</a>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Find Your Perfect Tutor
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Connect with experienced tutors in mathematics, physics, programming, chemistry, and more.
            Get personalized learning support tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/browse">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Search className="mr-2 h-5 w-5" />
                Browse All Tutors
              </Button>
            </Link>
            <Link href="/suggest">
              <Button size="lg" variant="outline">
                <Lightbulb className="mr-2 h-5 w-5" />
                Get Suggestions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <h3 className="text-3xl font-bold text-center mb-12">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Search className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Search & Browse</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Explore our network of qualified tutors. Filter by expertise, availability, and meeting type.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>View Profiles</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Check tutor qualifications, experience, ratings, and reviews from other students.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BookOpen className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Book Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Schedule sessions at convenient times. Choose between online or in-person meetings.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">6+</div>
              <p className="text-blue-100">Expert Tutors</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <p className="text-blue-100">Subject Areas</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.7★</div>
              <p className="text-blue-100">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Ready to Get Started?</h3>
          <p className="text-gray-600 mb-8">
            Whether you need help with specific subjects or want personalized recommendations,
            we have the right tutor for you.
          </p>
          <Link href="/suggest">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Get Personalized Suggestions
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container text-center">
          <p>&copy; 2025 Find/Suggest Tutor System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
