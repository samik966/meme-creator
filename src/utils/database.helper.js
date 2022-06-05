export const getFiles = () => {
  if (
    'indexedDB' in window &&
    !/iPad|iPhone|iPod/.test(navigator.userAgentData.platform)
  ) {
    const conn = window.indexedDB.open('meme-creator', 1)
    return new Promise((resolve, _reject) => {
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
          const request = objectStore.getAll()
          request.onsuccess = () => {
            resolve(request.result)
          }
        }
      }

      conn.onerror = function (e) {
        console.log('onerror!')
        console.dir(e)
        resolve([])
      }
    })
  } else {
    const files = window.localStorage.getItem('files')
    if (files) {
      resolve(JSON.parse(files))
    } else {
      resolve([])
    }
  }
}

export const addFile = (files, prevFiles = []) => {
  if (
    'indexedDB' in window &&
    !/iPad|iPhone|iPod/.test(navigator.userAgentData.platform)
  ) {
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
        files.forEach((file) => {
          objectStore.add(file)
        })
      }
    }
  } else {
    window.localStorage.setItem(
      'files',
      JSON.stringify([...prevFiles, ...files])
    )
  }
}

export const deleteFile = (id) => {
  if (
    'indexedDB' in window &&
    !/iPad|iPhone|iPod/.test(navigator.userAgentData.platform)
  ) {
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
  if (
    'indexedDB' in window &&
    !/iPad|iPhone|iPod/.test(navigator.userAgentData.platform)
  ) {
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
