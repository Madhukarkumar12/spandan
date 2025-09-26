import EditArticlePage from '@/components/articles/edit-article-page'
import { prisma } from '@/lib/prisma'
import React from 'react'

type EditarticleParams = {
    params:Promise<{id:string}>
}

const page : React.FC<EditarticleParams> = async({params}) => {
const id = (await params).id;
const article = await prisma.articles.findUnique({
    where: { id }
});
console.log("Article for edit:", article);

if (!article) {
    return <h1>Article not found for this {id}</h1>
}
return (
    <div>
        <EditArticlePage article={article} />
    </div>
)
}

export default page