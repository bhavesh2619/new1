import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { QrCode, Search, Shield, CheckCircle, AlertCircle, Calendar, Building, User, Hash } from "lucide-react"

export default function VerificationPortal() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container max-w-6xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-balance mb-4">Credential Verification Portal</h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Instantly verify academic credentials using blockchain technology. Enter a credential ID or scan a QR code
            to get started.
          </p>
        </div>

        <Tabs defaultValue="verify" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="verify">Verify Credential</TabsTrigger>
            <TabsTrigger value="results">Recent Verifications</TabsTrigger>
          </TabsList>

          <TabsContent value="verify" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Verification Input */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Search className="h-5 w-5 mr-2" />
                    Enter Credential ID
                  </CardTitle>
                  <CardDescription>Enter the unique credential identifier to verify authenticity</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Credential ID</label>
                    <input
                      type="text"
                      placeholder="e.g., EDU-2024-MIT-CS-001234"
                      className="w-full p-3 border rounded-lg bg-input font-mono"
                    />
                  </div>
                  <Button className="w-full" size="lg">
                    <Shield className="h-4 w-4 mr-2" />
                    Verify Credential
                  </Button>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">or</p>
                    <Button variant="outline" className="w-full bg-transparent">
                      <QrCode className="h-4 w-4 mr-2" />
                      Scan QR Code
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* QR Scanner */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <QrCode className="h-5 w-5 mr-2" />
                    QR Code Scanner
                  </CardTitle>
                  <CardDescription>Scan the QR code from the credential document</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-square bg-muted/30 rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center">
                    <div className="text-center">
                      <QrCode className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-sm text-muted-foreground mb-4">Position the QR code within the frame</p>
                      <Button variant="outline">Enable Camera</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sample Verification Result */}
            <Card className="border-2 border-green-200 bg-green-50/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center text-green-800">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Verification Successful
                  </CardTitle>
                  <Badge className="bg-green-100 text-green-800">Verified</Badge>
                </div>
                <CardDescription className="text-green-700">
                  This credential has been successfully verified on the blockchain
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <User className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Student Name</p>
                        <p className="font-medium">Sarah Chen</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Building className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Institution</p>
                        <p className="font-medium">Massachusetts Institute of Technology</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Date Issued</p>
                        <p className="font-medium">May 15, 2023</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Credential Type</p>
                      <p className="font-medium">Bachelor of Science in Computer Science</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">GPA</p>
                      <p className="font-medium">3.87 / 4.0</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Honors</p>
                      <p className="font-medium">Magna Cum Laude</p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <Hash className="h-5 w-5 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Blockchain Hash</p>
                  </div>
                  <p className="font-mono text-sm bg-background p-3 rounded border">
                    0x7a8b9c2d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f
                  </p>
                </div>

                <div className="flex space-x-3">
                  <Button variant="outline">View on Blockchain</Button>
                  <Button variant="outline">Download Report</Button>
                  <Button variant="outline">Share Verification</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Master of Science in Artificial Intelligence</CardTitle>
                      <CardDescription>Stanford University • Verified 2 hours ago</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Verified</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Student: Michael Rodriguez</p>
                      <p className="text-sm text-muted-foreground">Issued: January 20, 2024</p>
                    </div>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>PhD in Machine Learning</CardTitle>
                      <CardDescription>Carnegie Mellon University • Verified 1 day ago</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Verified</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Student: Lisa Thompson</p>
                      <p className="text-sm text-muted-foreground">Issued: March 10, 2024</p>
                    </div>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-200 bg-red-50/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center text-red-800">
                        <AlertCircle className="h-5 w-5 mr-2" />
                        Invalid Credential Detected
                      </CardTitle>
                      <CardDescription className="text-red-700">Attempted verification 3 days ago</CardDescription>
                    </div>
                    <Badge variant="destructive">Invalid</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Credential ID: EDU-2024-FAKE-001</p>
                    <p className="text-sm text-red-600">
                      This credential could not be verified on the blockchain and may be fraudulent.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Professional Certificate in Blockchain Development</CardTitle>
                      <CardDescription>IBM • Verified 1 week ago</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Verified</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Student: David Kim</p>
                      <p className="text-sm text-muted-foreground">Issued: February 5, 2024</p>
                    </div>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
