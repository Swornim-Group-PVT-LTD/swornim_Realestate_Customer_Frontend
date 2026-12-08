import Link from "next/link";
import { notFound, redirect } from "next/navigation";

const portals = {
  buyer: process.env.BUYER_LOGIN_URL,
  seller: process.env.SELLER_LOGIN_URL,
};

export function generateStaticParams() {
  return [{ role: "buyer" }, { role: "seller" }];
}

export default function LoginPage({ params }: { params: { role: string } }) {
  const { role } = params;
  if (role !== "buyer" && role !== "seller") notFound();

  const portal = portals[role];
  if (portal) redirect(portal);

  return (
    <section className="mx-auto w-full max-w-lg px-6 py-16 text-[#12383e]">
      <div className="rounded-xl border border-[#fbc052] bg-[#fff8eb] p-6">
        <h1 className="text-2xl font-bold">Login as {role}</h1>
        <p className="mt-3">Online sign-in is currently unavailable. Contact our team for help.</p>
        <Link href="/contact" className="mt-5 inline-flex rounded-md bg-[#fbc052] px-4 py-2 font-semibold">
          Contact our team
        </Link>
      </div>
    </section>
  );
}
