import { query } from '@/data/mysite-db/query'

type MediaType = 'text' | 'video'

type Media = {
  title: string
  edition: string
  year: string
  type: MediaType
}

export const addMedia = async (media: Media) => {
  const queryString = `insert into media(title, edition, year, type) values('${media.title}', '${media.edition}', '${media.year}', '${media.type}');`
  const res = await query(queryString)
  console.log({ res })
}

export const getByTitle = async (title: string): Promise<Media[]> => {
  const queryString = `select * from media where title like '%${title}%;`
  const res = await query(queryString)
  return res as Media[]
}
