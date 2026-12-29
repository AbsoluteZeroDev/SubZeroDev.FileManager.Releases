import { defineLandingPage } from "subzerodev-platform-ui-landing-page";

const site = "https://filemanager.subzerodev.com/";
const releases = "https://github.com/AbsoluteZeroDev/SubZeroDev.FileManager.Releases/releases";

// The downloads below are pinned to one release. Update these two lines, the sizes and the notes for the next one.
const version = "1.0.0-preview.5";
const released = "16 December 2026";

const file = (name: string) => `${releases}/download/v${version}/${name}`;
const setup = `SubZeroDev.FileManager-${version}-win-preview-Setup.exe`;
const userMsi = `SubZeroDev.FileManager-${version}-win-preview.msi`;
const portable = `SubZeroDev.FileManager-${version}-win-preview-Portable.zip`;
const serviceMsi = `SubZeroDev.FileManager-${version}-x64.msi`;

const download = (name: string, size: string, title: string, note: string, extra = "") => `
  <li>
    <h3>${title} <span>${size}</span></h3>
    <p>${note}</p>
    <p><a class="filename" href="${file(name)}">${name}</a>${extra}</p>
  </li>`;

const shot = (name: string, width: number, height: number, alt: string, caption: string) => `
  <figure>
    <a href="/${name}"><img src="/${name}" width="${width}" height="${height}" alt="${alt}" loading="lazy"></a>
    <figcaption>${caption}</figcaption>
  </figure>`;

