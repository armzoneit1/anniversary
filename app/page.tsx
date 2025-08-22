"use client"

import { useState } from "react"
import { Calendar, Clock, MapPin, Star, ChevronLeft, ChevronRight, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const courts = [
  {
    id: 1,
    name: "Court A",
    type: "Premium",
    price: 25,
    rating: 4.8,
    features: ["Air Conditioned", "LED Lighting", "Premium Flooring"],
  },
  {
    id: 2,
    name: "Court B",
    type: "Standard",
    price: 20,
    rating: 4.5,
    features: ["Good Lighting", "Standard Flooring", "Fan Cooling"],
  },
  {
    id: 3,
    name: "Court C",
    type: "Premium",
    price: 25,
    rating: 4.9,
    features: ["Air Conditioned", "LED Lighting", "Premium Flooring"],
  },
  {
    id: 4,
    name: "Court D",
    type: "Standard",
    price: 20,
    rating: 4.3,
    features: ["Good Lighting", "Standard Flooring", "Fan Cooling"],
  },
]

const timeSlots = [
  "06:00 - 07:00",
  "07:00 - 08:00",
  "08:00 - 09:00",
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "13:00 - 14:00",
  "14:00 - 15:00",
  "15:00 - 16:00",
  "16:00 - 17:00",
  "17:00 - 18:00",
  "18:00 - 19:00",
  "19:00 - 20:00",
  "20:00 - 21:00",
  "21:00 - 22:00",
]

const bookedSlots = ["09:00 - 10:00", "14:00 - 15:00", "18:00 - 19:00"]

export default function BadmintonBooking() {
  const [selectedCourt, setSelectedCourt] = useState<number | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }

    return days
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isPastDate = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date < today
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev)
      if (direction === "prev") {
        newMonth.setMonth(prev.getMonth() - 1)
      } else {
        newMonth.setMonth(prev.getMonth() + 1)
      }
      return newMonth
    })
  }

  const handleBooking = () => {
    if (selectedCourt && selectedDate && selectedTimeSlot) {
      const court = courts.find((c) => c.id === selectedCourt)
      alert(
        `Booking confirmed!\nCourt: ${court?.name}\nDate: ${formatDate(selectedDate)}\nTime: ${selectedTimeSlot}\nPrice: $${court?.price}`,
      )
    }
  }

  const days = getDaysInMonth(currentMonth)
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const isTimeColumnEnabled = selectedCourt !== null && selectedDate !== null

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">BC</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">BadmintonCourt</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">
                Home
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">
                Courts
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">
                About
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium">
                Contact
              </a>
            </nav>
            <Button className="bg-green-600 hover:bg-green-700">Sign In</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Book Your Perfect Badminton Court</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Premium badminton courts available for booking. Follow the simple 3-step process to secure your court.
          </p>
        </div>
      </section>

      {/* Main Booking Section - 3 Column Layout */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Column 1: Select a Court */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                  <MapPin className="w-6 h-6 mr-2 text-green-600" />
                  Select a Court
                </h3>
              </div>

              <div className="space-y-4">
                {courts.map((court) => (
                  <Card
                    key={court.id}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                      selectedCourt === court.id
                        ? "ring-2 ring-green-600 bg-green-50 shadow-md"
                        : "hover:bg-gray-50 hover:shadow-md"
                    }`}
                    onClick={() => {
                      setSelectedCourt(court.id)
                      setSelectedTimeSlot(null) // Reset time slot when court changes
                    }}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg font-semibold">{court.name}</CardTitle>
                          <CardDescription className="flex items-center mt-1">
                            <Star className="w-4 h-4 text-yellow-400 mr-1 fill-current" />
                            <span className="font-medium">{court.rating}</span>
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={court.type === "Premium" ? "default" : "secondary"}
                            className={court.type === "Premium" ? "bg-purple-600" : ""}
                          >
                            {court.type}
                          </Badge>
                          <p className="text-xl font-bold text-green-600 mt-1">${court.price}/hr</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex flex-wrap gap-1">
                        {court.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Column 2: Choose Date */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Calendar className="w-6 h-6 mr-2 text-green-600" />
                  Choose Date
                </h3>
              </div>

              <Card className="w-full">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-semibold">
                      {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                    </h4>
                    <div className="flex space-x-1">
                      <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                      <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                        {day}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {days.map((day, index) => (
                      <div key={index} className="aspect-square">
                        {day && (
                          <button
                            onClick={() => {
                              if (!isPastDate(day)) {
                                setSelectedDate(day)
                                setSelectedTimeSlot(null) // Reset time slot when date changes
                              }
                            }}
                            disabled={isPastDate(day)}
                            className={`w-full h-full rounded-md text-sm font-medium transition-colors ${
                              isPastDate(day)
                                ? "text-gray-300 cursor-not-allowed"
                                : selectedDate?.toDateString() === day.toDateString()
                                  ? "bg-green-600 text-white shadow-md"
                                  : isToday(day)
                                    ? "bg-blue-100 text-blue-600 hover:bg-blue-200"
                                    : "hover:bg-gray-100 text-gray-700"
                            }`}
                          >
                            {day.getDate()}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {selectedDate && (
                    <div className="mt-4 p-3 bg-green-50 rounded-md border border-green-200">
                      <p className="text-sm font-medium text-green-800">Selected: {formatDate(selectedDate)}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Column 3: Select Time */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    isTimeColumnEnabled ? "bg-green-600 text-white" : "bg-gray-300 text-gray-500"
                  }`}
                >
                  3
                </div>
                <h3
                  className={`text-2xl font-bold flex items-center ${
                    isTimeColumnEnabled ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  <Clock className={`w-6 h-6 mr-2 ${isTimeColumnEnabled ? "text-green-600" : "text-gray-400"}`} />
                  Select Time
                </h3>
              </div>

              <Card className={`w-full ${!isTimeColumnEnabled ? "bg-gray-50" : ""}`}>
                <CardContent className="p-6">
                  {!isTimeColumnEnabled ? (
                    <div className="text-center py-12">
                      <Lock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 font-medium mb-2">Please select a court and date first</p>
                      <p className="text-sm text-gray-400">Complete steps 1 and 2 to view available time slots</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto">
                        {timeSlots.map((slot) => {
                          const isBooked = bookedSlots.includes(slot)
                          const isSelected = selectedTimeSlot === slot

                          return (
                            <button
                              key={slot}
                              onClick={() => !isBooked && setSelectedTimeSlot(slot)}
                              disabled={isBooked}
                              className={`p-3 rounded-md text-sm font-medium transition-colors text-left ${
                                isBooked
                                  ? "bg-red-50 text-red-400 cursor-not-allowed border border-red-200"
                                  : isSelected
                                    ? "bg-green-600 text-white shadow-md"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <span>{slot}</span>
                                {isBooked && (
                                  <Badge variant="destructive" className="text-xs">
                                    Booked
                                  </Badge>
                                )}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                      {selectedTimeSlot && (
                        <div className="mt-4 p-3 bg-green-50 rounded-md border border-green-200">
                          <p className="text-sm font-medium text-green-800">Selected: {selectedTimeSlot}</p>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Booking Summary Section */}
          <div className="mt-12">
            <Card className="bg-white shadow-lg border-2 border-gray-100">
              <CardHeader className="bg-gray-50 border-b">
                <CardTitle className="text-2xl font-bold text-gray-900">Booking Summary</CardTitle>
                <CardDescription>Review your selection before confirming your booking</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div className="text-center md:text-left">
                    <p className="text-sm text-gray-500 uppercase tracking-wide font-medium mb-1">Court</p>
                    <p className="text-lg font-bold text-gray-900">
                      {selectedCourt ? courts.find((c) => c.id === selectedCourt)?.name : "Not selected"}
                    </p>
                    {selectedCourt && (
                      <Badge
                        variant={
                          courts.find((c) => c.id === selectedCourt)?.type === "Premium" ? "default" : "secondary"
                        }
                        className="mt-1"
                      >
                        {courts.find((c) => c.id === selectedCourt)?.type}
                      </Badge>
                    )}
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-sm text-gray-500 uppercase tracking-wide font-medium mb-1">Date</p>
                    <p className="text-lg font-bold text-gray-900">
                      {selectedDate
                        ? selectedDate.toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          })
                        : "Not selected"}
                    </p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-sm text-gray-500 uppercase tracking-wide font-medium mb-1">Time</p>
                    <p className="text-lg font-bold text-gray-900">{selectedTimeSlot || "Not selected"}</p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-sm text-gray-500 uppercase tracking-wide font-medium mb-1">Total Price</p>
                    <p className="text-2xl font-bold text-green-600">
                      {selectedCourt ? `$${courts.find((c) => c.id === selectedCourt)?.price}` : "$0"}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <Button
                    onClick={handleBooking}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                    disabled={!selectedCourt || !selectedDate || !selectedTimeSlot}
                  >
                    {!selectedCourt || !selectedDate || !selectedTimeSlot
                      ? "Complete all steps to book"
                      : "Confirm Booking"}
                  </Button>
                  {(!selectedCourt || !selectedDate || !selectedTimeSlot) && (
                    <p className="text-center text-sm text-gray-500 mt-2">
                      Please complete all three steps above to proceed with your booking
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
