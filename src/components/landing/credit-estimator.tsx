'use client';

import { useState, useTransition } from 'react';
import { estimateCredits, EstimateCreditsOutput } from '@/ai/flows/credit-allocation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function CreditEstimator() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [result, setResult] = useState<EstimateCreditsOutput | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const taskDescription = formData.get('taskDescription') as string;

    if (!taskDescription.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a task description.',
        variant: 'destructive',
      });
      return;
    }

    startTransition(async () => {
      setResult(null);
      try {
        const response = await estimateCredits({ taskDescription });
        setResult(response);
      } catch (error) {
        console.error('Error estimating credits:', error);
        toast({
          title: 'AI Error',
          description: 'Could not estimate credits. Please try again later.',
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="taskDescription" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Task Description
          </label>
          <Textarea
            id="taskDescription"
            name="taskDescription"
            placeholder="e.g., Design a new landing page, set up a marketing campaign for Q3, or fix a critical bug in the login module..."
            rows={5}
            className="w-full"
            disabled={isPending}
          />
        </div>
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Estimating...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              Estimate Credits
            </>
          )}
        </Button>
      </form>

      {result && (
        <Card className="bg-secondary/50 transition-all animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              Estimation Result
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline justify-center rounded-lg border bg-background p-6 text-center">
              <span className="font-headline text-5xl font-bold text-primary">
                {result.estimatedCredits}
              </span>
              <span className="ml-2 text-xl font-medium text-muted-foreground">
                Credits
              </span>
            </div>
            <div className="space-y-2">
              <h4 className="flex items-center text-sm font-semibold text-muted-foreground">
                <Lightbulb className="mr-2 h-4 w-4" />
                Reasoning
              </h4>
              <p className="text-sm text-foreground/80">
                {result.reasoning}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