const body = `
<header class="bar">
  <p class="mark"><img src="/icon.svg" width="28" height="28" alt=""> FileManager</p>
  <nav aria-label="Sections">
    <a href="#screenshots">Screenshots</a>
    <a href="#download">Download</a>
    <a href="#tested">Tested</a>
    <a href="#privacy">Privacy</a>
  </nav>
</header>
<main>
  <section class="hero">
    <p class="tag">Preview build ${version}</p>
    <h1>A file manager for your own Windows machines</h1>
    <p class="lead">Create folders, rename, copy, move and delete files on the PC in front of you, or on another of your machines from its desktop app or a web browser.</p>
    <p>FileManager is built for its author's own use and published in case it is useful to you. It is not finished.</p>
    <p class="actions">
      <a class="button" href="${file(setup)}">Download Setup (193 MB)</a>
      <a href="#download">Other downloads</a>
    </p>
    <p class="fine">Windows 11, 64-bit. The programs are not code-signed, so Windows is likely to warn you.</p>
  </section>

  <section id="screenshots">
    <h2>Screenshots</h2>
    <div>
      <p>The browser client showing a made-up sample folder. The Windows desktop app is not pictured.</p>
      ${shot("listing.png", 1200, 850, "A folder listing with name, size, type, modified and attributes columns, and two files selected", "A shared folder with two files selected.")}
      ${shot("copy-dialog.png", 1200, 850, "A dialog for copying two items, with a destination folder and choices for names that already exist", "Copying: pick a folder, and say what happens when a name is already there.")}
      ${shot("operation-result.png", 1200, 160, "A finished copy operation showing two completed, none skipped and none failed", "What happened, once the copy is done.")}
    </div>
  </section>

  <section id="what">
    <h2>What it does</h2>
    <div>
      <h3>On this PC</h3>
      <p>The desktop app opens on <strong>This PC</strong> and browses your drives as you, with no server and no sign-in. You can create folders, rename, move, copy and permanently delete. Changes run one at a time, closing the app stops a change that is still running, and moving to another drive is refused: copy, then delete.</p>
      <h3>On another of your machines</h3>
      <p>One machine can share folders you choose over HTTPS. You reach them from a browser or from the desktop app on another machine, after signing in. The built-in sign-in uses a password and an authenticator app. Copy, move, rename, create and delete run on the sharing machine as jobs that survive restarts, and anything interrupted is reported for you to review.</p>
      <p>This has to be set up first, from a command prompt, with the <code>fmadmin</code> tool that comes with the app. Run it on its own to list its commands. Unless you give it a certificate, setup creates a self-signed one, which other machines do not trust until you tell them to.</p>
      <h3>What it does not do</h3>
      <ul>
        <li>No Recycle Bin and no undo. Delete is permanent.</li>
        <li>No uploading or downloading through the browser, and no transfers between two machines.</li>
        <li>No search, previews, tabs, side-by-side panes or looking inside archives.</li>
        <li>Shared folders must be on fixed local NTFS drives. Network shares, mapped drives, removable storage and cloud placeholder files are not supported for sharing.</li>
        <li>In shared folders, links and junctions are listed but not followed, and a folder with more than 50,000 entries is not listed.</li>
        <li>Copying does not carry over file ownership or permissions.</li>
      </ul>
    </div>
  </section>

  <section id="download">
    <h2>Download</h2>
    <div>
      <p>Version ${version}, published ${released}. The <a href="${releases}">releases page</a> has every build, and may have a newer one than this page lists.</p>
      <p class="warning">This is a test build, not the final 1.0.0. Features are still being settled and can change between previews. Delete is permanent, so keep a backup of anything you cannot replace.</p>
      <ul class="files">
        ${download(setup, "193 MB", "Setup", "<strong>Take this one if unsure.</strong> Installs for your Windows account only, without administrator rights.")}
        ${download(userMsi, "121 MB", "MSI, per user", "The same per-user install as a Windows Installer package.")}
        ${download(portable, "186 MB", "Portable ZIP", "Extract the whole ZIP and start <code>SubZeroDev.FileManager.Agent.exe</code> at its top level. Leave the <code>current</code> folder where it is.")}
        ${download(serviceMsi, "263 MB", "Service package, whole machine", "Only if the sharing side should run as a Windows service instead of inside your signed-in session. Needs administrator rights, and is set up with <code>fmadmin</code> from an elevated prompt.", ` <a href="${file(`${serviceMsi}.sig`)}">signature</a>`)}
      </ul>
      <p>The other files on the release are for the updater. <a href="${file("SHA256SUMS")}">SHA256SUMS</a> and the <a href="${file("RELEASE-NOTES.md")}">release notes</a> are there too.</p>
    </div>
  </section>

  <section id="check">
    <h2>Check what you got</h2>
    <div>
      <p>Get the file's hash in PowerShell and compare it with its line in <a href="${file("SHA256SUMS")}">SHA256SUMS</a>:</p>
      <pre tabindex="0"><code>Get-FileHash .\\${setup} -Algorithm SHA256</code></pre>
      <p>A matching hash shows the download arrived intact. It does not prove who made it, because the list comes from the same place as the file.</p>
      <h3>Signing</h3>
      <p>The programs and installers carry no Windows (Authenticode) signature, so expect a SmartScreen warning. The update package and the service package each have a separate signature file, which the app's updater and <code>fmadmin upgrade</code> check before installing anything.</p>
    </div>
  </section>

  <section id="requirements">
    <h2>Requirements</h2>
    <div>
      <ul>
        <li>Windows 11, 64-bit (x64).</li>
        <li>No .NET to install: every download brings its own.</li>
        <li>No administrator rights for Setup, the per-user MSI or the portable ZIP. The service package needs them.</li>
        <li>The per-user app runs from the notification area and starts when you sign in. When it shares folders, sharing stops when you sign out, though a locked screen is fine.</li>
        <li>Windows Firewall asks once, the first time it shares on a network.</li>
      </ul>
    </div>
  </section>

  <section id="tested">
    <h2>Tested and not tested</h2>
    <div>
      <ul>
        <li>Only Windows 11 Pro 26H2 has been checked. Other supported Windows 11 versions and editions have not.</li>
        <li>With preview.3, a browser and the desktop app on a second machine ran every file operation against a sharing machine that had been restarted and locked, including lost requests, cancellation and an interrupted copy.</li>
      </ul>
      <h3>Known problems with the service package</h3>
      <ul>
        <li>On a test virtual machine the service sometimes did not start by itself after a restart. Starting it by hand worked.</li>
        <li>In preview.5, if power is lost during a service upgrade, Windows can go on listing the old version as installed.</li>
        <li><code>fmadmin upgrade</code> fetching the package by itself has not been tried. Upgrading with a downloaded package, <code class="nowrap">fmadmin upgrade --package</code>, has.</li>
      </ul>
    </div>
  </section>

  <section id="updates">
    <h2>Updates and removal</h2>
    <div>
      <p>The tray icon's menu controls updates. The channel starts on <strong>Stable</strong>, and there is no stable release yet: <strong>choose Preview under Update channel</strong> to be offered later builds. Automatic checks are on until you turn them off there. Installing without asking is off unless you allow it.</p>
      <p>The service package is separate. An administrator upgrades it with <code>fmadmin upgrade</code>.</p>
      <p>To remove the per-user app, turn off <em>Start at sign-in</em> and choose <em>Exit</em> in the tray, then uninstall it from Windows' Installed apps, or delete the portable folder. Settings, data and logs stay in <code>%LOCALAPPDATA%\\SubZeroDev\\FileManager</code> until you delete them.</p>
    </div>
  </section>

  <section id="privacy">
    <h2>Privacy and network</h2>
    <div>
      <ul>
        <li>The app has no analytics or crash reporting, and sends no telemetry unless you configure somewhere to send it.</li>
        <li>The tray app asks GitHub for updates when it starts, and when you tell it to. No account or token is sent. GitHub sees what any web request shows, including your IP address. You can turn automatic checks off.</li>
        <li><code>fmadmin upgrade</code> contacts GitHub when an administrator runs it.</li>
        <li>Nothing listens on the network until you set up sharing.</li>
        <li>This page runs no scripts. The downloads are served by GitHub.</li>
      </ul>
    </div>
  </section>
</main>
<footer>SubZeroDev FileManager by <a href="https://subzerodev.com/">SubZeroDev</a></footer>
`;

const title = "SubZeroDev FileManager: a file manager for your own Windows machines";
const description = "A preview Windows 11 file manager for this PC and, from a desktop app or browser, your other machines.";

export default defineLandingPage({
  styles: ["site/page.css"],
  routes: [
    {
      path: "/",
      body,
      metadata: {
        title,
        description,
        canonicalUrl: site,
        openGraph: { title, description, type: "website", url: site, imageUrl: `${site}listing.png`, imageWidth: 1200, imageHeight: 850 },
        icons: [{ rel: "icon", href: "/icon.svg", type: "image/svg+xml" }],
        themeColor: "#f7f4ec",
      },
    },
  ],
});
