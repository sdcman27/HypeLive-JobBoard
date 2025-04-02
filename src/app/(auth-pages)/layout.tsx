export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-screen mx-auto flex flex-col ">{children}</div>
  );
}
