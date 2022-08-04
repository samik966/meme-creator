const isDBSupported = 'indexedDB' in window &&
!/iPad|iPhone|iPod/.test(navigator.userAgentData?.platform)

const connect = (cb) => {
  const conn = window.indexedDB.open('meme-creator', 1)
  conn.onupgradeneeded = (event) => {
    const db = event.target.result
    if (!db.objectStoreNames.contains('files')) {
      db.createObjectStore('files', { keyPath: 'id' })
    }
  }
  conn.onsuccess = (event) => {
    const db = event.target.result
    if (db.objectStoreNames.contains('files')) {
      const transaction = db.transaction(['files'], 'readwrite')
      const objectStore = transaction.objectStore('files')
      cb(objectStore)
    }
  }

  return conn
}
export const getFiles = () => {
  if (isDBSupported) {
    return new Promise((resolve, _reject) => {
      const conn = connect((store) => {
        const request = store.getAll()
        request.onsuccess = () => {
          resolve(request.result)
        }
      })
      conn.onerror = function (e) {
        console.log('onerror!')
        console.dir(e)
        resolve([])
      }
    })
  } else {
    const files = window.localStorage.getItem('files')
    if (files) {
      return JSON.parse(files)
    } else {
      return []
    }
  }
}

export const addFile = (files, prevFiles = []) => {
  if (isDBSupported) {

    connect((store) => {
      files.forEach((file) => {
        store.add(file)
      })
    })
  } else {
    window.localStorage.setItem(
      'files',
      JSON.stringify([...prevFiles, ...files])
    )
  }
}

export const deleteFile = (id) => {
    if (isDBSupported) {
    window.indexedDB.open('meme-creator', 1).onsuccess = (event) => {
      const db = event.target.result
      if (db.objectStoreNames.contains('files')) {
        const transaction = db.transaction(['files'], 'readwrite')
        const objectStore = transaction.objectStore('files')
        objectStore.delete(id)
      }
    }
  } else {
    const files = JSON.parse(window.localStorage.getItem('files'))
    const newFiles = files.filter((file) => file.id !== id)
    window.localStorage.setItem('files', JSON.stringify(newFiles))
  }
}

export const updateFiles = (files) => {
    if (isDBSupported) {
    window.indexedDB.open('meme-creator', 1).onsuccess = (event) => {
      const db = event.target.result
      if (db.objectStoreNames.contains('files')) {
        const transaction = db.transaction(['files'], 'readwrite')
        const objectStore = transaction.objectStore('files')
        files.forEach((file) => {
          objectStore.put(file)
        })
      }
    }
  } else {
    window.localStorage.setItem('files', JSON.stringify(files))
  }
}

export const deleteDB = () => {
  if (isDBSupported) {
    window.indexedDB.deleteDatabase('meme-creator')
  }
}
