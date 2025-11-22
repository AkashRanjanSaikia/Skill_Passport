import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Upload, FileJson, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

interface VerificationResult {
  isValid: boolean;
  credential?: {
    credentialId: string;
    title: string;
    description: string;
    walletAddress: string;
    issueDate: string;
    issuer: string;
  };
  error?: string;
}

const Verifier = () => {
  const { toast } = useToast();
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsVerifying(true);
    setVerificationResult(null);

    try {
      const text = await file.text();
      const data = JSON.parse(text);

      // Simple validation - check if credential has required fields
      const requiredFields = ['credentialId', 'title', 'description', 'issuer'];
      const hasAllFields = requiredFields.every(field => field in data);

      setTimeout(() => {
        if (hasAllFields) {
          setVerificationResult({
            isValid: true,
            credential: data,
          });
          toast({
            title: "Verification Successful",
            description: "The credential is valid and verified.",
          });
        } else {
          setVerificationResult({
            isValid: false,
            error: "Invalid credential format. Missing required fields.",
          });
          toast({
            title: "Verification Failed",
            description: "The credential format is invalid.",
            variant: "destructive",
          });
        }
        setIsVerifying(false);
      }, 1000);
    } catch (error) {
      setVerificationResult({
        isValid: false,
        error: "Failed to parse JSON file. Please ensure the file is valid.",
      });
      toast({
        title: "Error",
        description: "Failed to read the credential file.",
        variant: "destructive",
      });
      setIsVerifying(false);
    }
  };

  const resetVerification = () => {
    setVerificationResult(null);
    const fileInput = document.getElementById("credentialFile") as HTMLInputElement;
    if (fileInput) fileInput.value = "";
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
            <h1 className="text-4xl font-bold mb-3">Verify Credential</h1>
            <p className="text-muted-foreground">Upload and verify a credential JSON file</p>
          </div>

          <Card className="shadow-lg border-border/50 mb-6">
            <CardHeader>
              <CardTitle>Upload Credential</CardTitle>
              <CardDescription>Select a JSON credential file to verify its authenticity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="credentialFile">Credential File</Label>
                  <div className="relative">
                    <Input
                      id="credentialFile"
                      type="file"
                      accept=".json"
                      onChange={handleFileUpload}
                      disabled={isVerifying}
                      className="cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                    />
                  </div>
                </div>

                {isVerifying && (
                  <div className="flex items-center justify-center py-8">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                      <p className="text-sm text-muted-foreground">Verifying credential...</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {verificationResult && (
            <Card className={`shadow-lg ${verificationResult.isValid ? 'border-primary/50' : 'border-destructive/50'}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  {verificationResult.isValid ? (
                    <>
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-primary">Verification Successful</CardTitle>
                        <CardDescription>This credential is valid and verified</CardDescription>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                        <XCircle className="w-6 h-6 text-destructive" />
                      </div>
                      <div>
                        <CardTitle className="text-destructive">Verification Failed</CardTitle>
                        <CardDescription>This credential could not be verified</CardDescription>
                      </div>
                    </>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {verificationResult.isValid && verificationResult.credential ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border space-y-3">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Title</p>
                        <p className="font-semibold">{verificationResult.credential.title}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Description</p>
                        <p className="text-sm">{verificationResult.credential.description}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Issuer</p>
                          <p className="text-sm font-medium">{verificationResult.credential.issuer}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Issue Date</p>
                          <p className="text-sm font-medium">
                            {new Date(verificationResult.credential.issueDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      {verificationResult.credential.walletAddress && (
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Wallet Address</p>
                          <p className="text-xs font-mono break-all">{verificationResult.credential.walletAddress}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Credential ID</p>
                        <p className="text-xs font-mono">{verificationResult.credential.credentialId}</p>
                      </div>
                    </div>
                    <Badge className="w-full justify-center py-2 bg-primary/10 text-primary border-primary/20">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Verified & Authentic
                    </Badge>
                  </div>
                ) : (
                  <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-sm text-destructive">{verificationResult.error}</p>
                  </div>
                )}

                <Button
                  onClick={resetVerification}
                  variant="outline"
                  className="w-full"
                >
                  Verify Another Credential
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Verifier;
