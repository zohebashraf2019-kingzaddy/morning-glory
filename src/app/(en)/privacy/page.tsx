import { Privacy } from '@/components/Privacy';
import { privacyMeta } from '@/lib/meta';

export const metadata = privacyMeta('en');
export default function Page() { return <Privacy lang="en" />; }
