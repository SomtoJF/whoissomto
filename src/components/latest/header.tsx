import Image from "next/image";
import websiteImage from "../../../public/website_image.jpeg";
import Link from "next/link";
import {
  GithubFilled,
  BookFilled,
  MailFilled,
  FileTextFilled,
} from "@ant-design/icons";

export default function Header({ isBlog }: { isBlog?: boolean }) {
  return (
    <div className="space-y-4">
      <div className="w-full overflow-hidden rounded-lg h-36 relative">
        <Image
          src={websiteImage}
          alt="Home"
          className="w-full object-cover object-center"
          fill
        />
      </div>

      <hr className="border-gray-300" />

      <div className="w-full gap-2 flex flex-row-reverse font-regular text-sm">
        <Link
          href="mailto:somtochukwujf@gmail.com"
          className="underline text-sm"
        >
          <MailFilled className="mr-1.5 w-3 h-3 mt-auto" />
          mail
        </Link>

        <Link
          href="https://flowcv.com/resume/8vnsc1up2gaf"
          target="_blank"
          className="underline text-sm"
        >
          <FileTextFilled className="mr-1.5 w-3 h-3 mt-auto" />
          resume
        </Link>

        {!isBlog && (
          <Link href="/blog" className="underline text-sm">
            <BookFilled className="mr-1.5 w-3 h-3 mt-auto" />
            blog
          </Link>
        )}

        <Link
          href="https://github.com/somtojf"
          target="_blank"
          className="underline text-sm"
        >
          <GithubFilled className="mr-1.5 w-3 h-3 mt-auto" />
          github
        </Link>
      </div>
    </div>
  );
}
