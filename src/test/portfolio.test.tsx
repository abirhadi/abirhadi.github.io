import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import App from "../App";
import { Publications } from "../components/Publications";
import { publications } from "../content/publications";
import { profile } from "../content/profile";
import { projects } from "../content/projects";
import { courses } from "../content/teaching";
import { news } from "../content/news";
import { bibtex } from "../lib";

describe("Academic portfolio visitor workflows", () => {
  it("combines Scholar interest, year, and type filters and recovers from an empty selection", async () => {
    const user = userEvent.setup();
    render(<Publications resetKey={0} />);
    expect(screen.getAllByRole("article")).toHaveLength(publications.length);
    await user.click(screen.getByRole("button", { name: "Robotics" }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        name: /Automation in bridge deck inspection/,
      }),
    ).toBeTruthy();
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Publication type" }),
      "Journal article",
    );
    expect(screen.getByText("No publications in this selection.")).toBeTruthy();
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Publication type" }),
      "Book chapter",
    );
    expect(screen.getAllByRole("article")).toHaveLength(1);
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Publication year" }),
      "2023",
    );
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.getByText("No publications in this selection.")).toBeTruthy();
    await user.click(
      screen.getByRole("button", { name: /Show all publications/ }),
    );
    expect(screen.getAllByRole("article")).toHaveLength(publications.length);
    expect(
      (
        screen.getByRole("combobox", {
          name: "Publication type",
        }) as HTMLSelectElement
      ).value,
    ).toBe("all");
  });
  it("lists the trust paper as a preprint and exports an arXiv citation", async () => {
    const user = userEvent.setup();
    render(<Publications resetKey={0} />);
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Publication type" }),
      "Preprint",
    );
    const card = screen.getByRole("article");
    expect(within(card).getByRole("heading").textContent).toMatch(
      /Governing Dynamics of Asymmetric Trust Evolution/,
    );
    expect(within(card).getByRole("link").getAttribute("href")).toBe(
      "https://arxiv.org/abs/2612.06489",
    );
    const citation = bibtex(publications.find((p) => p.id === "asymmetric-trust-2026")!);
    expect(citation).toContain("@misc{");
    expect(citation).toContain("howpublished = {arXiv:2612.06489 [cs.MA]}");
    expect(citation).toContain("url = {https://arxiv.org/abs/2612.06489}");
  });
  it("exports a real verified citation and copies it to the clipboard", async () => {
    const user = userEvent.setup();
    render(<Publications resetKey={0} />);
    await user.click(
      screen.getByRole("button", {
        name: `View BibTeX for ${publications.find((p) => p.id === "intrinsic-2024")!.title}`,
      }),
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog.hasAttribute("open")).toBe(true);
    expect(
      (within(dialog).getByRole("textbox") as HTMLTextAreaElement).value,
    ).toContain("10.1145/3663652.3663654");
    await user.click(
      within(dialog).getByRole("button", { name: "Copy BibTeX" }),
    );
    expect(await navigator.clipboard.readText()).toContain(
      "Hadi, Abir Mohammad",
    );
    expect(within(dialog).getByRole("status").textContent).toBe(
      "Citation copied.",
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Close citation" }),
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("persists a theme choice and restores mobile menu focus after Escape", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    );
    expect(localStorage.getItem("ah-theme")).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    const toggle = screen.getByRole("button", { name: "Open navigation" });
    await user.click(toggle);
    expect(
      screen.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).toBeNull();
    expect(document.activeElement).toBe(toggle);
  });
  it("makes the complete identity and research discoverable without JavaScript, with valid anchors", () => {
    const html = renderToString(<App />);
    expect(html).toContain(profile.name);
    expect(html).toContain(profile.direction);
    render(<App />);
    for (const link of screen.getAllByRole("link")) {
      const href = link.getAttribute("href");
      if (href?.startsWith("#"))
        expect(
          document.getElementById(href.slice(1)),
          `Missing anchor ${href}`,
        ).toBeTruthy();
    }
    expect(screen.queryByRole("link", { name: /Download CV/ })).toBeNull();
    expect(
      screen.getByRole("heading", { name: /News & updates/ }),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: "News" }).getAttribute("href")).toBe(
      "#news",
    );
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
  });
  it("links research to existing publications and distinguishes course development from teaching", () => {
    const ids = new Set(publications.map((p) => p.id));
    expect(ids.size).toBe(publications.length);
    for (const project of projects) {
      for (const id of project.publicationIds) expect(ids.has(id)).toBe(true);
    }
    expect(courses.filter((course) => course.semester)).toHaveLength(4);
    expect(courses.find((course) => course.code === "CSC 392")?.status).toBe(
      "In development",
    );
    expect(courses.find((course) => course.code === "CSC 392")?.semester).toBeUndefined();
    expect(new Set(news.map((n) => n.id)).size).toBe(news.length);
    render(<App />);
    expect(screen.getByText("In development")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Research support & awards" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /ADAPT-Market/ })).toBeTruthy();
  });
  it("exports the publisher-verified bridge delamination issue citation", async () => {
    const user = userEvent.setup();
    const paper = publications.find((p) => p.id === "bridge-delamination-2026")!;
    expect(paper.metadata).toBe("verified");
    expect(paper.year).toBe(2027);
    expect(paper.doi).toBe("10.1016/j.iintel.2026.100263");
    expect(paper.volume).toBe("6");
    expect(paper.issue).toBe("1");
    expect(paper.articleNumber).toBe("100263");
    expect(paper.sources).toContain(
      "https://www.sciencedirect.com/journal/journal-of-infrastructure-intelligence-and-resilience/vol/6/issue/1",
    );
    expect(paper.sources).toContain(
      "https://www.scilit.com/publications/ccacd1291f53169a007c2b9f39a06e2f",
    );
    const citation = bibtex(paper);
    expect(citation).toContain("@article{");
    expect(citation).toContain("year = {2027}");
    expect(citation).toContain("volume = {6}");
    expect(citation).toContain("number = {1}");
    expect(citation).toContain("eid = {100263}");
    expect(citation).toContain("doi = {10.1016/j.iintel.2026.100263}");
    expect(citation).not.toContain("pages = {100263}");
    render(<Publications resetKey={0} />);
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Publication year" }),
      "2027",
    );
    const card = screen.getByRole("article");
    expect(within(card).getByRole("heading", { name: paper.title })).toBeTruthy();
    expect(
      within(card).getByText(
        "Journal of Infrastructure Intelligence and Resilience, 6(1) · Article 100263",
      ),
    ).toBeTruthy();
    expect(
      within(card).queryByText("Bibliographic details pending verification."),
    ).toBeNull();
    expect(within(card).getByRole("link").getAttribute("href")).toBe(
      "https://doi.org/10.1016/j.iintel.2026.100263",
    );
    await user.click(within(card).getByRole("button", { name: /View BibTeX/ }));
    const dialog = screen.getByRole("dialog");
    expect(
      (within(dialog).getByRole("textbox") as HTMLTextAreaElement).value,
    ).toBe(citation);
  });
  it("does not treat a candidate DOI as verified citation metadata", () => {
    const paper = publications.find((p) => p.id === "bridge-delamination-2026")!;
    expect(
      bibtex({ ...paper, metadata: "incomplete" }),
    ).toBeUndefined();
  });
  it("suppresses citation export when metadata is incomplete", () => {
    expect(
      bibtex({ ...publications[0], metadata: "incomplete" }),
    ).toBeUndefined();
    expect(bibtex({ ...publications[0], authors: undefined })).toBeUndefined();
  });
  it("exports chapters, dissertations, posters, and article numbers with the appropriate citation fields", () => {
    const citation = (id: string) =>
      bibtex(publications.find((p) => p.id === id)!)!;
    expect(citation("bridge-inspection-2026")).toContain("@incollection{");
    expect(citation("bridge-inspection-2026")).toContain(
      "booktitle = {Moving Toward Smart, Resilient and Sustainable Bridges}",
    );
    expect(citation("dissertation-2025")).toContain("@phdthesis{");
    expect(citation("dissertation-2025")).toContain(
      "school = {South Dakota State University}",
    );
    expect(citation("task-pruning-poster-2022")).toContain("@misc{");
    expect(citation("task-pruning-poster-2022")).toContain(
      "howpublished = {Poster presented at",
    );
    expect(citation("soil-compaction-2026")).toContain("eid = {197}");
    expect(citation("soil-compaction-2026")).not.toContain("pages = {197}");
  });
  it("resets publication filters when a related project link is followed", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Publications resetKey={0} />);
    await user.click(screen.getByRole("button", { name: "Robotics" }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
    rerender(<Publications resetKey={1} />);
    expect(screen.getAllByRole("article")).toHaveLength(publications.length);
  });
});
