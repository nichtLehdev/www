import SubpageLayout from "@/components/SubpageLayout";

export default function ImpressumPage() {
  return (
    <SubpageLayout title="Impressum">
      <div lang="de" className="space-y-4 leading-relaxed">
        <h2 className="text-xl font-semibold">Angaben gemäß § 5 DDG</h2>
        <p className="text-soft">Lars Lehmann</p>
        <h2 className="text-xl font-semibold">Kontakt</h2>
        <p className="text-soft">
          E-Mail:{" "}
          <a href="mailto:lars@lehdev.de" className="underline underline-offset-4 hover:text-accent">
            lars@lehdev.de
          </a>
        </p>
      </div>
    </SubpageLayout>
  );
}
