import {
  EAppType,
  findModuleDetailsByExport,
  findModuleExport,
  playSectionClasses,
} from "millennium";
import type { AppSize } from "../app-sizes";
import { openAppFolder } from "../open-app-folder";
import { getSetting } from "../settings";

// Replace the placeholder after "base64," with the image's Base64 data.
const SIZE_ICON_DATA_URI = "data:image/jpeg;base64,data:image/jpeg;base64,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";

/** Whether a function's source has \`text\` as a string literal, as minifiers quote with \`"\`, \`'\` or a backtick. */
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
const APPLICATION_LABEL = \`#AppType_Singular_\${EAppType.Application.toString(16)}\`;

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
          ? \`\${size.folderLabel} (\${size.driveName})\`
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
        className={\`\${playSectionClasses.GameStat} \${playSectionClasses.LastPlayed} Panel\`}
        style={{ cursor: "pointer" }}
      >
        <div className={\`\${playSectionClasses.GameStatIcon} \${playSectionClasses.PlaytimeIcon}\`}>
          <img
            src={SIZE_ICON_DATA_URI}
            alt=""
            style={{ width: "24px", height: "24px", objectFit: "contain" }}
          />
        </div>
        <div className={playSectionClasses.GameStatRight}>
          <div className={playSectionClasses.PlayBarLabel}>{label}</div>
          <div
            className={\`\${playSectionClasses.PlayBarDetailLabel} \${playSectionClasses.LastPlayedInfo}\`}
          >
            {total}
          </div>
        </div>
      </div>
    </Tooltip>
  );
}
