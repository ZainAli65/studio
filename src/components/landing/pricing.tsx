import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'For individuals and small teams getting started.',
    features: [
      '100 AI Credits/mo',
      '1 Workspace',
      '3 Projects',
      'Basic Support',
    ],
    cta: 'Get Started for Free',
    isPopular: false,
  },
  {
    name: 'Pro',
    price: '$15',
    description: 'For growing teams that need more power and collaboration.',
    features: [
      '1,000 AI Credits/mo',
      '5 Workspaces',
      'Unlimited Projects',
      'Priority Support',
      'Advanced Analytics',
    ],
    cta: 'Choose Pro Plan',
    isPopular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations with custom needs.',
    features: [
      'Unlimited AI Credits',
      'Unlimited Workspaces',
      'Dedicated Account Manager',
      'On-premise Options',
      'Custom Integrations',
    ],
    cta: 'Contact Sales',
    isPopular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Find the Perfect Plan
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/90">
            Start for free and scale as you grow. All plans include our core features.
          </p>
        </div>
        <div className="mt-16 grid max-w-lg gap-8 lg:max-w-none lg:grid-cols-3 mx-auto">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col ${plan.isPopular ? 'border-primary border-2 shadow-2xl' : 'shadow-lg'}`}>
              {plan.isPopular && (
                <div className="bg-primary text-center text-sm font-semibold text-primary-foreground py-1 rounded-t-lg -mt-px">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  {plan.name !== 'Enterprise' && <span className="text-base font-medium text-muted-foreground">/ month</span>}
                </div>
                <CardDescription className="mt-4">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.isPopular ? 'default' : 'outline'} size="lg">
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
