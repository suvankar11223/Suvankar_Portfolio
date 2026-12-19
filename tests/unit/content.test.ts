import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PROFILE, SITE_CONFIG } from "@/content/profile";
import { getProjectBySlug, PROJECTS } from "@/content/projects";
import {
  buildMailtoHref,
  getFirstInvalidField,
  validateContact,
} from "@/lib/contact";

describe("Profile & Résumé Source-of-Truth Integrity", () => {
  it("preserves exact verified identity and contact details", () => {
    expect(PROFILE.name).toBe("Suvankar Nayak");
    expect(SITE_CONFIG.email).toBe("suvankarnayak207@gmail.com");
    expect(SITE_CONFIG.githubUrl).toBe("https://github.com/suvankar11223");
    expect(PROFILE.education.cgpa).toBe("8.0/10.0");
    expect(PROFILE.experience[0].note).toBe("Client details are confidential.");
  });

  it("serves public/resume.pdf byte-for-byte identical to Resume_Source.pdf", () => {
    const srcHash = crypto
      .createHash("sha256")
      .update(fs.readFileSync(path.resolve("Resume_Source.pdf")))
      .digest("hex");
    const pubHash = crypto
      .createHash("sha256")
      .update(fs.readFileSync(path.resolve("public/resume.pdf")))
      .digest("hex");
    expect(pubHash).toBe(srcHash);
  });
});

describe("Project Case Studies & Metrics Integrity", () => {
  it("includes the 3 verified featured case studies with 4 metrics and real screenshots", () => {
    expect(PROJECTS.map((p) => p.slug)).toEqual([
      "staywise",
      "koyoki",
      "mental-health-pulse",
    ]);
    for (const p of PROJECTS) {
      expect(p.metrics).toHaveLength(4);
      expect(p.liveUrl).toBeTruthy();
      expect(p.screenshot).toBeTruthy();
      expect(fs.existsSync(path.resolve("public", p.screenshot!.src.replace(/^\//, "")))).toBe(true);
    }
    const staywise = getProjectBySlug("staywise");
    expect(staywise?.metrics[0].value).toBe("48,895");
    expect(staywise?.metrics[1].value).toBe("85.22% / 85.59%");
    expect(staywise?.metrics[2].value).toBe("70.28% / 70.38%");
    expect(staywise?.metrics[3].value).toBe("0.0394 / 0.0417");
    const koyoki = getProjectBySlug("koyoki");
    expect(koyoki?.liveUrl).toBe("https://koyoki-release.vercel.app");
    expect(koyoki?.githubUrl).toBe("https://github.com/suvankar11223/koyoki-");
  });
});

describe("Contact Form Validation", () => {
  it("validates required fields, lengths, and email format", () => {
    const errs = validateContact({ name: "", email: "bad", message: "short" });
    expect(errs.name).toBeDefined();
    expect(errs.email).toBeDefined();
    expect(errs.message).toBeDefined();
    expect(getFirstInvalidField(errs)).toBe("name");

    const ok = validateContact({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Hello Suvankar, let's discuss a backend role.",
    });
    expect(ok).toEqual({});
    expect(getFirstInvalidField(ok)).toBeNull();
  });

  it("builds a prefilled mailto URI", () => {
    const href = buildMailtoHref("suvankarnayak207@gmail.com", {
      name: "Ada",
      email: "ada@example.com",
      message: "Interested in chatting.",
    });
    expect(href).toContain("mailto:suvankarnayak207@gmail.com?subject=");
    expect(href).toContain("Interested%20in%20chatting.");
  });
});
