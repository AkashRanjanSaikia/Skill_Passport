import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wallet, Download, Share2, Award, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

interface Credential {
  credentialId: string;
  title: string;
  description: string;
  issueDate: string;
  issuer: string;
}

const Student = () => {
  const { toast } = useToast();
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  
  // Mock credentials for demonstration
  const [credentials, setCredentials] = useState<Credential[]>([
    {
      credentialId: "CRED-1234567890",
      title: "Full Stack Development Certificate",
      description: "Completed comprehensive full stack development course covering React, Node.js, and databases.",
      issueDate: "2024-01-15",
      issuer: "Skills Passport Platform",
    },
    {
      credentialId: "CRED-0987654321",
      title: "Web3 Development Fundamentals",
      description: "Demonstrated proficiency in blockchain development, smart contracts, and DeFi protocols.",
      issueDate: "2024-02-20",
      issuer: "Skills Passport Platform",
    },
  ]);

  const connectWallet = () => {
    // Simulate wallet connection
    const mockAddress = "0x" + Array.from({ length: 40 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join("");
    
    setWalletAddress(mockAddress);
    setIsConnected(true);
    
    toast({
      title: "Wallet Connected",
      description: "Your wallet has been successfully connected.",
    });
  };

  const downloadCredential = (credential: Credential) => {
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
      title: "Download Complete",
      description: "Credential JSON file has been downloaded.",
    });
  };

  const shareCredential = (credential: Credential) => {
    if (navigator.share) {
      navigator.share({
        title: credential.title,
        text: credential.description,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(JSON.stringify(credential, null, 2));
      toast({
        title: "Copied to Clipboard",
        description: "Credential data has been copied.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-accent mb-4 shadow-glow">
              <Award className="w-8 h-8 text-accent-foreground" />
            </div>
            <h1 className="text-4xl font-bold mb-3">My Credentials</h1>
            <p className="text-muted-foreground">View and manage your verified credentials</p>
          </div>

          <Card className="mb-8 shadow-lg border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="w-5 h-5" />
                Wallet Connection
              </CardTitle>
              <CardDescription>Connect your wallet to access your credentials</CardDescription>
            </CardHeader>
            <CardContent>
              {!isConnected ? (
                <Button 
                  onClick={connectWallet}
                  className="w-full gradient-primary text-primary-foreground hover:opacity-90 shadow-md"
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Connect Wallet
                </Button>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Connected Address</p>
                      <p className="font-mono text-sm font-medium">{walletAddress}</p>
                    </div>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      Connected
                    </Badge>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {isConnected && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold">Your Credentials</h2>
                <Badge variant="secondary" className="text-sm">
                  {credentials.length} Total
                </Badge>
              </div>

              {credentials.map((credential) => (
                <Card key={credential.credentialId} className="shadow-md hover:shadow-lg transition-shadow border-border/50">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-1">{credential.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2 text-xs">
                          <Calendar className="w-3 h-3" />
                          Issued {new Date(credential.issueDate).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        Verified
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{credential.description}</p>
                    
                    <div className="flex flex-wrap gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => downloadCredential(credential)}
                        className="hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download JSON
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => shareCredential(credential)}
                        className="hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>

                    <div className="pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        Credential ID: <span className="font-mono">{credential.credentialId}</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Student;
