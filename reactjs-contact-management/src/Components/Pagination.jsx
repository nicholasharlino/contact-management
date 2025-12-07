export default function Pagination({
  onClick,
  value,
  style,
  valueName,
  keyValue,
}) {
  return (
    <>
      <a
        onClick={() => onClick(value)}
        key={keyValue}
        href="#"
        className={style}
      >
        {valueName}
      </a>
    </>
  );
}
