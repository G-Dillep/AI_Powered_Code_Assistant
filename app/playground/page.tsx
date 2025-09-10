"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useState } from "react"
import { submitCode } from "@/lib/api"

export default function PlaygroundPage() {
  const [code, setCode] = useState("")
  const [language, setLanguage] = useState("python")
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<any | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (!code.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await submitCode(code, language)

      if (response.error) {
        setError(response.error)
        return
      }

  setResults(response)
    } catch (error) {
      console.error("Error submitting code:", error)
      setError("Failed to process code. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleApplyFix = () => {
    if (results?.corrected_code) {
      setCode(results.corrected_code)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {error && (
          <Alert className="mb-6 border-destructive">
            <AlertDescription className="text-destructive">{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
          
          <Card className="flex flex-col">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle>Code Editor</CardTitle>
                <div className="flex items-center gap-4">
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="python">Python</SelectItem>
                      <SelectItem value="javascript">JavaScript</SelectItem>
                      <SelectItem value="java">Java</SelectItem>
                      <SelectItem value="cpp">C++</SelectItem>
                      <SelectItem value="typescript">TypeScript</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={handleSubmit} disabled={isLoading || !code.trim()}>
                    {isLoading ? "Processing..." : "Send to AI"}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Write your code here..."
                className="w-full h-full min-h-[400px] p-4 border rounded-md bg-background text-foreground font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </CardContent>
          </Card>

          
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>AI Analysis</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              {!results ? (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  Submit your code to see AI suggestions
                </div>
              ) : (
                <Tabs defaultValue="variables" className="h-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="variables">Variable Suggestions</TabsTrigger>
                    <TabsTrigger value="tests">Test Cases</TabsTrigger>
                    <TabsTrigger value="corrections">Corrected Code</TabsTrigger>
                  </TabsList>

                  <TabsContent value="variables" className="mt-4">
                    <div className="space-y-3">
                      {results.variable_suggestions ? (
                        Array.isArray(results.variable_suggestions) ? (
                          results.variable_suggestions.map((suggestion: any, index: number) => (
                            <div key={index} className="flex items-center justify-between p-3 border rounded-md">
                              <span className="text-muted-foreground font-mono">{suggestion.old || suggestion[0] || ''}</span>
                              <span></span>
                              <span className="font-medium font-mono">{suggestion.new || suggestion[1] || ''}</span>
                            </div>
                          ))
                        ) : (
                          Object.entries(results.variable_suggestions).map(([oldName, newName], index) => (
                            <div key={index} className="flex items-center justify-between p-3 border rounded-md">
                              <span className="text-muted-foreground font-mono">{oldName}</span>
                              <span></span>
                              <span className="font-medium font-mono">{String(newName)}</span>
                            </div>
                          ))
                        )
                      ) : (
                        <p className="text-muted-foreground text-center py-8">No variable suggestions available</p>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="tests" className="mt-4">
                    <div className="space-y-3">
                      {results.test_cases?.length > 0 ? (
                        results.test_cases.map((testCase: any, index: number) => {
                          const expected = testCase.expected_output ?? testCase.output ?? testCase.expectedOutput ?? ''
                          return (
                            <div key={index} className="p-3 border rounded-md">
                              <div className="text-sm text-muted-foreground mb-1">Input:</div>
                              <div className="font-mono text-sm mb-3 p-2 bg-muted rounded">{testCase.input}</div>
                              <div className="text-sm text-muted-foreground mb-1">Expected Output:</div>
                              <div className="font-mono text-sm p-2 bg-muted rounded">{expected}</div>
                            </div>
                          )
                        })
                      ) : (
                        <p className="text-muted-foreground text-center py-8">No test cases available</p>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="corrections" className="mt-4">
                    <div className="space-y-4">
                      {results.corrected_code ? (
                        <>
                          <pre className="p-4 border rounded-md bg-muted font-mono text-sm overflow-auto max-h-96">
                            {results.corrected_code}
                          </pre>
                          <Button onClick={handleApplyFix} className="w-full">
                            Apply Fix
                          </Button>
                        </>
                      ) : (
                        <p className="text-muted-foreground text-center py-8">No corrections available</p>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
