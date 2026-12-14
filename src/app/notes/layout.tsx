import type { ReactNode } from "react";
import Link from "next/link";
import Footer from "@/components/latest/footer";
import LenisProvider from "@/components/LenisProvider";

export default function NotesLayout({ children }: { children: ReactNode }) {
	return (
		<LenisProvider>
			<div className="box-border min-h-screen w-full bg-white font-header font-light text-black">
				<header className="mx-auto flex max-w-screen-xl items-center justify-between px-[5%] py-8">
					<Link href="/" className="link-underline text-inherit no-underline">
						Home
					</Link>
					<Link
						href="/notes"
						className="link-underline text-inherit no-underline"
					>
						Notes
					</Link>
				</header>
				{children}
				<div className="mx-auto max-w-screen-xl px-[5%] pb-8">
					<Footer />
				</div>
			</div>
		</LenisProvider>
	);
}
