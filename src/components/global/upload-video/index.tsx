"use client"

import { Button } from "@/components/ui/button"
import { Upload, X, FileVideo, Check, AlertCircle } from "lucide-react"
import { useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import Modal from "../modal"

type UploadState = "idle" | "uploading" | "processing" | "success" | "error"

type UploadedFile = {
  file: File
  progress: number
  state: UploadState
  error?: string
}

type Props = {
  workspaceId: string
  folderId?: string
}

export default function UploadVideo({ workspaceId, folderId }: Props) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return

    const videoFiles = Array.from(files).filter(file =>
      file.type.startsWith('video/')
    )

    if (videoFiles.length === 0) {
      return
    }

    const newFiles: UploadedFile[] = videoFiles.map(file => ({
      file,
      progress: 0,
      state: "idle" as UploadState
    }))

    setUploadedFiles(prev => [...prev, ...newFiles])

    // Start uploading files
    newFiles.forEach((uploadFile, index) => {
      uploadFile.state = "uploading"
      uploadVideo(uploadFile.file, uploadedFiles.length + index)
    })
  }

  const uploadVideo = async (file: File, index: number) => {
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("workspaceId", workspaceId)
      if (folderId) {
        formData.append("folderId", folderId)
      }

      // Use XMLHttpRequest to track upload progress
      const xhr = new XMLHttpRequest()

      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable) {
          const progress = Math.round((e.loaded / e.total) * 100)
          setUploadedFiles(prev => {
            const updated = [...prev]
            if (updated[index]) {
              updated[index].progress = progress
            }
            return updated
          })
        }
      })

      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          setUploadedFiles(prev => {
            const updated = [...prev]
            if (updated[index]) {
              updated[index].state = "processing"
            }
            return updated
          })

          // Poll for processing completion
          const response = JSON.parse(xhr.responseText)
          if (response.data?.videoId) {
            // For now, mark as success after a delay
            // In production, you'd poll the video status
            setTimeout(() => {
              setUploadedFiles(prev => {
                const updated = [...prev]
                if (updated[index]) {
                  updated[index].state = "success"
                }
                return updated
              })
            }, 2000)
          }
        } else {
          setUploadedFiles(prev => {
            const updated = [...prev]
            if (updated[index]) {
              updated[index].state = "error"
              updated[index].error = "Upload failed"
            }
            return updated
          })
        }
      })

      xhr.addEventListener("error", () => {
        setUploadedFiles(prev => {
          const updated = [...prev]
          if (updated[index]) {
            updated[index].state = "error"
            updated[index].error = "Network error"
          }
          return updated
        })
      })

      xhr.open("POST", "/api/recording/upload")
      xhr.send(formData)
    } catch (error) {
      console.error("Upload error:", error)
      setUploadedFiles(prev => {
        const updated = [...prev]
        if (updated[index]) {
          updated[index].state = "error"
          updated[index].error = "Upload failed"
        }
        return updated
      })
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files)
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const getStateIcon = (state: UploadState) => {
    switch (state) {
      case "success":
        return <Check className="size-5 text-green-500" />
      case "error":
        return <AlertCircle className="size-5 text-red-500" />
      case "processing":
        return <div className="size-5 border-2 border-[#7320DD] border-t-transparent rounded-full animate-spin" />
      default:
        return <FileVideo className="size-5 text-[#7320DD]" />
    }
  }

  return (
    <Modal
      title="Upload Videos"
      description="Upload videos to your workspace. Supported formats: MP4, MOV, AVI, WebM"
      trigger={
        <Button
          variant="outline"
          className="border-border/50 hover:border-[#7320DD]/30 hover:bg-[#7320DD]/5 text-foreground flex items-center gap-2 transition-all duration-200"
        >
          <Upload size={18} />
          <span>Upload</span>
        </Button>
      }
    >
      <div className="space-y-4">
        {/* Drop Zone */}
        <div
          className={cn(
            "border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer",
            isDragging
              ? "border-[#7320DD] bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10"
              : "border-border/50 hover:border-[#7320DD]/30 hover:bg-[#7320DD]/5"
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 flex items-center justify-center border border-[#7320DD]/30">
              <Upload className="size-6 text-[#7320DD]" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Drop video files here or click to browse
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                MP4, MOV, AVI, WebM up to 2GB
              </p>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            multiple
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files)}
          />
        </div>

        {/* Uploaded Files List */}
        {uploadedFiles.length > 0 && (
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {uploadedFiles.map((uploadFile, index) => (
              <Card
                key={index}
                className={cn(
                  "border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300",
                  uploadFile.state === "success" && "border-green-500/30 bg-green-500/5",
                  uploadFile.state === "error" && "border-red-500/30 bg-red-500/5"
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30">
                      {getStateIcon(uploadFile.state)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {uploadFile.file.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatFileSize(uploadFile.file.size)}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 hover:bg-red-500/10 hover:text-red-500"
                          onClick={() => removeFile(index)}
                        >
                          <X className="size-4" />
                        </Button>
                      </div>
                      {uploadFile.state === "uploading" && (
                        <div className="mt-2 space-y-1">
                          <Progress value={uploadFile.progress} className="h-1" />
                          <p className="text-xs text-muted-foreground">
                            Uploading... {uploadFile.progress}%
                          </p>
                        </div>
                      )}
                      {uploadFile.state === "processing" && (
                        <p className="text-xs text-[#7320DD] mt-2">
                          Processing video...
                        </p>
                      )}
                      {uploadFile.state === "success" && (
                        <p className="text-xs text-green-500 mt-2">
                          Upload complete!
                        </p>
                      )}
                      {uploadFile.state === "error" && (
                        <p className="text-xs text-red-500 mt-2">
                          {uploadFile.error || "Upload failed"}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Actions */}
        {uploadedFiles.length > 0 && (
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setUploadedFiles([])}
            >
              Clear All
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white"
              disabled={uploadedFiles.some(f => f.state === "uploading" || f.state === "processing")}
            >
              Done
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}
