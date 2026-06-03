import "./globals.css";

export const metadata = {
  title: "Kraniksa W — Data Analyst & AI Engineer",
  description:
    "B.Tech AI & Data Science graduate | Python, SQL, Power BI, ML | Published Researcher | 6 months internship experience",
  keywords:
    "Data Analyst, Machine Learning, Python, SQL, Power BI, Business Intelligence, Data Visualization, Predictive Modeling, Statistical Analysis, Deep Learning, Dashboard Development",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
