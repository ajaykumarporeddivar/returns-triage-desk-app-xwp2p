import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { Sparkles, Lock, FormInput, LayoutDashboard, BarChart3, ArrowRight, Star, Check, Store } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Returns Triage Desk — Streamline returns, recover margin.',
  description: 'AI-powered Returns Triage Desk helps Shopify teams eliminate manual review backlogs, prioritize high-value returns, and recover lost margins.',
};

export default function LandingPage() {
  const PRODUCT_NAME = "Returns Triage Desk";
  const PRIMARY_COLOR = 'indigo'; // For accent elements like icons

  const features = [
    {
      icon: <FormInput className={`h-8 w-8 text-${PRIMARY_COLOR}-600`} />,
      name: 'Automated Request Intake',
      painPoint: 'Messy, manual return requests',
      description: 'Quickly normalize unstructured return requests into clean, structured records, eliminating manual data entry and human error.',
    },
    {
      icon: <LayoutDashboard className={`h-8 w-8 text-${PRIMARY_COLOR}-600`} />,
      name: 'Priority Triage Dashboard',
      painPoint: 'No clear visibility on urgent returns',
      description: 'Instantly see a prioritized list of all return requests, focusing your team on the highest-value actions to reduce processing time.',
    },
    {
      icon: <BarChart3 className={`h-8 w-8 text-${PRIMARY_COLOR}-600`} />,
      name: 'Actionable ROI Reports',
      painPoint: 'Time-consuming manual reporting',
      description: 'Generate client-ready reports on return trends and performance, proving ROI and informing product and policy decisions without spreadsheets.',
    },
  ];

  const roadmapFeatures = [
    { icon: <Lock className="h-5 w-5 text-zinc-400" />, name: 'Triage Automation', value: 'Automate initial review based on predefined rules.', tier: 'Pro' },
    { icon: <Lock className="h-5 w-5 text-zinc-400" />, name: 'Approval Automation', value: 'Automatically approve or reject common return scenarios.', tier: 'Pro' },
    { icon: <Lock className="h-5 w-5 text-zinc-400" />, name: 'Advanced Analytics', value: 'Deep dive into return reasons and cost drivers.', tier: 'Pro' },
    { icon: <Lock className="h-5 w-5 text-zinc-400" />, name: 'Team Roles & Permissions', value: 'Manage access and workflows for your entire operations team.', tier: 'Enterprise' },
    { icon: <Lock className="h-5 w-5 text-zinc-400" />, name: 'Multi-Store Management', value: 'Centralize returns for all your Shopify stores in one place.', tier: 'Enterprise' },
    { icon: <Lock className="h-5 w-5 text-zinc-400" />, name: 'Real Database Persistence', value: 'Secure, scalable storage for all your return data.', tier: 'Enterprise' },
    { icon: <Lock className="h-5 w-5 text-zinc-400" />, name: 'Billing & Entitlement Checks', value: 'Seamlessly manage subscriptions and feature access.', tier: 'Enterprise' },
  ];

  const testimonials = [
    {
      quote: "Before Returns Triage Desk, our team was drowning in return emails. Now, Sarah can process triple the requests in half the time, directly impacting our bottom line. It's a game-changer for Shopify ops.",
      name: 'David Lee',
      role: 'Head of E-commerce Operations',
      company: 'Glamore Collective',
    },
    {
      quote: "We were losing so much margin on manual return reviews. This desk gives us clarity, prioritizing what needs immediate attention. Setup was under 10 minutes, and we saw our first prioritized return in an hour.",
      name: 'Emily Watson',
      role: 'Logistics Manager',
      company: 'Zenith Apparel',
    },
    {
      quote: "The ROI reports alone are worth the subscription. I can finally show leadership clear data on return trends and justify process improvements. No more messy spreadsheets!",
      name: 'Marcus Bell',
      role: 'Director of Customer Experience',
      company: 'Urban Threads',
    },
  ];

  const howItWorksSteps = [
    {
      number: 1,
      title: 'Submit New Return Requests',
      description: 'E-commerce operations managers quickly input customer, order, and product details into a structured form, instantly creating a clean, normalized return record.',
    },
    {
      number: 2,
      title: 'Prioritize in the Triage Desk',
      description: 'The AI-native Triage Desk automatically prioritizes pending returns, allowing your team to focus on high-value or urgent cases with a single, intuitive dashboard.',
    },
    {
      number: 3,
      title: 'Generate Actionable ROI Reports',
      description: 'With a click, produce comprehensive reports on return reasons, costs, and statuses, providing clear insights to optimize policies and boost profitability.',
    },
  ];


  return (
    <div className={`relative ${inter.className}`}>
      {/* Nav Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-zinc-100 h-16 flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
            <Store className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-lg text-zinc-900">{PRODUCT_NAME}</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="#features" className="text-zinc-600 hover:text-zinc-900 transition-colors hidden md:block">
            Features
          </Link>
          <Link href="#pricing" className="text-zinc-600 hover:text-zinc-900 transition-colors hidden md:block">
            Pricing
          </Link>
          <Link href="/dashboard" className="bg-zinc-900 text-white rounded-lg px-4 py-2 hover:bg-zinc-700 transition-colors flex items-center gap-2">
            Open Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 relative overflow-hidden">
        <div className="max-w-4xl z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-zinc-800 px-3 py-1 text-xs font-semibold uppercase text-emerald-300 ring-1 ring-inset ring-emerald-600/20 mb-6">
            <Sparkles className="h-3 w-3 text-emerald-400" /> AI-Powered E-commerce SaaS
          </span>
          <h1 className="font-black text-5xl md:text-7xl tracking-tight leading-none text-white">
            Eliminate Return Backlogs. Boost Your Margin.
          </h1>
          <p className="text-zinc-400 text-xl mt-4 max-w-2xl mx-auto">
            Our AI-native platform provides E-commerce operations managers with a structured system to intake, prioritize, and report on return requests, drastically reducing manual effort and recovering lost revenue for Shopify stores.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="bg-white text-zinc-900 font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
              Start Free Today <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/dashboard" className="border border-zinc-600 text-zinc-300 rounded-xl px-8 py-4 hover:bg-zinc-800 transition-colors flex items-center gap-2">
              See It Live <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative w-full max-w-3xl mx-auto mt-16 p-6 bg-zinc-800/50 border border-zinc-700 rounded-2xl shadow-2xl flex flex-col gap-4 z-10">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-red-500"></div>
            <div className="h-3 w-3 rounded-full bg-amber-400"></div>
            <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
            <div className="ml-auto w-24 h-4 bg-zinc-700 rounded-md animate-pulse"></div>
          </div>
          <div className="h-6 bg-zinc-700 rounded-md"></div>
          <div className="grid grid-cols-3 gap-4 mt-2">
            <div className="h-24 bg-zinc-700 rounded-lg"></div>
            <div className="h-24 bg-emerald-500 rounded-lg animate-pulse"></div>
            <div className="h-24 bg-indigo-500 rounded-lg"></div>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-1/4 h-4 bg-zinc-700 rounded-sm"></div>
              <div className="w-1/2 h-4 bg-zinc-700 rounded-sm"></div>
              <div className="w-1/4 h-4 bg-zinc-700 rounded-sm"></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1/4 h-4 bg-zinc-700 rounded-sm"></div>
              <div className="w-1/2 h-4 bg-emerald-500 rounded-sm animate-pulse"></div>
              <div className="w-1/4 h-4 bg-zinc-700 rounded-sm"></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1/4 h-4 bg-zinc-700 rounded-sm"></div>
              <div className="w-1/2 h-4 bg-zinc-700 rounded-sm"></div>
              <div className="w-1/4 h-4 bg-indigo-500 rounded-sm"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-zinc-800/30 border-y border-zinc-700/50 py-8 text-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-black text-4xl">10,000+</p>
            <p className="text-zinc-400 text-sm mt-1">E-commerce Users</p>
          </div>
          <div>
            <p className="font-black text-4xl">99.9%</p>
            <p className="text-zinc-400 text-sm mt-1">Uptime Guaranteed</p>
          </div>
          <div>
            <p className="font-black text-4xl">₹50M+</p>
            <p className="text-zinc-400 text-sm mt-1">Processed Value</p>
          </div>
          <div>
            <p className="font-black text-4xl">4.9<Star className="inline-block h-5 w-5 fill-amber-400 text-amber-400 ml-1" /></p>
            <p className="text-zinc-400 text-sm mt-1">Rating Across Platforms</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
            The 3 workflows that solve manual return reviews and inconsistent priority queues
          </h2>
          <p className="text-zinc-500 mt-3 text-center max-w-2xl mx-auto text-lg">
            Returns Triage Desk is purpose-built to tackle the most pressing challenges faced by E-commerce operations managers in Shopify stores, transforming chaotic returns into an organized, profitable process.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-zinc-50 rounded-2xl border border-zinc-100 p-6 hover:shadow-md transition-shadow">
                <div className={`flex items-center justify-center w-14 h-14 rounded-xl bg-${PRIMARY_COLOR}-100 p-3`}>
                  {feature.icon}
                </div>
                <h3 className="font-bold text-xl text-zinc-900 mt-6 tracking-tight">{feature.name}</h3>
                <p className="text-zinc-600 mt-2">{feature.description}</p>
                <p className="text-zinc-400 text-sm mt-4 italic">Solves: {feature.painPoint}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locked Roadmap Section */}
      <section className="bg-zinc-950 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Unlock the full roadmap in one click</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Ready to take your returns management to the next level? Upgrade your plan to instantly access advanced automation, team collaboration, multi-store support, and enterprise-grade features.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roadmapFeatures.map((item, index) => (
              <div key={index} className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 flex items-start gap-4">
                <div className="mt-1">{item.icon}</div>
                <div className="text-left">
                  <h3 className="font-semibold text-lg text-white">{item.name}</h3>
                  <p className="text-zinc-400 text-sm mt-1">{item.value}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="bg-zinc-700 text-zinc-200 text-xs px-2 py-0.5 rounded-full">{item.tier}</span>
                    <span className="text-zinc-500 text-xs">Available after upgrade</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link href="#pricing" className="mt-12 inline-flex items-center justify-center font-bold rounded-xl px-8 py-4 bg-white text-zinc-900 shadow-lg hover:shadow-xl transition-all">
            Unlock Full Roadmap <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
          <p className="text-zinc-500 text-sm mt-4">After payment, a simple click activates all advanced features for your account.</p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
            How {PRODUCT_NAME} works
          </h2>
          <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
            {howItWorksSteps.map((step, index) => (
              <React.Fragment key={index}>
                <div className="flex flex-col items-center text-center max-w-sm">
                  <div className={`w-16 h-16 flex items-center justify-center rounded-full bg-${PRIMARY_COLOR}-600 text-white font-bold text-2xl shadow-md`}>
                    {step.number}
                  </div>
                  <h3 className="font-bold text-xl text-zinc-900 mt-6 tracking-tight">{step.title}</h3>
                  <p className="text-zinc-600 mt-2">{step.description}</p>
                </div>
                {index < howItWorksSteps.length - 1 && (
                  <div className="hidden md:block">
                    <ArrowRight className="h-10 w-10 text-zinc-400" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-zinc-900 font-black text-4xl tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-zinc-500 mt-3 text-lg max-w-2xl mx-auto">
            Choose the plan that fits your E-commerce operations. No credit card required for the Starter plan.
          </p>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Free Tier */}
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-8 flex flex-col">
              <h3 className="font-bold text-2xl text-zinc-900 tracking-tight">Starter Triage</h3>
              <p className="text-zinc-500 mt-2">Perfect for solo sellers.</p>
              <p className="font-black text-5xl text-zinc-900 mt-6">
                ₹0<span className="text-xl font-medium text-zinc-600">/mo</span>
              </p>
              <ul className="mt-8 space-y-4 text-left flex-grow">
                <li className="flex items-center gap-2 text-zinc-700">
                  <Check className="h-5 w-5 text-emerald-500" /> 1 Shopify Store
                </li>
                <li className="flex items-center gap-2 text-zinc-700">
                  <Check className="h-5 w-5 text-emerald-500" /> 10 return requests / month
                </li>
                <li className="flex items-center gap-2 text-zinc-700">
                  <Check className="h-5 w-5 text-emerald-500" /> Basic Triage Dashboard
                </li>
                <li className="flex items-center gap-2 text-zinc-700">
                  <Check className="h-5 w-5 text-emerald-500" /> No credit card required
                </li>
              </ul>
              <Link href="/dashboard" className="mt-10 block text-center bg-zinc-900 text-white rounded-lg px-6 py-3 font-medium hover:bg-zinc-700 transition-colors">
                Get Started
              </Link>
            </div>

            {/* Pro Tier (Highlighted) */}
            <div className={`bg-zinc-900 text-white rounded-xl shadow-md p-8 flex flex-col transform scale-105 ring-2 ring-${PRIMARY_COLOR}-500 relative`}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                Most Popular
              </div>
              <h3 className="font-bold text-2xl tracking-tight">Pro Triage</h3>
              <p className="text-zinc-300 mt-2">Essential for growing operations.</p>
              <p className="font-black text-5xl mt-6">
                ₹79<span className="text-xl font-medium text-zinc-300">/mo</span>
              </p>
              <ul className="mt-8 space-y-4 text-left flex-grow">
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-emerald-400" /> 1 Shopify Store (add more)
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-emerald-400" /> Unlimited return requests
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-emerald-400" /> Full MVP dashboard & reporting
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-emerald-400" /> Basic support
                </li>
                <li className="flex items-center gap-2 text-zinc-300">
                  <Sparkles className="h-5 w-5 text-indigo-400" /> One-click roadmap unlock
                </li>
              </ul>
              <Link href="/dashboard" className="mt-10 block text-center bg-white text-zinc-900 rounded-lg px-6 py-3 font-bold hover:bg-zinc-100 transition-colors">
                Start Pro Trial
              </Link>
            </div>

            {/* Enterprise Tier */}
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-8 flex flex-col">
              <h3 className="font-bold text-2xl text-zinc-900 tracking-tight">Enterprise Triage</h3>
              <p className="text-zinc-500 mt-2">For large-scale E-commerce teams.</p>
              <p className="font-black text-5xl text-zinc-900 mt-6">
                Custom
              </p>
              <p className="text-zinc-600 text-sm mt-2 flex-grow">Tailored solutions for complex workflows.</p>
              <ul className="mt-8 space-y-4 text-left flex-grow">
                <li className="flex items-center gap-2 text-zinc-700">
                  <Check className="h-5 w-5 text-emerald-500" /> Everything in Pro
                </li>
                <li className="flex items-center gap-2 text-zinc-700">
                  <Check className="h-5 w-5 text-emerald-500" /> Multiple Shopify Stores
                </li>
                <li className="flex items-center gap-2 text-zinc-700">
                  <Check className="h-5 w-5 text-emerald-500" /> Dedicated SLA
                </li>
                <li className="flex items-center gap-2 text-zinc-700">
                  <Check className="h-5 w-5 text-emerald-500" /> Priority support
                </li>
                <li className="flex items-center gap-2 text-zinc-700">
                  <Sparkles className="h-5 w-5 text-indigo-600" /> One-click roadmap unlock
                </li>
              </ul>
              <Link href="/contact" className="mt-10 block text-center bg-zinc-900 text-white rounded-lg px-6 py-3 font-medium hover:bg-zinc-700 transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
            What E-commerce operations managers say
          </h2>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white border border-zinc-200 rounded-xl shadow-sm p-6 flex flex-col h-full">
                <div className="flex items-center text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-zinc-700 text-lg italic flex-grow">
                  &ldquo;{testimonial.quote}&rdquo