export function urlArrToFile(urlArr, name, mimeType = 'image/png') {
  return Promise.all(
    urlArr.map(async (url, index) => {
      const [filename, extension] = name.split('.')
      const newFilename = `${filename}_${index}.${extension}`
      const res = await fetch(url)
      const buffer = await res.arrayBuffer()
      return new File([buffer], newFilename, { type: mimeType })
    })
  )
}

// return (fetch(url)
//       .then(function(res){return res.arrayBuffer();})
//       .then(function(buf){return new File([buf], filename,{type:mimeType});})
//   );