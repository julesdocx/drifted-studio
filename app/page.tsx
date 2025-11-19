import { Button } from "@heroui/button";
import { Card } from "@heroui/card";
import { Input } from "@heroui/input";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col items-center justify-start px-6 py-10 gap-16">
      {/* Logo / Title */}
      <div className="text-center max-w-2xl mt-10">
        <h1 className="text-3xl md:text-5xl font-light leading-tight">
          Drifted Studio: Visual design practice exploring spatial identity.
        </h1>
      </div>

      {/* Intro / Mission */}
      <div className="text-center max-w-xl text-lg md:text-xl font-light space-y-4">
        <p>Drifted Studio explores the intersection between image and architecture.</p>
        <p>
          We create visual content with photography and video that captures the
          identity and experience of a space.
        </p>
      </div>

      {/* Hero Image Placeholder */}
      <div className="w-full max-w-4xl">
        <Card className="rounded-2xl shadow-md overflow-hidden p-0">
          <div className="w-full h-64 md:h-96 bg-gray-200 flex items-center justify-center text-gray-500 text-xl">
            Hero / collage placeholder
          </div>
        </Card>
      </div>

      {/* Contact Block */}
      <div className="text-center space-y-6">
        <div className="text-lg font-light space-y-2">
          <p>hello@drifted.studio.com</p>
          <p>Instagram: @drifted.studio</p>
        </div>
        <Button
          as="a"
          href="https://www.notion.so"
          target="_blank"
          className="rounded-2xl px-6 py-3 text-lg"
        >
          Let’s talk
        </Button>
      </div>

      {/* Mail Collection */}
      <div className="w-full max-w-sm text-center space-y-4">
        <p className="font-light">Get notified when the full portfolio launches.</p>
        <div className="flex gap-2 w-full">
          <Input placeholder="Enter your email" className="rounded-2xl" />
          <Button className="rounded-2xl">Notify</Button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 mt-20 space-y-2">
        <p>© 2025 Drifted Studio — Visual design practice by Simon Breynaert</p>
        <p>drifted.studio.com</p>
        <p>Currently developing full website — launching soon.</p>
        <p>If you’d like to share thoughts or collaborate, I’d love to hear from you.</p>
      </div>
    </div>
  );
}