
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Shield, 
  FileText, 
  Scale, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  Users,
  Lock,
  CreditCard
} from "lucide-react";

const Terms = () => {
  const lastUpdated = "March 15, 2024";
  const effectiveDate = "March 15, 2024";

  const sections = [
    {
      id: "acceptance",
      title: "Acceptance of Terms",
      icon: CheckCircle,
      content: [
        "By accessing and using the IGL Nexus platform, you accept and agree to be bound by the terms and provision of this agreement.",
        "If you do not agree to abide by the above, please do not use this service.",
        "These terms apply to all visitors, users, and others who access or use the service."
      ]
    },
    {
      id: "definitions",
      title: "Definitions",
      icon: FileText,
      content: [
        "\"Platform\" refers to the IGL Nexus intellectual property management system and all related services.",
        "\"User\" means any individual or entity that creates an account or uses our services.",
        "\"Content\" includes all intellectual property, creative works, and materials uploaded to the platform.",
        "\"Services\" encompasses all features, tools, and functionalities provided by IGL Nexus."
      ]
    },
    {
      id: "user-accounts",
      title: "User Accounts and Registration",
      icon: Users,
      content: [
        "You must provide accurate, current, and complete information during registration.",
        "You are responsible for safeguarding your account credentials and all activities under your account.",
        "You must notify us immediately of any unauthorized use of your account.",
        "We reserve the right to suspend or terminate accounts that violate these terms."
      ]
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property Rights",
      icon: Shield,
      content: [
        "Users retain ownership of all intellectual property rights in content they upload to the platform.",
        "By uploading content, you grant IGL Nexus a limited license to display, store, and process your content as necessary to provide our services.",
        "You warrant that you have the legal right to upload and share all content you submit to the platform.",
        "IGL Nexus respects intellectual property rights and will respond to valid copyright infringement claims."
      ]
    },
    {
      id: "platform-services",
      title: "Platform Services",
      icon: Lock,
      content: [
        "IGL Nexus provides IP registration, management, and collaboration tools.",
        "We offer digital certification and verification services for creative works.",
        "The platform facilitates licensing agreements and revenue sharing between creators.",
        "We reserve the right to modify, suspend, or discontinue services with reasonable notice."
      ]
    },
    {
      id: "payment-terms",
      title: "Payment and Billing",
      icon: CreditCard,
      content: [
        "Certain platform features require payment of fees as described in our pricing structure.",
        "All fees are non-refundable unless expressly stated otherwise.",
        "We use third-party payment processors and are not responsible for their actions.",
        "You authorize us to charge your payment method for all applicable fees and taxes."
      ]
    },
    {
      id: "prohibited-uses",
      title: "Prohibited Uses",
      icon: AlertTriangle,
      content: [
        "You may not use the platform for any unlawful purpose or to solicit unlawful activity.",
        "You may not upload content that infringes on the intellectual property rights of others.",
        "You may not attempt to gain unauthorized access to any part of the platform.",
        "You may not transmit any viruses, malware, or other harmful code through the platform."
      ]
    },
    {
      id: "privacy",
      title: "Privacy and Data Protection",
      icon: Lock,
      content: [
        "Your privacy is important to us. Please review our Privacy Policy for details on how we collect and use your information.",
        "We implement appropriate security measures to protect your personal information.",
        "We may use aggregated, anonymized data for analytical and improvement purposes.",
        "You have the right to access, update, and delete your personal information as described in our Privacy Policy."
      ]
    },
    {
      id: "disclaimers",
      title: "Disclaimers and Limitations",
      icon: Scale,
      content: [
        "The platform is provided 'as is' without warranties of any kind, either express or implied.",
        "We do not guarantee uninterrupted or error-free operation of the platform.",
        "We are not responsible for the accuracy, completeness, or quality of user-generated content.",
        "Our liability is limited to the maximum extent permitted by applicable law."
      ]
    },
    {
      id: "termination",
      title: "Termination",
      icon: AlertTriangle,
      content: [
        "Either party may terminate this agreement at any time with or without cause.",
        "We may terminate or suspend your account immediately for violations of these terms.",
        "Upon termination, your right to use the platform will cease immediately.",
        "Provisions that by their nature should survive termination will remain in effect."
      ]
    },
    {
      id: "governing-law",
      title: "Governing Law and Disputes",
      icon: Scale,
      content: [
        "These terms are governed by the laws of the State of California, without regard to conflict of law principles.",
        "Any disputes arising from these terms will be resolved through binding arbitration.",
        "You waive any right to participate in class action lawsuits against IGL Nexus.",
        "If any provision of these terms is found unenforceable, the remaining provisions will remain in effect."
      ]
    },
    {
      id: "changes",
      title: "Changes to Terms",
      icon: Clock,
      content: [
        "We reserve the right to modify these terms at any time.",
        "Material changes will be communicated to users via email or platform notifications.",
        "Continued use of the platform after changes constitutes acceptance of the new terms.",
        "We encourage users to review these terms periodically for updates."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms and Conditions</h1>
          <p className="text-gray-600 mb-4">
            Please read these terms carefully before using the IGL Nexus platform
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>Last Updated: {lastUpdated}</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4" />
              <span>Effective Date: {effectiveDate}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Table of Contents */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Table of Contents</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <nav className="space-y-2">
                    {sections.map((section, index) => (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="flex items-center gap-2 text-sm text-gray-600 hover:text-purple-600 transition-colors p-2 rounded-lg hover:bg-purple-50"
                      >
                        <section.icon className="h-4 w-4 flex-shrink-0" />
                        <span>{index + 1}. {section.title}</span>
                      </a>
                    ))}
                  </nav>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-8">
              {/* Introduction */}
              <Card>
                <CardContent className="p-6">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to IGL Nexus</h2>
                    <p className="text-gray-700 leading-relaxed">
                      These Terms and Conditions ("Terms") govern your use of the IGL Nexus platform 
                      and services operated by Incipit IGL Nexus ("we," "our," or "us"). By accessing 
                      or using our platform, you agree to be bound by these Terms.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <Shield className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <h3 className="font-semibold">IP Protection</h3>
                      <p className="text-sm text-gray-600">Safeguarding your creative assets</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <h3 className="font-semibold">Collaboration</h3>
                      <p className="text-sm text-gray-600">Enabling creative partnerships</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <Scale className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <h3 className="font-semibold">Fair Terms</h3>
                      <p className="text-sm text-gray-600">Transparent and equitable policies</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Terms Sections */}
              {sections.map((section, index) => (
                <Card key={section.id} id={section.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <section.icon className="h-5 w-5 text-purple-600" />
                      </div>
                      <span>{index + 1}. {section.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {section.content.map((paragraph, pIndex) => (
                        <p key={pIndex} className="text-gray-700 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Contact Information */}
              <Card className="border-purple-200 bg-purple-50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-purple-900 mb-4">Questions About These Terms?</h3>
                  <p className="text-purple-800 mb-4">
                    If you have any questions about these Terms and Conditions, please don't hesitate to contact us.
                  </p>
                  <div className="space-y-2 text-purple-700">
                    <p><strong>Email:</strong> legal@iglnexus.com</p>
                    <p><strong>Address:</strong> 123 Creative Street, San Francisco, CA 94102</p>
                    <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Terms;
