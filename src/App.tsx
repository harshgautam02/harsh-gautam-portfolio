import { PortfolioView } from "./portfolio/PortfolioView";
import type { PortfolioContent, PortfolioDesign, TemplateId } from "./portfolio/types";
import data from "./data/portfolio.json";

const content = data.content as unknown as PortfolioContent;
const design = data.design as unknown as PortfolioDesign;
const templateId = data.templateId as TemplateId;

export default function App() {
  return <PortfolioView content={content} design={design} templateId={templateId} />;
}
