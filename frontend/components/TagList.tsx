/** Props of {@link TagList}. */
export type TagListProps = {
  /** Texts of the labels. */
  items: string[];
};

/**
 * List of grey labels, used for the equipments and categories of a property.
 *
 * @example
 * <TagList items={["Wi-fi", "Frigo", "Micro-Ondes"]} />
 */
export default function TagList({ items }: TagListProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="min-w-[100px] rounded-[5px] bg-grey-light px-4 py-2 text-center text-xs leading-[17px] text-grey-dark"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
