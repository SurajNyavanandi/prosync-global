import {
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
  FileSpreadsheet,
  SearchCheck,
  Briefcase,
  Calculator,
  LineChart,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "../common";
import { Button, Card, CardHeader, CardTitle, CardDescription, CardFooter } from "../ui";
import { SERVICE_VERTICALS } from "../../constants/navigation";

const ICON_MAP = [
  TrendingUp,
  FileSpreadsheet,
  SearchCheck,
  Briefcase,
  Calculator,
  LineChart,
];

export default function ServiceVerticalsGrid() {
  return (
    <Section variant="surface" containerClassName="space-y-12">
      <SectionHeader
        eyebrow="Research Verticals"
        title="Six Dedicated Investment Research Practices"
        subtitle="Structured analytical support built for investment committees, deal teams, and portfolio managers."
        action={
          <Button asChild variant="secondary" size="sm" className="active:scale-[0.98]">
            <Link to="/services">
              <span>View All Services</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {SERVICE_VERTICALS.map((service, idx) => {
          const Icon = ICON_MAP[idx];
          return (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <Link to={service.to} className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy rounded-2xl">
                <Card className="h-full flex flex-col justify-between">
                  <CardHeader className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-neutral-100 text-brand-navy flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-colors duration-200">
                      <Icon className="w-5 h-5 stroke-[1.6]" />
                    </div>
                    <CardTitle className="text-lg sm:text-xl leading-snug">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-[1.65]">
                      {service.summary}
                    </CardDescription>
                  </CardHeader>

                  <CardFooter className="pt-0">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy group-hover:translate-x-0.5 transition-transform">
                      <span>Explore Vertical</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </CardFooter>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
