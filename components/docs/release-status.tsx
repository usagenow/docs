import { distributionChannels, release } from "@/lib/release";

/** Distribution channels, marked by what actually exists today. Reads `lib/release.ts`. */
export function DistributionChannels() {
  return (
    <ul className="channel-list">
      {distributionChannels.map((channel) => (
        <li key={channel.id}>
          <span>{channel.name}</span>
          <span className="badge" data-variant={channel.available ? "available" : "planned"}>
            {channel.available ? "Available" : "Planned"}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function DownloadChecksum() {
  return (
    <p>
      SHA-256 for <strong>UsageNow-{release.version}.dmg</strong>
      <br />
      <code style={{ overflowWrap: "anywhere", whiteSpace: "normal" }}>{release.sha256}</code>
    </p>
  );
}

export function Requirements() {
  return (
    <ul>
      <li>{release.minimumMacOS} or later</li>
      <li>At least one supported local tool or provider account to track</li>
    </ul>
  );
}
