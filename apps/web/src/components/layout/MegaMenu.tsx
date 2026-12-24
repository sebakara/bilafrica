import Link from "@/components/ui/AppLink";
import type { NavGroup } from "@/data/navigation";
import { Container } from "@/components/ui/Container";

type MegaMenuProps = {
  groups: NavGroup[];
  labelledBy: string;
  id: string;
};

export function MegaMenu({ groups, labelledBy, id }: MegaMenuProps) {
  return (
    <div id={id} role="region" aria-labelledby={labelledBy} className="absolute inset-x-0 top-full hidden border-t border-line bg-white lg:block">
      <Container className="grid gap-10 py-8 md:grid-cols-2 xl:grid-cols-4">
        {groups.map((group) => (
          <div key={group.label}>
            <Link href={group.href} className="text-sm font-semibold text-navy hover:text-brand">
              {group.label}
            </Link>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted hover:text-brand">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </div>
  );
}
