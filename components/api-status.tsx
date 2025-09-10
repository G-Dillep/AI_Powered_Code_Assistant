"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"

export function ApiStatus() {
  const [status, setStatus] = useState<"checking" | "online" | "offline">("checking")
  const [lastChecked, setLastChecked] = useState<Date | null>(null)

  const checkApiStatus = async () => {
    setStatus("checking")
    try {
      const response = await fetch("http://localhost:5000/api/health", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })

      if (response.ok) {
        setStatus("online")
      } else {
        setStatus("offline")
      }
    } catch (error) {
      setStatus("offline")
    }
    setLastChecked(new Date())
  }

  useEffect(() => {
    checkApiStatus()
    
    const interval = setInterval(checkApiStatus, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-2">
      <Badge variant={status === "online" ? "default" : status === "offline" ? "destructive" : "secondary"}>
        {status === "checking" && "Checking..."}
        {status === "online" && "API Online"}
        {status === "offline" && "API Offline"}
      </Badge>

      <Button variant="ghost" size="sm" onClick={checkApiStatus} disabled={status === "checking"}>
        <RefreshCw className={`h-4 w-4 ${status === "checking" ? "animate-spin" : ""}`} />
      </Button>

      {lastChecked && (
        <span className="text-xs text-muted-foreground">Last checked: {lastChecked.toLocaleTimeString()}</span>
      )}
    </div>
  )
}
