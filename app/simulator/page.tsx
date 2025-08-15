"use client"

import { NavigationHeader } from "@/components/navigation-header"
import { SimulationCard } from "@/components/simulation-card"
import { ExploitLogo } from "@/components/exploit-logo"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Monitor, Target, Zap, BookOpen, Shield } from "lucide-react"
import Link from "next/link"

export default function SimulatorPage() {
  const simulationModules = [
    {
      id: "popup-ads",
      title: "Pop-up Advertisement Simulator",
      description:
        "Experience intrusive pop-up ads and learn advanced identification techniques for modern adware threats.",
      icon: <AlertTriangle className="h-6 w-6" />,
      difficulty: "Beginner" as const,
      href: "/simulator/popup-ads",
      estimatedTime: "5-8 min",
    },
    {
      id: "browser-hijack",
      title: "Browser Hijacking Simulator",
      description: "Witness how sophisticated adware modifies browser settings and compromises user security.",
      icon: <Monitor className="h-6 w-6" />,
      difficulty: "Intermediate" as const,
      href: "/simulator/browser-hijack",
      estimatedTime: "8-12 min",
    },
    {
      id: "redirect-attacks",
      title: "Malicious Redirect Simulator",
      description: "Experience complex redirect chains and learn to identify suspicious website behavior patterns.",
      icon: <Target className="h-6 w-6" />,
      difficulty: "Intermediate" as const,
      href: "/simulator/redirects",
      estimatedTime: "6-10 min",
    },
    {
      id: "tracking-demo",
      title: "Advanced Tracking Demonstration",
      description:
        "Understand sophisticated user tracking methods and privacy invasion techniques used by modern adware.",
      icon: <Zap className="h-6 w-6" />,
      difficulty: "Advanced" as const,
      href: "/simulator/tracking",
      estimatedTime: "10-15 min",
    },
  ]

  const educationModules = [
    {
      title: "Identification Training",
      description: "Learn to recognize various types of adware and malicious software patterns.",
      icon: <BookOpen className="h-6 w-6" />,
      href: "/education/identification",
      estimatedTime: "15-20 min",
    },
    {
      title: "Prevention Strategies",
      description: "Master proactive techniques to prevent adware infections and security breaches.",
      icon: <Shield className="h-6 w-6" />,
      href: "/education/prevention",
      estimatedTime: "12-18 min",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <NavigationHeader />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <ExploitLogo className="h-16 w-16" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Adware Simulation Center
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Interactive learning environment for understanding adware behavior, detection techniques, and prevention strategies.
          </p>
        </div>

        {/* Simulation Modules */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="h-6 w-6 text-red-600" />
            <h2 className="text-2xl font-bold text-white">
              Simulation Modules
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {simulationModules.map((module) => (
              <SimulationCard
                key={module.id}
                id={module.id}
                title={module.title}
                description={module.description}
                icon={module.icon}
                difficulty={module.difficulty}
                href={module.href}
                estimatedTime={module.estimatedTime}
              />
            ))}
          </div>
        </section>

        {/* Educational Resources */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-white">
              Educational Resources
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationModules.map((module, index) => (
              <Link key={index} href={module.href}>
                <Card className="h-full hover:shadow-lg transition-shadow duration-200 border-blue-200 dark:border-blue-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                        {module.icon}
                      </div>
                      <span className="text-gray-900 dark:text-gray-100">{module.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {module.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {module.estimatedTime}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Safety Disclaimer */}
        <Card className="bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-yellow-800 dark:text-yellow-200">
              <Shield className="h-6 w-6" />
              Safety & Educational Purpose
            </CardTitle>
          </CardHeader>
          <CardContent className="text-yellow-700 dark:text-yellow-300">
            <p>
              This simulator is designed for educational purposes only. All simulations are contained within this
              application and do not pose any real security threats to your system. The goal is to provide a safe
              learning environment for understanding adware behavior and developing detection skills.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
