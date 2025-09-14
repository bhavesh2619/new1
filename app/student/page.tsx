import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, FileText, CheckCircle, Clock, AlertCircle, Download, QrCode, Share2 } from "lucide-react"

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container max-w-7xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-2">Student Dashboard</h1>
          <p className="text-muted-foreground text-pretty">Manage your academic credentials and submissions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-sm text-muted-foreground">Verified Credentials</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-sm text-muted-foreground">Pending Verification</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-sm text-muted-foreground">Submissions Checked</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">96%</p>
                  <p className="text-sm text-muted-foreground">Avg. Originality</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="credentials" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="credentials">My Credentials</TabsTrigger>
            <TabsTrigger value="submissions">Submissions</TabsTrigger>
            <TabsTrigger value="upload">Upload New</TabsTrigger>
          </TabsList>

          <TabsContent value="credentials" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Bachelor of Science in Computer Science</CardTitle>
                      <CardDescription>Massachusetts Institute of Technology • 2023</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Verified</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Blockchain Hash</p>
                      <p className="font-mono text-sm">0x7a8b9c2d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <QrCode className="h-4 w-4 mr-2" />
                        QR Code
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                      <Button size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Master of Science in Artificial Intelligence</CardTitle>
                      <CardDescription>Stanford University • 2024</CardDescription>
                    </div>
                    <Badge variant="secondary">Pending</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Verification Progress</span>
                        <span className="text-sm text-muted-foreground">75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Your credential is being processed. Expected completion: 2-3 business days.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Professional Certificate in Blockchain Development</CardTitle>
                      <CardDescription>IBM • 2024</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Verified</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Blockchain Hash</p>
                      <p className="font-mono text-sm">0x1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <QrCode className="h-4 w-4 mr-2" />
                        QR Code
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                      <Button size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="submissions" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Machine Learning Research Paper</CardTitle>
                      <CardDescription>Submitted 2 days ago • CS 229 Final Project</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">98% Original</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Originality Score</span>
                      <span className="text-sm font-bold text-green-600">98%</span>
                    </div>
                    <Progress value={98} className="h-2" />
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>No significant plagiarism detected</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Blockchain Architecture Essay</CardTitle>
                      <CardDescription>Submitted 1 week ago • CS 251 Assignment</CardDescription>
                    </div>
                    <Badge variant="destructive">72% Original</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Originality Score</span>
                      <span className="text-sm font-bold text-red-600">72%</span>
                    </div>
                    <Progress value={72} className="h-2" />
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <AlertCircle className="h-4 w-4 text-red-500" />
                      <span>Potential plagiarism detected in 3 sections</span>
                    </div>
                    <Button size="sm" variant="outline">
                      View Detailed Report
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Data Structures Implementation</CardTitle>
                      <CardDescription>Submitted 2 weeks ago • CS 106B Project</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">95% Original</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Originality Score</span>
                      <span className="text-sm font-bold text-green-600">95%</span>
                    </div>
                    <Progress value={95} className="h-2" />
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Excellent originality score</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upload Credential</CardTitle>
                  <CardDescription>Upload your academic credentials for blockchain verification</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground mb-4">
                      Drag and drop your credential file here, or click to browse
                    </p>
                    <Button variant="outline">Choose File</Button>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Institution</label>
                    <input
                      type="text"
                      placeholder="e.g., Stanford University"
                      className="w-full p-3 border rounded-lg bg-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Credential Type</label>
                    <select className="w-full p-3 border rounded-lg bg-input">
                      <option>Select credential type</option>
                      <option>Bachelor's Degree</option>
                      <option>Master's Degree</option>
                      <option>PhD</option>
                      <option>Certificate</option>
                      <option>Transcript</option>
                    </select>
                  </div>
                  <Button className="w-full">Submit for Verification</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Submit Assignment</CardTitle>
                  <CardDescription>Submit your academic work for plagiarism checking</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground mb-4">Upload your assignment, paper, or thesis</p>
                    <Button variant="outline">Choose File</Button>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Course</label>
                    <input
                      type="text"
                      placeholder="e.g., CS 229 - Machine Learning"
                      className="w-full p-3 border rounded-lg bg-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Assignment Type</label>
                    <select className="w-full p-3 border rounded-lg bg-input">
                      <option>Select assignment type</option>
                      <option>Research Paper</option>
                      <option>Essay</option>
                      <option>Thesis</option>
                      <option>Project Report</option>
                      <option>Code Assignment</option>
                    </select>
                  </div>
                  <Button className="w-full">Check for Plagiarism</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
