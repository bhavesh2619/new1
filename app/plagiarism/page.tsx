import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, FileText, Search, CheckCircle, Eye, Download, Zap } from "lucide-react"

export default function PlagiarismChecker() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container max-w-6xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-balance mb-4">AI-Powered Plagiarism Detection</h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Ensure academic integrity with our advanced semantic analysis engine. Upload your document and get detailed
            originality reports in seconds.
          </p>
        </div>

        <Tabs defaultValue="check" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto">
            <TabsTrigger value="check">Check Document</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="check" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Upload Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Upload className="h-5 w-5 mr-2" />
                    Upload Document
                  </CardTitle>
                  <CardDescription>
                    Upload your academic paper, essay, or thesis for plagiarism analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground mb-4">
                      Drag and drop your document here, or click to browse
                    </p>
                    <Button variant="outline">Choose File</Button>
                    <p className="text-xs text-muted-foreground mt-2">Supports PDF, DOC, DOCX, TXT (Max 50MB)</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Document Title</label>
                      <input
                        type="text"
                        placeholder="e.g., Machine Learning Research Paper"
                        className="w-full p-3 border rounded-lg bg-input"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Course/Subject</label>
                      <input
                        type="text"
                        placeholder="e.g., CS 229 - Machine Learning"
                        className="w-full p-3 border rounded-lg bg-input"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Document Type</label>
                      <select className="w-full p-3 border rounded-lg bg-input">
                        <option>Select document type</option>
                        <option>Research Paper</option>
                        <option>Essay</option>
                        <option>Thesis</option>
                        <option>Dissertation</option>
                        <option>Assignment</option>
                        <option>Report</option>
                      </select>
                    </div>
                  </div>

                  <Button className="w-full" size="lg">
                    <Zap className="h-4 w-4 mr-2" />
                    Analyze Document
                  </Button>
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Advanced Detection Features</CardTitle>
                  <CardDescription>Our AI engine provides comprehensive plagiarism analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">Semantic Analysis</h4>
                      <p className="text-sm text-muted-foreground">
                        BERT-powered detection of paraphrased content and meaning similarity
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">Multi-Language Support</h4>
                      <p className="text-sm text-muted-foreground">
                        Detection across multiple languages and translation plagiarism
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">Source Identification</h4>
                      <p className="text-sm text-muted-foreground">
                        Detailed source matching with academic databases and web content
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">Citation Analysis</h4>
                      <p className="text-sm text-muted-foreground">
                        Proper citation detection and formatting verification
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">Real-time Processing</h4>
                      <p className="text-sm text-muted-foreground">
                        Get results in seconds with our optimized AI pipeline
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Processing Status */}
            <Card className="border-2 border-blue-200 bg-blue-50/50">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-800">
                  <Search className="h-5 w-5 mr-2 animate-spin" />
                  Analyzing Document...
                </CardTitle>
                <CardDescription className="text-blue-700">
                  Processing "Machine Learning Research Paper.pdf"
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Analysis Progress</span>
                    <span className="text-sm text-muted-foreground">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Document parsed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Text extracted</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Search className="h-4 w-4 text-blue-500 animate-spin" />
                    <span>Checking sources...</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            {/* Main Result */}
            <Card className="border-2 border-green-200 bg-green-50/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center text-green-800">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Analysis Complete
                  </CardTitle>
                  <Badge className="bg-green-100 text-green-800 text-lg px-4 py-2">96% Original</Badge>
                </div>
                <CardDescription className="text-green-700">
                  Machine Learning Research Paper.pdf • Analyzed 2 minutes ago
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">96%</p>
                    <p className="text-sm text-muted-foreground">Original Content</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">4%</p>
                    <p className="text-sm text-muted-foreground">Matched Content</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">2</p>
                    <p className="text-sm text-muted-foreground">Sources Found</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">8,247</p>
                    <p className="text-sm text-muted-foreground">Words Analyzed</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium">Detected Matches</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-background rounded border">
                      <div>
                        <p className="font-medium text-sm">IEEE Paper on Neural Networks</p>
                        <p className="text-xs text-muted-foreground">2% similarity • Properly cited</p>
                      </div>
                      <Badge variant="outline">Cited</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded border">
                      <div>
                        <p className="font-medium text-sm">Stanford CS229 Course Notes</p>
                        <p className="text-xs text-muted-foreground">2% similarity • Reference material</p>
                      </div>
                      <Badge variant="outline">Reference</Badge>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button>
                    <Eye className="h-4 w-4 mr-2" />
                    View Detailed Report
                  </Button>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Detailed Analysis</CardTitle>
                <CardDescription>Breakdown of content analysis and recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Content Breakdown</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Original writing</span>
                        <span className="text-sm font-medium">96%</span>
                      </div>
                      <Progress value={96} className="h-2" />

                      <div className="flex items-center justify-between">
                        <span className="text-sm">Properly cited</span>
                        <span className="text-sm font-medium">2%</span>
                      </div>
                      <Progress value={2} className="h-2" />

                      <div className="flex items-center justify-between">
                        <span className="text-sm">Minor matches</span>
                        <span className="text-sm font-medium">2%</span>
                      </div>
                      <Progress value={2} className="h-2" />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Recommendations</h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        <p className="text-sm">Excellent originality score</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        <p className="text-sm">Proper citation formatting</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        <p className="text-sm">No significant plagiarism detected</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Machine Learning Research Paper</CardTitle>
                      <CardDescription>Analyzed 2 minutes ago • CS 229 Final Project</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">96% Original</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">8,247 words • 2 sources found</p>
                      <p className="text-sm text-muted-foreground">PDF • 2.3 MB</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        View Report
                      </Button>
                      <Button size="sm" variant="outline">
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
                      <CardTitle>Blockchain Architecture Essay</CardTitle>
                      <CardDescription>Analyzed 1 week ago • CS 251 Assignment</CardDescription>
                    </div>
                    <Badge variant="destructive">72% Original</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">3,456 words • 5 sources found</p>
                      <p className="text-sm text-muted-foreground">DOCX • 1.2 MB</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        View Report
                      </Button>
                      <Button size="sm" variant="outline">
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
                      <CardTitle>Data Structures Implementation</CardTitle>
                      <CardDescription>Analyzed 2 weeks ago • CS 106B Project</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">95% Original</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">5,123 words • 1 source found</p>
                      <p className="text-sm text-muted-foreground">PDF • 1.8 MB</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        View Report
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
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
