
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Shield, 
  Eye, 
  Lock, 
  Database, 
  Share2, 
  Settings, 
  AlertTriangle, 
  CheckCircle,
  Users,
  Clock,
  Globe,
  Cookie
} from "lucide-react";

const Privacy = () => {
  const lastUpdated = "March 15, 2024";
  const effectiveDate = "March 15, 2024";

  const sections = [
    {
      id: "introduction",
      title: "Introduction",
      icon: Shield,
      content: [
        "At IGL Nexus, we are committed to protecting your privacy and ensuring the security of your personal information.",
        "This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.",
        "By using our services, you consent to the data practices described in this policy.",
        "We encourage you to read this policy carefully and contact us if you have any questions."
      ]
    },
    {
      id: "information-collection",
      title: "Information We Collect",
      icon: Database,
      content: [
        "Personal Information: Name, email address, phone number, and billing information provided during registration.",
        "Creative Content: Intellectual property, artwork, documents, and other materials you upload to our platform.",
        "Usage Data: Information about how you interact with our platform, including pages visited and features used.",
        "Device Information: IP address, browser type, operating system, and device characteristics.",
        "Communication Data: Messages, comments, and correspondence sent through our platform."
      ]
    },
    {
      id: "information-use",
      title: "How We Use Your Information",
      icon: Settings,
      content: [
        "Provide and maintain our IP protection and collaboration services.",
        "Process transactions, manage billing, and handle customer support requests.",
        "Improve our platform functionality and develop new features based on user feedback.",
        "Send important notifications about your account, security updates, and service changes.",
        "Analyze usage patterns to enhance user experience and platform performance.",
        "Comply with legal obligations and enforce our Terms of Service."
      ]
    },
    {
      id: "information-sharing",
      title: "Information Sharing and Disclosure",
      icon: Share2,
      content: [
        "We do not sell, trade, or rent your personal information to third parties.",
        "We may share information with trusted service providers who assist in platform operations.",
        "Information may be disclosed if required by law, court order, or government request.",
        "In case of business transfer or merger, user information may be transferred as part of business assets.",
        "We may share aggregated, anonymized data for research and analytical purposes."
      ]
    },
    {
      id: "data-security",
      title: "Data Security",
      icon: Lock,
      content: [
        "We implement industry-standard security measures to protect your information from unauthorized access.",
        "All data transmissions are encrypted using SSL/TLS protocols.",
        "Regular security audits and penetration testing ensure our systems remain secure.",
        "Access to personal information is restricted to authorized personnel only.",
        "We maintain backup systems and disaster recovery procedures to protect against data loss."
      ]
    },
    {
      id: "cookies-tracking",
      title: "Cookies and Tracking Technologies",
      icon: Cookie,
      content: [
        "We use cookies and similar technologies to enhance your browsing experience.",
        "Essential cookies are necessary for platform functionality and cannot be disabled.",
        "Analytics cookies help us understand user behavior and improve our services.",
        "You can control cookie preferences through your browser settings.",
        "Third-party services may also use cookies for analytics and advertising purposes."
      ]
    },
    {
      id: "user-rights",
      title: "Your Rights and Choices",
      icon: Users,
      content: [
        "Access: You can request a copy of the personal information we hold about you.",
        "Correction: You can update or correct inaccurate personal information.",
        "Deletion: You can request deletion of your personal information, subject to legal requirements.",
        "Portability: You can request your data in a portable format for transfer to another service.",
        "Opt-out: You can unsubscribe from marketing communications at any time."
      ]
    },
    {
      id: "international-transfers",
      title: "International Data Transfers",
      icon: Globe,
      content: [
        "Your information may be transferred to and processed in countries outside your residence.",
        "We ensure appropriate safeguards are in place for international data transfers.",
        "We comply with applicable data protection laws including GDPR and CCPA.",
        "Transfer mechanisms include adequacy decisions and standard contractual clauses."
      ]
    },
    {
      id: "data-retention",
      title: "Data Retention",
      icon: Clock,
      content: [
        "We retain personal information only as long as necessary to fulfill the purposes outlined in this policy.",
        "Account information is retained while your account is active and for a reasonable period after closure.",
        "Creative content may be retained longer to support IP protection and licensing agreements.",
        "We may retain certain information as required by law or for legitimate business purposes."
      ]
    },
    {
      id: "children-privacy",
      title: "Children's Privacy",
      icon: Shield,
      content: [
        "Our platform is not intended for use by children under the age of 13.",
        "We do not knowingly collect personal information from children under 13.",
        "If we become aware that we have collected information from a child under 13, we will delete it promptly.",
        "Parents or guardians who believe their child has provided information should contact us immediately."
      ]
    },
    {
      id: "third-party-services",
      title: "Third-Party Services",
      icon: Eye,
      content: [
        "Our platform may contain links to third-party websites and services.",
        "This privacy policy does not apply to third-party services.",
        "We encourage you to review the privacy policies of any third-party services you use.",
        "We integrate with payment processors and other services that have their own privacy practices."
      ]
    },
    {
      id: "policy-changes",
      title: "Changes to This Policy",
      icon: AlertTriangle,
      content: [
        "We may update this Privacy Policy from time to time to reflect changes in our practices.",
        "Material changes will be communicated via email or prominent notice on our platform.",
        "The updated policy will be effective immediately upon posting unless otherwise stated.",
        "We encourage you to review this policy periodically for any changes."
      ]
    }
  ];

  const dataTypes = [
    { type: "Account Information", purpose: "User authentication and account management", retention: "Duration of account + 2 years" },
    { type: "Creative Content", purpose: "IP protection and collaboration services", retention: "Per user request or legal requirements" },
    { type: "Usage Analytics", purpose: "Platform improvement and optimization", retention: "24 months" },
    { type: "Communication Data", purpose: "Customer support and user assistance", retention: "3 years" },
    { type: "Billing Information", purpose: "Payment processing and financial records", retention: "7 years (legal requirement)" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-600 mb-4">
            Learn how we collect, use, and protect your personal information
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
            <Badge variant="outline" className="border-green-200 text-green-700">
              GDPR Compliant
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Table of Contents */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Contents</CardTitle>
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
              {/* Privacy Overview */}
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Shield className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-blue-900 mb-4">Your Privacy Matters</h2>
                      <p className="text-blue-800 leading-relaxed mb-4">
                        We believe that privacy is a fundamental right. This policy explains our commitment 
                        to protecting your personal information while providing innovative IP management services.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <Lock className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                          <p className="text-sm font-medium text-blue-900">Secure by Design</p>
                        </div>
                        <div className="text-center">
                          <Eye className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                          <p className="text-sm font-medium text-blue-900">Transparent Practices</p>
                        </div>
                        <div className="text-center">
                          <Users className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                          <p className="text-sm font-medium text-blue-900">User Control</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Data Collection Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-purple-600" />
                    Data Collection Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3 font-medium">Data Type</th>
                          <th className="text-left p-3 font-medium">Purpose</th>
                          <th className="text-left p-3 font-medium">Retention Period</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dataTypes.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50">
                            <td className="p-3">
                              <Badge variant="outline">{item.type}</Badge>
                            </td>
                            <td className="p-3 text-sm text-gray-600">{item.purpose}</td>
                            <td className="p-3 text-sm text-gray-600">{item.retention}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Privacy Sections */}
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

              {/* Your Rights */}
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-green-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Exercise Your Rights
                  </h3>
                  <p className="text-green-800 mb-4">
                    You have several rights regarding your personal information. Contact us to exercise any of these rights:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-medium text-green-900">Data Rights</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Request access to your data</li>
                        <li>• Correct inaccurate information</li>
                        <li>• Delete your personal data</li>
                        <li>• Export your data</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-medium text-green-900">Communication Rights</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Opt-out of marketing emails</li>
                        <li>• Control notification preferences</li>
                        <li>• Manage cookie settings</li>
                        <li>• Update privacy preferences</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="border-purple-200 bg-purple-50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-purple-900 mb-4">Privacy Questions?</h3>
                  <p className="text-purple-800 mb-4">
                    Our Data Protection Officer is available to help with any privacy-related questions or concerns.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 text-purple-700">
                      <p><strong>Data Protection Officer:</strong></p>
                      <p>Email: privacy@iglnexus.com</p>
                      <p>Phone: +1 (555) 123-4567 ext. 101</p>
                    </div>
                    <div className="space-y-2 text-purple-700">
                      <p><strong>Mailing Address:</strong></p>
                      <p>IGL Nexus Privacy Team</p>
                      <p>123 Creative Street</p>
                      <p>San Francisco, CA 94102</p>
                    </div>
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

export default Privacy;
