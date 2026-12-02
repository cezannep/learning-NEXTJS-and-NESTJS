export const instant = false

import Link from 'next/link'
import { connection } from 'next/server';
import { Suspense } from 'react';

function randoms(num: number) {
  return Math.floor(Math.random() * num);
}

const page = async () => {
  await connection()

  const num = randoms(2)

  if (num === 1) throw new Error("unexpected error had pt happened")

  return (
    <div><ul>
      <Suspense fallback={<p>loading</p>} >
        <li><Link href={"/deff/100?pablo=998857734873"}>xssdsdsddssdfdsdsfs</Link></li>
      </Suspense>
    </ul></div>
  )
}

export default page