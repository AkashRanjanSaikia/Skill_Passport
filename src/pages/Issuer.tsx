import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUp, Shield, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

const Issuer = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    walletAddress: "",
    title: "",
    description: "",
    issueDate: "",
  });
  const [jsonFile, setJsonFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.walletAddress || !formData.title || !formData.description || !formData.issueDate) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Create credential object
    const credential = {
      ...formData,
      credentialId: `CRED-${Date.now()}`,
      issuer: "Skills Passport Platform",
      timestamp: new Date().toISOString(),
    };

    // Download as JSON
    const blob = new Blob([JSON.stringify(credential, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `credential-${credential.credentialId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Credential Issued!",
      description: "The credential has been created and downloaded.",
    });

    // Reset form
    setFormData({
      walletAddress: "",
      title: "",
      description: "",
      issueDate: "",
    });
    setJsonFile(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-4 shadow-glow">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold mb-3">Issue Credential</h1>
            <p className="text-muted-foreground">Create and issue a new verifiable credential</p>
          </div>

          <Card className="shadow-lg border-border/50">
            <CardHeader>
              <CardTitle>Credential Details</CardTitle>
              <CardDescription>Fill in the information for the new credential</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="walletAddress">Student Wallet Address *</Label>
                  <Input
                    id="walletAddress"
                    placeholder="0x..."
                    value={formData.walletAddress}
                    onChange={(e) => setFormData({ ...formData, walletAddress: e.target.value })}
                    className="font-mono text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Credential Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Full Stack Development Certificate"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the credential, skills acquired, and achievements..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="issueDate">Issue Date *</Label>
                  <Input
                    id="issueDate"
                    type="date"
                    value={formData.issueDate}
                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="jsonFile">Additional Data (Optional)</Label>
                  <div className="relative">
                    <Input
                      id="jsonFile"
                      type="file"
                      accept=".json"
                      onChange={(e) => setJsonFile(e.target.files?.[0] || null)}
                      className="cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Upload a JSON file with additional credential data</p>
                </div>

                <Button type="submit" className="w-full gradient-primary text-primary-foreground hover:opacity-90 shadow-md">
                  <Send className="w-4 h-4 mr-2" />
                  Issue Credential
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Issuer;
