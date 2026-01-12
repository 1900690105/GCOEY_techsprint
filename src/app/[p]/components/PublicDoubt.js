import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  MessageCircle,
  Calendar,
  User,
  Search,
  Filter,
  ThumbsUp,
} from "lucide-react";

function PublicDoubt() {
  const [selectedDoubt, setSelectedDoubt] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [solution, setSolution] = useState({
    name: "",
    solutionText: "",
  });

  const doubts = [
    {
      name: "Rohan Mehta",
      doubt: "Circuit Analysis in Electrical Engineering",
      description:
        "I'm struggling to apply Kirchhoff's laws to solve complex circuits. Can someone explain an easy approach?",
      post_date: "2025-03-25",
      votes: 12,
      category: "Electrical",
    },
    {
      name: "Sneha Rajput",
      doubt: "Strength of Materials",
      description:
        "What is the difference between stress and strain, and how are they related in engineering applications?",
      post_date: "2025-03-24",
      votes: 8,
      category: "Mechanical",
    },
    {
      name: "Aryan Gupta",
      doubt: "Thermodynamics - Laws and Applications",
      description:
        "Can someone explain the significance of the second law of thermodynamics in real-world engineering problems?",
      post_date: "2025-03-23",
      votes: 15,
      category: "Mechanical",
    },
    {
      name: "Priya Sharma",
      doubt: "Data Structures and Algorithms",
      description:
        "Which data structure is best for fast searching, and why? Hash tables or binary search trees?",
      post_date: "2025-03-22",
      votes: 22,
      category: "Computer Science",
    },
    {
      name: "Kunal Desai",
      doubt: "Fluid Mechanics",
      description:
        "How do we determine whether a flow is laminar or turbulent in practical engineering applications?",
      post_date: "2025-03-21",
      votes: 5,
      category: "Mechanical",
    },
    {
      name: "Ananya Verma",
      doubt: "Control Systems",
      description:
        "What is the difference between open-loop and closed-loop control systems, and where are they used?",
      post_date: "2025-03-20",
      votes: 18,
      category: "Electronics",
    },
    {
      name: "Vikas Singh",
      doubt: "Database Management Systems",
      description:
        "Can someone explain the differences between SQL and NoSQL databases and when to use each?",
      post_date: "2025-03-19",
      votes: 14,
      category: "Computer Science",
    },
    {
      name: "Neha Kapoor",
      doubt: "Computer Networks",
      description:
        "How does TCP differ from UDP, and which one should be used for real-time applications?",
      post_date: "2025-03-18",
      votes: 9,
      category: "Computer Science",
    },
    {
      name: "Aditya Nair",
      doubt: "Machine Learning in Engineering",
      description:
        "What are the key differences between supervised and unsupervised learning in machine learning applications?",
      post_date: "2025-03-17",
      votes: 27,
      category: "Computer Science",
    },
    {
      name: "Pooja Iyer",
      doubt: "Embedded Systems",
      description:
        "What are the major differences between microcontrollers and microprocessors in embedded system design?",
      post_date: "2025-03-16",
      votes: 11,
      category: "Electronics",
    },
  ];

  const handleGiveSolution = (doubt) => {
    setSelectedDoubt(doubt);
  };

  const handleCloseDialog = () => {
    setSelectedDoubt(null);
    setSolution({ name: "", solutionText: "" });
  };

  const handleSubmitSolution = () => {
    // Here you would typically send the solution to a backend
    console.log("Solution submitted:", {
      doubt: selectedDoubt,
      solution,
    });
    handleCloseDialog();
  };

  const filteredDoubts = doubts.filter(
    (item) =>
      item.doubt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [...new Set(doubts.map((doubt) => doubt.category))];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const displayedDoubts =
    selectedCategory === "All"
      ? filteredDoubts
      : filteredDoubts.filter((doubt) => doubt.category === selectedCategory);

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-indigo-700">
          Engineering Doubts Forum
        </h1>
        <Button className="bg-indigo-600 hover:bg-indigo-700">
          Ask a Question
        </Button>
      </div>

      {/* Search and filter section */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search doubts, topics, or names..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto py-1">
          <Button
            variant={selectedCategory === "All" ? "default" : "outline"}
            onClick={() => setSelectedCategory("All")}
            className="whitespace-nowrap"
          >
            All Topics
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Doubts list */}
      <div className="space-y-4">
        {displayedDoubts.length > 0 ? (
          displayedDoubts.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-5 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-indigo-100 text-indigo-800 mb-3">
                    {item.category}
                  </span>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {item.doubt}
                  </h2>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <ThumbsUp className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.votes}</span>
                </div>
              </div>
              <p className="mt-3 text-gray-700 leading-relaxed">
                {item.description}
              </p>
              <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
                <div className="flex space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    <span>{item.name}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{item.post_date}</span>
                  </div>
                </div>
                <Button
                  onClick={() => handleGiveSolution(item)}
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Answer
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg">No matching doubts found</p>
            <Button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              variant="outline"
              className="mt-4"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>

      {selectedDoubt && (
        <Dialog open={!!selectedDoubt} onOpenChange={handleCloseDialog}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-xl">
                Answer: {selectedDoubt.doubt}
              </DialogTitle>
              <DialogDescription>
                Help <span className="font-medium">{selectedDoubt.name}</span>{" "}
                with their question about {selectedDoubt.category} engineering
              </DialogDescription>
            </DialogHeader>

            <div className="my-1 p-3 bg-gray-50 rounded-md">
              <p className="text-gray-700">{selectedDoubt.description}</p>
            </div>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Your Name
                </Label>
                <Input
                  id="name"
                  value={solution.name}
                  onChange={(e) =>
                    setSolution((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="col-span-3"
                  placeholder="Enter your name"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="solution" className="text-right">
                  Your Answer
                </Label>
                <Textarea
                  id="solution"
                  value={solution.solutionText}
                  onChange={(e) =>
                    setSolution((prev) => ({
                      ...prev,
                      solutionText: e.target.value,
                    }))
                  }
                  className="col-span-3"
                  placeholder="Provide a detailed, helpful answer..."
                  rows={6}
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={handleCloseDialog}
                className="mr-2"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                onClick={handleSubmitSolution}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                Submit Answer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

export default PublicDoubt;
