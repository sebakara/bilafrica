import { Link, type LinkProps } from "react-router-dom";

type AppLinkProps = Omit<LinkProps, "to"> & {
  href: string;
};

function isExternal(href: string) {
  return href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:");
}

export default function AppLink({ href, ...props }: AppLinkProps) {
  if (isExternal(href)) {
    const { children, ...anchorProps } = props;
    return (
      <a href={href} rel="noopener noreferrer" {...anchorProps}>
        {children}
      </a>
    );
  }

  return <Link to={href} {...props} />;
}
