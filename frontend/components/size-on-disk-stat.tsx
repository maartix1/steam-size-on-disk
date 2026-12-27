import {
  EAppType,
  findModuleDetailsByExport,
  findModuleExport,
  playSectionClasses,
} from "millennium";
import type { AppSize } from "../app-sizes";
import { openAppFolder } from "../open-app-folder";
import { getSetting } from "../settings";


/** Whether a function's source has `text` as a string literal, as minifiers quote with `"`, `'` or a backtick. */
const hasString = (source: string, text: string) => new RegExp("[\"'`]" + text + "[\"'`]").test(source);

// Older Steam builds inline the "Tera" prefix, newer ones move it into a helper
export const formatBytes: (bytes: number, decimals: number) => string =
  findModuleExport((e) => {
    const s = e?.toString?.();
    return s && hasString(s, "bytes") && hasString(s, "_PerSecond");
  }) ?? findModuleExport((e) => e?.toString?.() && hasString(e.toString(), "Tera"));
const localize = findModuleExport((e) =>
  e?.toString?.()?.match(/\.LocalizeString\([a-zA-Z_$][\w$]*\)/),
);
const Tooltip = findModuleDetailsByExport((m) => {
  const s = m?.toString?.();
  return (
    s?.includes("divProps") &&
    s.includes("tooltipProps") &&
    s.includes("toolTipContent") &&
    s.includes("tool-tip-source")
  );
})?.[1];
const getNavigator = findModuleExport((e) =>
  e?.toString?.()?.includes("No global navigator context found!"),
);

// Steam keys its app type strings by the EAppType value in hex, DLC's being _20
const APPLICATION_LABEL = `#AppType_Singular_${EAppType.Application.toString(16)}`;

/** One line of the tooltip's breakdown, left out when it's zero. */
function SizeBreakdownLine({ label, bytes }: { label: string; bytes: number }) {
  if (bytes <= 0) return null;
  return (
    <>
      <br />
      {localize(label)}: {formatBytes(bytes, 2)}
    </>
  );
}

export function SizeOnDiskStat({ size }: { size: AppSize }) {
  const { appId, totalSize, dlcSize, workshopSize, shaderSize } = size;

  // The only "Size on Disk" translation is for sorting, which only reads right in
  // English, so other languages get the plainer "Size" instead
  const sizeOnDiskLabel = localize("#Library_SortBySizeOnDisk");
  // Steam's plain string localiser and its React one both match the finder, so the
  // label is either the string itself or a fragment holding it
  const sizeOnDiskText =
    typeof sizeOnDiskLabel === "string" ? sizeOnDiskLabel : sizeOnDiskLabel?.props?.children;
  const label =
    sizeOnDiskText === "Size on Disk" ? sizeOnDiskLabel : localize("#ContentManagement_AppSize");
  const total = formatBytes(totalSize, 2);
  const navigator = getNavigator();

  const toolTipContent = (
    <>
      {localize(
        "#AppProperties_LocalFilesSizeOnDrive",
        total,
        // Non-Steam apps have no install folder to name, so their own folder
        // path is all there is to point at
        size.folderLabel && size.driveName
          ? `${size.folderLabel} (${size.driveName})`
          : size.folderPath,
      )}
      <br />
      <span style={{ textTransform: "capitalize" }}>{localize(APPLICATION_LABEL)}</span>:{" "}
      {formatBytes(totalSize - dlcSize - workshopSize - shaderSize, 2)}
      <SizeBreakdownLine label="#ContentManagement_UsedByDLC" bytes={dlcSize} />
      <SizeBreakdownLine label="#ContentManagement_UsedByWorkshop" bytes={workshopSize} />
      <SizeBreakdownLine label="#ContentManagement_UsedByShaders" bytes={shaderSize} />
    </>
  );

  return (
    <Tooltip toolTipContent={toolTipContent}>
      <div
        onClick={async () => {
          // Falls back to the properties when the folder can't be worked out
          if (getSetting("openFolderOnClick", false) && (await openAppFolder(size))) return;
          navigator?.AppProperties(appId, "localfiles");
        }}
        className={`${playSectionClasses.GameStat} ${playSectionClasses.LastPlayed} Panel`}
        style={{ cursor: "pointer" }}
      >
        <div className={`${playSectionClasses.GameStatIcon} ${playSectionClasses.PlaytimeIcon}`}>
          <svg
            viewBox="0 0 256 256"
            width="24"
            height="24"
            role="img"
            aria-label="Size on disk"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="256" height="256" fill="#000" />
            <path
              fill="#fff"
              d="M60 46h136c8 0 14 6 16 14l22 136c2 11-6 18-17 18H39c-11 0-19-7-17-18L44 60c2-8 8-14 16-14Zm1 12L40 194c-1 5 1 8 6 8h164c5 0 7-3 6-8L195 58H61Z"
            />
            <path
              fill="#fff"
              d="M61 46h134c8 0 14 6 16 14l22 136c2 11-6 18-17 18H40c-11 0-19-7-17-18L45 60c2-8 8-14 16-14Z"
            />
            <path
              fill="#000"
              d="M61 58 40 194c-1 5 1 8 6 8h164c5 0 7-3 6-8L195 58c-1-3-3-4-6-4H67c-3 0-5 1-6 4Z"
            />
            <circle cx="128" cy="111" r="58" fill="#fff" />
            <circle cx="128" cy="111" r="52" fill="#000" />
            <circle cx="128" cy="107" r="21" fill="#fff" />
            <circle cx="128" cy="107" r="10" fill="#000" />
            <path d="M137 128 103 154l-9 13 13 9 13-9 42-38Z" fill="#fff" />
            <circle cx="104" cy="165" r="16" fill="#fff" />
            <circle cx="104" cy="165" r="9" fill="#000" />
            <circle cx="77" cy="60" r="7" fill="#000" />
            <circle cx="179" cy="60" r="7" fill="#000" />
            <circle cx="56" cy="171" r="7" fill="#000" />
            <circle cx="199" cy="171" r="7" fill="#000" />
            <path d="M40 186h176v12H40z" fill="#fff" />
            <path d="M44 190h168v10H44z" fill="#000" />
            <rect x="172" y="193" width="24" height="6" rx="3" fill="#fff" />
          </svg>
        </div>
        <div className={playSectionClasses.GameStatRight}>
          <div className={playSectionClasses.PlayBarLabel}>{label}</div>
          <div
            className={`${playSectionClasses.PlayBarDetailLabel} ${playSectionClasses.LastPlayedInfo}`}
          >
            {total}
          </div>
        </div>
      </div>
    </Tooltip>
  );
}
