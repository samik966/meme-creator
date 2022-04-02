import { createContext, useMemo, useState, useContext } from 'react'

const AppContext = createContext()
export const AppContextProvider = ({ children }) => {
  const [template, setTemplate] = useState('one')
  const [file, setFile] = useState(null)
  const [files, setFiles] = useState([])
  const [cropFile, setCropFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [tool, setTool] = useState()
  const [edit, setEdit] = useState(false)

  const handleEditSave = (params, cb) => {
    cb(params)
  }
  const handleEditReset = () => {
    cb(params)
  }
  const values = useMemo(() => {
    return { template, setTemplate, files, setFiles, preview, setPreview, file, setFile, tool, setTool, cropFile, setCropFile, edit, setEdit, handleEditSave, handleEditReset }
  }, [template, setTemplate, files, setFiles, preview, setPreview, file, setFile, tool, setTool, cropFile, setCropFile, edit, setEdit, handleEditSave, handleEditReset])
  return (
    <AppContext.Provider value={values}>
      {children}
    </AppContext.Provider>

  )
}


export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('You need to wrap with AppContextProvider.')
  }
  return context
}