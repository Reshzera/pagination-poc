import { useMemo } from 'react'

type PaginationProps = {
  currentPage: number
  totalPages: number
  loading: boolean
  onPageChange: (page: number) => void
}

const MAX_PAGE_BUTTONS = 5

function getPageRange(current: number, total: number) {
  const half = Math.floor(MAX_PAGE_BUTTONS / 2)
  const start = Math.max(1, Math.min(current - half, total - MAX_PAGE_BUTTONS + 1))
  const end = Math.min(total, start + MAX_PAGE_BUTTONS - 1)

  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

function Pagination({ currentPage, totalPages, loading, onPageChange }: PaginationProps) {
  const pageButtons = useMemo(
    () => getPageRange(currentPage, totalPages),
    [currentPage, totalPages],
  )

  return (
    <nav className="pagination" aria-label="Paginacao">
      <button
        className="pagination__button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1 || loading}
      >
        Anterior
      </button>

      <div className="pagination__pages">
        {pageButtons.map((pageNumber) => (
          <button
            key={pageNumber}
            className={
              pageNumber === currentPage
                ? 'pagination__page pagination__page--active'
                : 'pagination__page'
            }
            onClick={() => onPageChange(pageNumber)}
            disabled={loading}
          >
            {pageNumber}
          </button>
        ))}
      </div>

      <button
        className="pagination__button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages || loading}
      >
        Proxima
      </button>
    </nav>
  )
}

export default Pagination
