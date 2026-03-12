'use client';

export function Footer() {
  const handleStartProject = () => {
    const email = 'vmatthew727@gmail.com';
    const subject = 'Project Inquiry';
    const body = `Hi Studio Collective,

I'm interested in discussing a new project. Here are some details:

Project Name: [Your Project Name]
Timeline: [Expected Timeline]
Budget Range: [Budget Range]
Description: [Describe your project]

I look forward to hearing from you!

Best regards`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer className="border-t-2 border-border bg-card">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* CTA Section */}
        <div className="mb-16 md:mb-20 pb-16 md:pb-20 border-b-2 border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-3">
                Let's Build Something Together
              </h3>
              <p className="text-muted-foreground max-w-xl">
                Whether you have a vision in mind or need consultation, we're here to help
                bring your ideas to life.
              </p>
            </div>
            <button
              onClick={handleStartProject}
              className="px-8 py-4 bg-foreground text-background font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 rounded-lg whitespace-nowrap"
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 md:mb-16">
          {/* Studio info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-foreground rounded-lg flex items-center justify-center">
                <span className="text-background font-bold">SC</span>
              </div>
              <span className="font-bold text-lg">Studio Collective</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Crafting exceptional digital experiences through thoughtful design and
              robust development. We transform ideas into reality.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-6 uppercase text-sm tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  Team
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  Projects
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-6 uppercase text-sm tracking-wider">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:vmatthew727@gmail.com"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  vmatthew727@gmail.com
                </a>
              </li>
              <li className="pt-2 flex gap-4">
                {/* <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  Twitter
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  GitHub
                </a> */}
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-muted-foreground gap-4">
            <p>&copy; 2026 Studio Collective. All rights reserved.</p>
            <div className="flex gap-6">
              <a
                href="#"
                className="hover:text-foreground transition-colors duration-300"
              >
                Privacy
              </a>
              <a
                href="#"
                className="hover:text-foreground transition-colors duration-300"
              >
                Terms
              </a>
              <a
                href="#"
                className="hover:text-foreground transition-colors duration-300"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
