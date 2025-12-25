import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, User, Shield, Bell, CreditCard, Trash2, ThumbsUp, ThumbsDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";

const tocItems = [
  { id: "overview", title: "Account Settings Overview", level: 2 },
  { id: "profile-settings", title: "Profile Settings", level: 2 },
  { id: "security-settings", title: "Security & Privacy", level: 2 },
  { id: "notification-settings", title: "Notification Preferences", level: 2 },
  { id: "subscription-billing", title: "Subscription & Billing", level: 2 },
  { id: "delete-account", title: "Delete Account", level: 2 },
];

const FeedbackButtons = () => {
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);

  return (
    <div className="flex items-center gap-4">
      <span className="text-foreground/70">Was this helpful?</span>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setFeedback('yes')}
        className={`transition-all duration-300 ${feedback === 'yes' ? 'bg-foreground/10 scale-110 animate-bounce' : ''}`}
      >
        <ThumbsUp className={`h-4 w-4 mr-1 ${feedback === 'yes' ? 'text-cyan-400' : ''}`} />
        Yes
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setFeedback('no')}
        className={`transition-all duration-300 ${feedback === 'no' ? 'bg-foreground/10 scale-110 animate-bounce' : ''}`}
      >
        <ThumbsDown className={`h-4 w-4 mr-1 ${feedback === 'no' ? 'text-purple-400' : ''}`} />
        No
      </Button>
    </div>
  );
};

