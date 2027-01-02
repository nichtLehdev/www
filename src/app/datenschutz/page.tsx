import SubpageLayout from "@/components/SubpageLayout";

const heading = "text-xl font-semibold text-ink ";

export default function DatenschutzPage() {
  return (
    <SubpageLayout title="Datenschutz">
      <div className="space-y-4 text-soft leading-relaxed">
        <h2 className={heading}>Who is responsible</h2>
        <p>
          The controller for this website is Lars Lehmann. Contact:{" "}
          <a href="mailto:lars@lehdev.de" className="underline underline-offset-4 hover:text-accent">
            lars@lehdev.de
          </a>
        </p>
        <h2 className={heading}>Photo challenge accounts</h2>
        <p>
          The photo challenge is a private, invite-only contest. You sign in with
          Discord (Discord Netherlands B.V. / Discord Inc.). We receive and store
          your Discord user ID, display name and avatar address. We do not ask
          for your email address or password, and we do not keep Discord access
          tokens. Your avatar may be loaded from Discord&apos;s servers, which
          then see your IP address.
        </p>
        <p>
          To add friends, an admin can see the member list of our Discord server
          (names and avatars), which we do not store. For each person added, we store their Discord user ID and
          display name before they first sign in.
        </p>
        <p>
          For each sign-in we store a session with its expiry date, your IP
          address and your browser identification, and we count requests per IP
          address to limit abuse.
        </p>
        <p>
          Accounts are stored in a Neon Postgres database in Frankfurt, and the
          website is hosted by Vercel. The legal basis is Art. 6(1)(b) GDPR for
          taking part and Art. 6(1)(f) GDPR for security. Ask us to delete your
          account and its data at any time.
        </p>
        <h2 className={heading}>Photos</h2>
        <p>
          A photo you submit is uploaded to Vercel Blob, a private file store.
          We make a smaller copy and a thumbnail without any metadata, such as
          location or camera data, and then delete your original. We also store
          the month, the time of upload and the &quot;phone&quot; and
          &quot;edited&quot; labels you choose. Only signed-in members can see
          photos: others see yours from the start of voting, without your name
          until voting ends. Photos stay in the archive until you ask us to
          delete them. We store your votes to work out the ranking. After voting, members
          see your name next to your photo, in the archive and on the
          leaderboard.
        </p>
        <h2 className={heading}>Cookies</h2>
        <p>
          Signing in sets cookies that are strictly necessary to sign you in and
          keep you signed in. There are no tracking or advertising cookies. Your
          light or dark theme choice is stored in your browser only.
        </p>
      </div>
    </SubpageLayout>
  );
}
