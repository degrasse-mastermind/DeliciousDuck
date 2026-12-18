import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleShell, Callout, Section } from "@/components/site/ArticleShell";
import { ReaderPurchaseOption } from "@/components/site/ReaderPurchaseOption";
import { fieldNoteBySlug, fieldNotePath, fieldNotePlacement } from "@/data/gear-field-notes";
import { articleSchema, breadcrumbSchema, ldScript, pageMeta, titleFor } from "@/lib/seo";

export const Route = createFileRoute("/gear/field-notes/$slug")({
  loader: ({ params }) => {
    const note = fieldNoteBySlug(params.slug);
    if (!note) throw notFound();
    return note;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Guide not found" }, { name: "robots", content: "noindex" }] };
    const note = loaderData;
    const path = fieldNotePath(note.slug);
    return {
      ...pageMeta({ title: titleFor(note.title), description: note.intro, path, ogType: "article" }),
      scripts: [
        ldScript(breadcrumbSchema([{ name: "Home", item: "/" }, { name: "Gear", item: "/gear" }, { name: note.title, item: path }])),
        ldScript(articleSchema({ headline: note.title, description: note.intro, path })),
      ],
    };
  },
  component: GearFieldNote,
});

function GearFieldNote() {
  const note = Route.useLoaderData();
  return (
    <ArticleShell eyebrow="Gear · Buying decision" title={note.title} intro={note.intro}
      trail={[{ name: "Gear", to: "/gear" }, { name: note.title, to: fieldNotePath(note.slug) }]} autoSketch={false}>
      <Callout label="The short answer"><p>{note.answer}</p></Callout>
      {note.sections.map((section, i) => (
        <Section key={section.heading} id={`decision-${i + 1}`} heading={section.heading}>
          <p>{section.text}</p>
        </Section>
      ))}
      <Section id="before-you-buy" heading="Before you buy">
        <ul className="list-disc space-y-2 pl-5">
          {note.checks.map((check) => <li key={check}>{check}</li>)}
        </ul>
        <ReaderPurchaseOption placement={fieldNotePlacement(note.slug)} note={note.option.note} label={note.option.label} />
      </Section>
      <Section id="related-guides" heading="Put it to work">
        <ul className="list-disc space-y-2 pl-5">
          {note.related.map((link) => (
            <li key={link.href}><a href={link.href} className="text-primary underline underline-offset-4">{link.label}</a></li>
          ))}
        </ul>
      </Section>
      <Section id="field-note-sources" heading="Sources for this guide">
        <p className="text-sm text-muted-foreground">We used published product information and our cooking guides. This is not a hands-on product review.</p>
        <ul className="list-disc space-y-2 pl-5">
          {note.sources.map((source) => (
            <li key={source.href}><a href={source.href} className="text-primary underline underline-offset-4">{source.label}</a></li>
          ))}
        </ul>
      </Section>
    </ArticleShell>
  );
}
