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
const SIZE_ICON_DATA_URI = "data:image/webp;base64,UklGRvIOAABXRUJQVlA4WAoAAAAgAAAA/wAA/wAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggBA0AAPBFAJ0BKgABAAE+bTKVSKQioiEikNs4gA2JaW7reTMYzs63/1l/uHZx/X/y1/qfa3eNPb7OOfYP8V/Tvxr+fH7x3w8AL8X/lH+B/MPgCgAflP9T/6ng8/0/oL9cfYC/UX/feuPew0Av51/X/9v/gvzI+Oj/d/0v+b/c72s/nv+U/9X+Y+Av+Yf1z/ketz7Hv3I9kH9rSdoiCQXcIcGxKiDsapW0RBILuED/pDxHAVZuV5uHJ6kCrg4sssiAoQXOd7Un/e+ngxgEkuLqU2hfqKoNH1cI52JIUX81mXVUcaLldyGBpUbwHd9Qzx0tm3iOi7jY2gXOSs0RBGt1+DXf8wFINi+5/8bNigZ3FFsvYoCOuRMjMPUcnA1OUvJd19WiTv3uNz1y9daF6eDplGMgaPbeJTptFn9On8IQ2s9GfmwFG0v6FKGgA7IJj1DeFpjfgWx3K2wkNHmW9BOXnoG6uh5PQYrm8/rozF/3dUZ/v4nNC6ely9LHI645Zd+e3kf5OC9KiFNtAWc7TO5/oEBSOhozp3vLmPeoq2/N6Sg1bDfun39eVKegv/6A+WtCmH0oVLNboAMr/iILYJfGgWr+EFUNd6i5w1hoCT+g2jgtqBfjU03QPanNhg3H8nE1T4iigRRFFAFXrv2KkN8C0QI/ovX+w+yEFRCOq1/qnAC0dg1YCD5eODSmLLSFGGaIZAnzVzg06RKXGgyeGmKFbkxkB2Ykc/GJwKQoDAu4TKgXcIcGxKiDsapWeAAA/v9D/AFAdFRR+dSZuk8YQ35byzmvoh9TJlbNH+NNha3MbbCF9P4X78Oh+gLwpkooyDPanBf+y+pXyL7ij0S1smp6aEmR+Gcpzh1QZdLm0nrZGCa6M7+8bSO9fyT488MHnyS5s6xACDoPNJPTPj+o2B0sPgXS7nsV12JgxUf4iRR9fewTbtBqWFy3P06v07z8JdLyEZ7c1NTX4K7jUhrcXRbtQTAIrZargFdpHRjPdS4hmkITGkBbhLKossmWJgVoBzHw8NRqMxBm+h9tXQeLJzOlzKJRPw5DO1udoC9+J9W4JiNNWrANpMKUuiPUw7agEaBNYjBmaOWycRU4sApfN1lf0r+XASctwj/W5/hww3UeWNaiCZHYjC6gHbRrg4EMFWCR4fIA3Ir9IAWiel7VhIaYVnx56Qy86eBB6mQcJnwBrWMIGdIXI4IchWFtTZnxgcV/jq4WaJVu2c2SaEqua3LoJAkBwMgC8k8yRcSj1Sv2HiPXIBfmArEbR9RhH9ou0JejBqpzoC+jw1kjBD5svbCDmnLPVfd772i90/fOJMVJHtCAYp8iHnelETti5SMNwbyhhx5THk6/EbLxV1VloPgXK7cQvKrvywplACARU6ZmZwKA+/wfdXvw6e6pPfNM+N6WCqp9KU8yL7Ipp7J5jQ9H0StIBVRsZaL4mRUeBcHXtE07J+F+4AdT/jbBGhJOA4lm1T678kxHw7fLSBSlNATz5YY/IoN1iUHLF13PbeS1dQ93XRhSC1BEHHCE58/unJDPmjE08z7ht6WeXeyNMPL5Oo4lcpuTG+z9Xm94o8dD0oGn+DYBKBj66SeUtyCgDrvzR2B0q/oY2FXPsZWK0xFEln9NIMo8F9OS6RR4aLGx0ByR0k4FhA6/xGjg978vGsSRcSNvvYJJzsA8VTXAEG1e9ROBZUa5ioGVjebTF0AWxi+jDG/8pifUBmjLhc6NeKWJBIsPFCxthSyBp2R+XQLFu/XDYbLuYjNsHF24GFg79nnmTjIixJMMXH3+fcG7daOpR5qloOQnG9aIhJBxn0VNVBXAoVtxvvGqOVhYgEjk3kldpMVt+AVB2OoG3rAANhkYrgi1QPVLrkJroVHjrmMC7AS8Upu2S/sMLnokI8PJzwtiXQsjjsr7SUgL0fB3OVmAUvm6eNxGCO5BHQdqJ/mZTMjYGXtHM0BikgW2ADNLgCd0+OnhcaaVYyqHd5VqNm1wUr4Rsl7YeZ4gjRhZnfLVu5/zHGazcSKfCymcRXtChaNuMrqIOC1QmUS7wN+XoGyh7NTivmJiR5Jo1CL+YriRrJJs4mAOm5IZw+BS7nz+IDgcrPGd8h3gtDEBeBth5+E536w26XN5N6B+AWoGjozuH0iwtGgdekL7OHodLldm6edvI7Oamsw0P2kS+zPQgAv/LRhr2WgnYyaMJd/Z07HLnrjtfDSJCFc02GkoCqKWNYDj2L7Y3LhHJ9h0iU030kzPqiEox/EoVLotttWlaIn/+zFK59x1OCNlgx2UJ2O/Qztos+wydqNcvOCgiy0d6CFDzK9lJVxvvTYHg6sq55GMcCHjn89e8kz5R6a0jc0A5/4p3ib+XkhjgsqQdUwRRKbfwAM4uwn2N/v7zPVYfsgamB9ujklJRGj4RxlZN07un+X3MWPm5hear8HXp0MFZ4KeP+t62w4lc2QAShMeKF2CWKyUWXPVHxNS30XsjQJL/yxX/rEWsXgIN03kxZcrtyeUYWYmXdLFRJbCXKhnCQKnO5jdzhjWN0/Fymmsjj9SZSIToEXKfDAvIBnGYniMOI2p74yHE/76heHS+0PaqfbU4AD4w9SF0AfsOF5AS2MXwD8kFcatUYJaGhkHoddnMDfvQ5dZUdJLzu9jsOfTCjjypRYMppOClVB930THAom3K+n4C4kKVI/mmi1u1uhC64N91gybWPwQARjM0/kSdTckRJMiLN4sTPAEpULQp1hHJLQJ7SVCj7ElPPcJFF6D+LltwnWk8ZZEhsrNVwmP69UohhEVTNZkPn2aaqW/3PWhIKFy282pZDm+xPXOLKh1+NW/HMNsantj7sWs1uI7nEL1AZ81lFHN/Psn/2/mCkBWzhKWM0h+qKGsgEH/iGMSrceu821Mbm+xYOLW3hPfSMuAvPhUNIfN/pZRv3OQUUzPejrGPXKY6H4B7OoOna4xX7cgzSOMxvgW9lT3vC3Lg7QVfkZDJot7YBDLqfW5OEZzO3Gpesa2V3Gb3bjaJBHln4GMBZChETvePVhj1LfWRjS+SJJyXel0JNtGaRzLX98aSva378K6aYZCoINnRLgh0EBfIiJIhqu3UeAh7bTU7sCHGFJUaoDRYJ43j8r3Xk16LrToKyBWt6WDSlbJ7bG9RS1W+DlqzP3DKTSIwvwPk04GNTSS2PTX0FNMVsLxLayjnJ1RmODfjnvwWOHyMRBjKZXq7TTTSTA+ha0BncBvHuB/HOv4h7PupevBJ6R5dQ+/jdptqT3jQxuE5Edw8I4NA20oKz2tGsb5nVZaFoy3/x/uWtf9gfnX6aGWkZo7QexiAMKFIKFqiycAsPZdjUgQqUAAUMp+beqRji5RXiZRHw5Ff1DLxr93mTk5fsCFKIyvPrc9Bm0MKDDkR0ZR3+bc3uJT4D2pqw1FIBGyjGLP1mz3aK4LXpTCNuH/yGblGXXWI2mEISP4I5Y6F2Mc41O8HsBNTgHLB0lfUua3PV8cIu83TI1qFKrf90M5dlKV0/ei0D262ool1EkwrMV6WbANdpdoNoezCZWqDaXBvvFbHJLU4OmJZEoh0deyBUUlcp5Bod8v18ICQ32nk2gV/g9IyXn3ltuROQyXzIHryFk8hHc9+5m2YI9BB4dsOgZ9XaxDksIXb3GuTcPN6HGXq45jGdOzJ/ThsUzXaNLdqNq+abR83SICPp5TK1reLMqvxTeCcWueA2znNoQ3YFXxjMCfziRsCL4d7Z1PrAkJ37u9Kvxljr+98AA5zyYjH+H39WnosTuzIhA1Iu4jMcRAaoCK1RzSlNu9F8jsX1udQtGm4DqCKyq9LXCPofjlAIGmZvlFnuetirqRMCTmSFOB5HH+i29GRz+FvKq51rMymm9zsBG7wJu+YT7A3Bb0T+HFSK7xCi70lH1IphXCoCUeIjTqpqn8GZYjAMvZsOci0s52Ia7soTJxM8pw95r7oJG/iCPsP2g/ttE6uiNj8p6ZBLg69+LLCiiG766P8sJPf4JRfiCIqnicA+reCl/+ko6exNQBDtyzkAHe6aC2NUJWuyP05ACTkD8wM2yNWT8pq5REIGCxrbfBto3nHUxmLC+KZWGaNWvcVCvAkApSp1SsxYAPldUxoQBdzZD6Dq6CPeUiqnJI40xCI7C1Lnph7/hIqKWuSLd7HRA+THKiTtHZOds+Sr7KAUMa5yxjdairwM7ZxdaY4iPCqR3hmCSqFQLhh1Caq/2PFPwsGv1AamWnOxIxO20racf+HRpTgcLPufb4SeMPqRVo8ikvshakpAM65ufsLe+flZJBdxGZrLMd3INrHPsYckTQYnV0YtuV/3G82e+VU/Og9VJKuC6VD/hPI+dvsLXDRBchQJMGRmULd1210ksfXmCMwTlbQb4kFJ2N/FLe24L2kplV9PLa7YC6y6cTmQhOvVW4lTBxY54fAANjJyuZwfBvPAKUZeQITqp/Lx7SFmx+9W4AAAAA";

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
          <img
            src={SIZE_ICON_DATA_URI}
            alt=""
            style={{ width: "24px", height: "24px", objectFit: "contain" }}
          />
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