const AccountSettingsPage = () => {
  return (
    <DocsLayout>
      {/* SEO Meta Content */}
      <title>Account Settings Guide - PixCraft AI | Manage Your AI Art Account</title>
      <meta name="description" content="Complete guide to managing your PixCraft AI account settings. Learn how to update profile, security settings, notifications, billing, and more." />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/installation" className="hover:text-foreground transition-colors">Getting Started</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Account Settings</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Account Settings Guide
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Learn how to manage your PixCraft AI account settings, update your profile, configure security options, and control your subscription. This comprehensive guide covers everything you need to personalize your AI art experience.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                4 min read
              </span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          {/* Main Content */}
          <div className="prose prose-invert max-w-none">
            
            {/* Overview */}
            <section id="overview" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Account Settings Overview</h2>
              <p className="text-foreground/80 mb-4">
                Your <strong>PixCraft AI account settings</strong> give you complete control over your profile, security, notifications, and billing preferences. Access your settings by clicking your profile icon in the top-right corner of <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a>.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <User className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Profile Settings</h3>
                  <p className="text-sm text-foreground/70">Manage your username, avatar, bio, and public profile visibility.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <Shield className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Security & Privacy</h3>
                  <p className="text-sm text-foreground/70">Update password, enable two-factor authentication, and manage privacy.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <Bell className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Notifications</h3>
                  <p className="text-sm text-foreground/70">Control email alerts, generation updates, and marketing preferences.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <CreditCard className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Billing & Subscription</h3>
                  <p className="text-sm text-foreground/70">View your plan, manage payments, and upgrade your subscription.</p>
                </div>
              </div>
            </section>

            {/* Profile Settings */}
            <section id="profile-settings" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Profile Settings</h2>
              <p className="text-foreground/80 mb-4">
                Customize how you appear to other PixCraft AI users and personalize your experience.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border mb-6">
                <h3 className="font-semibold text-foreground mb-4">Profile Options</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[120px]">Username:</span>
                    <span>Choose a unique username that identifies you across the platform. This appears on shared images and comments.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[120px]">Avatar:</span>
                    <span>Upload a profile picture or choose from default avatars. Recommended size: 256x256 pixels.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[120px]">Bio:</span>
                    <span>Write a short description about yourself (max 150 characters). This shows on your public profile.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[120px]">Display Name:</span>
                    <span>Set a display name that's different from your username if preferred.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[120px]">Profile Visibility:</span>
                    <span>Choose between public (visible to everyone) or private (only you can see your gallery).</span>
                  </li>
                </ul>
              </div>

              <Callout type="tip">
                <strong>Pro Tip:</strong> A complete profile with an avatar and bio helps build trust in the community and can increase engagement on your shared creations.
              </Callout>
            </section>

            {/* Security Settings */}
            <section id="security-settings" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Security & Privacy Settings</h2>
              <p className="text-foreground/80 mb-4">
                Protect your PixCraft AI account with robust security features.
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Change Password</h3>
                  <p className="text-sm text-foreground/70 mb-2">Update your password regularly for better security. Requirements:</p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Minimum 8 characters</li>
                    <li>• At least one uppercase and lowercase letter</li>
                    <li>• At least one number</li>
                    <li>• At least one special character (@, #, $, etc.)</li>
                  </ul>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Two-Factor Authentication (2FA)</h3>
                  <p className="text-sm text-foreground/70">Add an extra layer of security by enabling 2FA. You'll need to enter a code from your authenticator app each time you log in. Supported apps include Google Authenticator, Authy, and Microsoft Authenticator.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Login Sessions</h3>
                  <p className="text-sm text-foreground/70">View all active sessions and sign out from devices you don't recognize. We recommend reviewing this regularly.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Privacy Controls</h3>
                  <p className="text-sm text-foreground/70">Control who can see your creations, whether your prompts are visible, and manage data sharing preferences.</p>
                </div>
              </div>

              <div className="mt-6">
                <Callout type="warning">
                  <strong>Security Alert:</strong> Never share your password or 2FA codes with anyone. PixCraft AI staff will never ask for your password.
                </Callout>
              </div>
            </section>

            {/* Notification Settings */}
            <section id="notification-settings" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Notification Preferences</h2>
              <p className="text-foreground/80 mb-4">
                Control how and when PixCraft AI contacts you.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Notification Types</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Generation Complete:</strong> Get notified when your AI images finish generating (useful for batch jobs).
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Community Interactions:</strong> Alerts when someone likes, comments, or shares your work.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Weekly Digest:</strong> Receive a weekly summary of your activity and trending content.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Product Updates:</strong> News about new features, models, and improvements.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Promotional Emails:</strong> Special offers, discounts, and marketing communications.
                    </div>
                  </li>
                </ul>
              </div>
            </section>

            {/* Subscription & Billing */}
            <section id="subscription-billing" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Subscription & Billing</h2>
              <p className="text-foreground/80 mb-4">
                Manage your PixCraft AI subscription, view billing history, and update payment methods.
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Current Plan</h3>
                  <p className="text-sm text-foreground/70">View your current subscription tier, remaining credits, and renewal date. Upgrade anytime to unlock more features and higher limits.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Payment Methods</h3>
                  <p className="text-sm text-foreground/70">Add, update, or remove credit cards and other payment methods. We accept all major credit cards and PayPal.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Billing History</h3>
                  <p className="text-sm text-foreground/70">View and download invoices for all past transactions. Available in PDF format for your records.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Cancel Subscription</h3>
                  <p className="text-sm text-foreground/70">You can cancel your subscription anytime. You'll retain access until the end of your current billing period.</p>
                </div>
              </div>
            </section>

            {/* Delete Account */}
            <section id="delete-account" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Delete Your Account</h2>
              <p className="text-foreground/80 mb-4">
                If you wish to permanently delete your PixCraft AI account, you can do so from the account settings page.
              </p>

              <Callout type="warning">
                <strong>Warning:</strong> Account deletion is permanent and cannot be undone. All your data, including generated images, saved prompts, and account history will be permanently removed.
              </Callout>

              <div className="bg-card p-6 rounded-lg border border-border mt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Trash2 className="h-5 w-5 text-red-400" />
                  <h3 className="font-semibold text-foreground">Before Deleting</h3>
                </div>
                <ul className="text-sm text-foreground/70 space-y-2">
                  <li>• Download any images you want to keep</li>
                  <li>• Cancel any active subscription first</li>
                  <li>• Export your prompts and settings</li>
                  <li>• Note: Deletion takes 30 days to complete (you can cancel during this period)</li>
                </ul>
              </div>
            </section>

          </div>

          {/* Feedback */}
          <section className="py-8 border-t border-border">
            <FeedbackButtons />
          </section>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-4">
            <Link to="/docs/first-generation" className="text-foreground/70 hover:text-foreground transition-colors">
              ← First Image Generation
            </Link>
            <Link to="/docs/ui-overview" className="text-foreground/70 hover:text-foreground transition-colors">
              UI Overview →
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default AccountSettingsPage;
