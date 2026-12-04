// Wide tables scroll sideways on small screens. The scroll container is focusable and
// labelled so keyboard users can scroll it too (WCAG 2.1.1).
const TableWrapper = ({ children }) => {
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className="w-full overflow-x-auto" role="region" aria-label="Table" tabIndex={0}>
      <table>{children}</table>
    </div>
  )
}

export default TableWrapper
