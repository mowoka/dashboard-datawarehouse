import { Breadcrumbs, Link, Typography } from '@mui/material'

interface BreadcrumbProps {
  urls: { label: string; path: string }[]
  currentPage: string
}

export function Breadcrumb({ urls, currentPage }: BreadcrumbProps) {
  return (
    <Breadcrumbs aria-label="breadcrumb">
      {urls.map((url, index) => {
        return (
          <Link underline="hover" color="inherit" href={url.path} key={index}>
            {url.label}
          </Link>
        )
      })}
      <Typography sx={{ color: 'text.primary' }}>{currentPage}</Typography>
    </Breadcrumbs>
  )
}
