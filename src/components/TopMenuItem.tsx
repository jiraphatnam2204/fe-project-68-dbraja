import Link from 'next/link';

export default function TopMenuItem({
  title,
  pageRef,
}: {
  title: string;
  pageRef: string;
}) {
  return (
    <Link href={pageRef}>
      <div className="!px-2 text-sm font-medium text-gray-600 transition-colors hover:text-orange-600">
        {title}
      </div>
    </Link>
  );
}
