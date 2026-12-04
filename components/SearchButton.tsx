import { AlgoliaButton } from 'pliny/search/AlgoliaButton'
import { KBarButton } from 'pliny/search/KBarButton'
import { Search } from 'lucide-react'
import siteMetadata from '@/data/siteMetadata'

const SearchButton = () => {
  if (
    siteMetadata.search &&
    (siteMetadata.search.provider === 'algolia' || siteMetadata.search.provider === 'kbar')
  ) {
    const SearchButtonWrapper =
      siteMetadata.search.provider === 'algolia' ? AlgoliaButton : KBarButton

    return (
      <SearchButtonWrapper
        aria-label="Search"
        className="text-muted hover:text-fg hover:bg-surface rounded-control inline-flex h-9 w-9 items-center justify-center transition-colors"
      >
        <Search className="h-5 w-5" aria-hidden="true" />
      </SearchButtonWrapper>
    )
  }
}

export default SearchButton
