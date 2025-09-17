import { type SharedData } from '@/types';
import { Head, usePage, router } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import Hero from '@/components/hero';
import { Calendar, ArrowRight } from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <PublicLayout auth={auth}>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
            </Head>
            <Hero 
                ctaText="RSVP NOW"
                ctaIcon={<Calendar className="w-5 h-5" />}
                ctaAction={() => router.visit('/reservation')}
                imageSrc="/interior.png"
                imageAlt="Library interior with books and collaborative spaces"
            />
        </PublicLayout>
    );
}