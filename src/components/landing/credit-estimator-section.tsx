import { CreditEstimator } from './credit-estimator';
import { Card, CardContent } from '@/components/ui/card';

export function CreditEstimatorSection() {
  return (
    <section id="tool" className="bg-secondary py-20 sm:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="text-center lg:text-left">
            <p className="font-semibold text-primary">AI-Powered Tool</p>
            <h2 className="mt-2 font-headline text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
              Estimate Task Credits Instantly
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground lg:mx-0">
              Curious how our AI works? Give it a try. Enter a task description below, and our AI will estimate the credits required to complete it. This helps balance workloads and provides clear expectations for every task.
            </p>
          </div>
          <Card className="shadow-2xl">
            <CardContent className="p-6">
              <CreditEstimator />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
