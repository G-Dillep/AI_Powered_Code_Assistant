import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Code, Lightbulb, TestTube, Wrench } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Gemini-powered Code Assistant
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Write code, get AI suggestions, test cases, and corrections instantly.
          </p>
          <Link href="/playground">
            <Button size="lg" className="text-lg px-8 py-6">
              Try Playground
            </Button>
          </Link>
        </div>
      </section>

      
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center">
            <CardHeader>
              <Code className="w-12 h-12 mx-auto mb-4 text-primary" />
              <CardTitle>Multi-language Editor</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Support for Python, Java, C++, JavaScript, and more with syntax highlighting.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Lightbulb className="w-12 h-12 mx-auto mb-4 text-primary" />
              <CardTitle>AI Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Get intelligent variable name suggestions to improve code readability.</CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <TestTube className="w-12 h-12 mx-auto mb-4 text-primary" />
              <CardTitle>Auto Test Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Automatically generate comprehensive test cases for your functions.</CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Wrench className="w-12 h-12 mx-auto mb-4 text-primary" />
              <CardTitle>Code Corrections</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>One-click fixes for bugs and improvements to your code quality.</CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      
      <footer className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground">© 2024 Gemini Code Assistant. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/playground" className="text-muted-foreground hover:text-foreground">
                Playground
              </Link>
              <Link href="/docs" className="text-muted-foreground hover:text-foreground">
                Docs
              </Link>
              <Link href="/settings" className="text-muted-foreground hover:text-foreground">
                Settings
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
