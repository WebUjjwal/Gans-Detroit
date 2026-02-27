"use client";
import Link from "next/link";
import { useRouter } from "next/router";

const Breadcrumb = () => {
  const router = useRouter();
  const { pathname } = router;

  // Split the path into an array and filter empty values
  const pathSegments = pathname.split("/").filter((segment) => segment);

  // Generate the breadcrumb links
  const breadcrumbs = pathSegments.map((segment, index) => {
    // Create cumulative paths for each segment
    const href = `/${pathSegments.slice(0, index + 1).join("/")}`;

    // Format segment names (capitalize and replace hyphens)
    const formattedSegment = segment
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

    return {
      href,
      label: formattedSegment,
      isLast: index === pathSegments.length - 1,
    };
  });

  return (
    <nav className="text-sm font-medium text-gray-500">
      <ol className="flex space-x-2">
        {/* Home link */}
        <li>
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <span className="mx-2">/</span>
        </li>

        {/* Dynamic breadcrumb items */}
        {breadcrumbs.map((item, idx) => (
          <li key={item.href} className="flex items-center">
            {item.isLast ? (
              <span className="text-gray-700">{item.label}</span> // Unclickable last item
            ) : (
              <>
                <Link href={item.href} className="hover:text-blue-600">
                  {item.label}
                </Link>
                {idx < breadcrumbs.length - 1 && (
                  <span className="mx-2">/</span>
                )}
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
