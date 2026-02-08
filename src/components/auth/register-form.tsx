'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useI18n } from '@/lib/i18n';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFirebase } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';


const formSchemaStep1 = z.object({
  id: z.string().min(3, { message: 'ID must be at least 3 characters.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

const formSchemaStep2 = z.object({
  site_reason: z.string().optional(),
  project_type: z.string().optional(),
  has_past_earnings: z.string().optional(),
  is_goal_positive: z.string().optional(),
  experience: z.string().optional(),
  discovery_source: z.string().optional(),
});

export function RegisterForm() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [registrationData, setRegistrationData] = useState<z.infer<typeof formSchemaStep1> | null>(null);
  const router = useRouter();
  const { auth, firestore } = useFirebase();

  const formStep1 = useForm<z.infer<typeof formSchemaStep1>>({
    resolver: zodResolver(formSchemaStep1),
    defaultValues: { id: '', password: '' },
  });

  const formStep2 = useForm<z.infer<typeof formSchemaStep2>>();

  const handleStep1Submit = (values: z.infer<typeof formSchemaStep1>) => {
    setRegistrationData(values);
    setStep(2);
  };
  
  const finalSubmit = async () => {
    if (!registrationData) {
      toast({
        variant: 'destructive',
        title: t('register_fail_title'),
        description: 'An unexpected error occurred.',
      });
      return;
    }
    
    if (!auth || !firestore) {
      toast({
        variant: 'destructive',
        title: t('register_fail_title'),
        description: 'Auth service not available.',
      });
      return;
    }

    setIsLoading(true);

    const email = `${registrationData.id}@b16vip-e582d.firebaseapp.com`;
    const password = registrationData.password;

    try {
      // Step 1: Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // Step 2: Create user profile document in Firestore
      await setDoc(doc(firestore, 'users', firebaseUser.uid), {
        uid: firebaseUser.uid,
        id: registrationData.id, // The custom ID
        email: firebaseUser.email, // The "fake" email
        createdAt: serverTimestamp(),
      });

      // onAuthStateChanged in AuthProvider will handle the global state.
      // We can redirect the user immediately.
      toast({ title: t('create_account_success') });
      router.push('/market');
    } catch (error: any) {
      let errorMessage = error.message || 'An unknown error occurred.';
      if (error.code === 'auth/email-already-in-use') {
          errorMessage = 'This ID is already taken. Please choose another one.';
      } else if (error.code === 'auth/weak-password') {
          errorMessage = 'Password is too weak. It must be at least 6 characters.'
      }
      toast({
        variant: 'destructive',
        title: t('register_fail_title'),
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (step === 1) {
    return (
      <Form {...formStep1}>
        <form onSubmit={formStep1.handleSubmit(handleStep1Submit)} className="space-y-6">
          <FormField
            control={formStep1.control}
            name="id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('user_id')}</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={formStep1.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('password')}</FormLabel>
                <FormControl><Input type="password" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full">
            {t('next_step')}
          </Button>
        </form>
      </Form>
    );
  }

  if (step === 2) {
    return (
      <Form {...formStep2}>
        <form onSubmit={formStep2.handleSubmit(finalSubmit)} className="space-y-6">
            <FormField control={formStep2.control} name="site_reason" render={({ field }) => (
                <FormItem className="space-y-3">
                    <FormLabel>{t('site_reason')}</FormLabel>
                    <FormControl>
                        <Input {...field} />
                    </FormControl>
                </FormItem>
            )} />
            <FormField control={formStep2.control} name="project_type" render={({ field }) => (
                <FormItem className="space-y-3">
                    <FormLabel>{t('project_type')}</FormLabel>
                    <FormControl>
                        <Input placeholder={t('project_type_personal') + ', ' + t('project_type_company') + ', ...'} {...field} />
                    </FormControl>
                </FormItem>
            )} />
             <FormField control={formStep2.control} name="has_past_earnings" render={({ field }) => (
                <FormItem className="space-y-3">
                    <FormLabel>{t('has_past_earnings')}</FormLabel>
                     <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4">
                           <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl><RadioGroupItem value="yes" /></FormControl>
                                <FormLabel className="font-normal">{t('yes')}</FormLabel>
                            </FormItem>
                             <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl><RadioGroupItem value="no" /></FormControl>
                                <FormLabel className="font-normal">{t('no')}</FormLabel>
                            </FormItem>
                        </RadioGroup>
                    </FormControl>
                </FormItem>
            )} />
             <FormField control={formStep2.control} name="is_goal_positive" render={({ field }) => (
                <FormItem className="space-y-3">
                    <FormLabel>{t('is_goal_positive')}</FormLabel>
                    <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4">
                           <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl><RadioGroupItem value="yes" /></FormControl>
                                <FormLabel className="font-normal">{t('yes')}</FormLabel>
                            </FormItem>
                             <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl><RadioGroupItem value="no" /></FormControl>
                                <FormLabel className="font-normal">{t('no')}</FormLabel>
                            </FormItem>
                        </RadioGroup>
                    </FormControl>
                </FormItem>
            )} />
            <FormField control={formStep2.control} name="experience" render={({ field }) => (
                <FormItem className="space-y-3">
                    <FormLabel>{t('experience')}</FormLabel>
                    <FormControl>
                        <Input {...field} />
                    </FormControl>
                </FormItem>
            )} />
            <FormField control={formStep2.control} name="discovery_source" render={({ field }) => (
                <FormItem className="space-y-3">
                    <FormLabel>{t('discovery_source')}</FormLabel>
                    <FormControl>
                        <Input {...field} />
                    </FormControl>
                </FormItem>
            )} />

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : t('create_account')}
          </Button>
          <Button variant="outline" className="w-full" onClick={() => setStep(1)}>{t('go_back')}</Button>
        </form>
      </Form>
    );
  }

  return null;
}
