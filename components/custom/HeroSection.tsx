"use client"
import { useState } from "react"
import type React from "react"

import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { Sparkles } from "lucide-react"
import axios from "axios"
import { MultilingualCard } from "./Card"

export interface LanguageData {
  [key: string]: string
}

const HeroSection = () => {
  const [sentence, setSentence] = useState("")
  const [result, setResult] = useState<LanguageData | null>(null)
  const [loading, setLoading] = useState(false)

  const handleGenerateSentence = async () => {
    if (!sentence.trim()) return

    try {
      setLoading(true)
      const res = await axios.post(`/api/grok`, {
        sentence,
      })
      // console.log(res.data.data)
      setResult(JSON.parse(res?.data.data))
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) {
      handleGenerateSentence()
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center px-4 py-12">
     
      <div className="w-full max-w-2xl space-y-8 mb-12">
      
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">AI Translation Generator</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            Translate{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-cyan-400 to-blue-400">
              Your Words
            </span>{" "}
            Instantly
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Get your text translated across 10 different languages in seconds. Perfect for global communication.
          </p>
        </div>

        <div className="space-y-4">
          <div className="relative group">
            <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-cyan-600 rounded-lg blur opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            <div className="relative flex gap-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition-colors">
              <Input
                className="flex-1 bg-transparent border-0 text-white placeholder-slate-500 focus-visible:ring-0 text-lg"
                placeholder="Enter text to translate..."
                value={sentence}
                onChange={(e) => setSentence(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <Button
                onClick={handleGenerateSentence}
                disabled={loading || !sentence.trim()}
                className="bg-linear-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-md px-6 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generating...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Generate
                  </div>
                )}
              </Button>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-slate-500">
          Supports: English, Hindi, Hinglish, Urdu, Punjabi, Kashmiri, Bhojpuri, Bengali, Tamil, Telugu, Gujarati, Marathi
        </p>
      </div>

      {result != null && (
        <div className="w-full max-w-4xl flex justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <MultilingualCard data={result} />
        </div>
      )}
    </div>
  )
}

export default HeroSection
