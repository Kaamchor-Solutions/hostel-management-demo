"use client"
import { createContext, useContext, useState, ReactNode } from "react"
export type Role = "College Admin" | "Warden" | "PG Owner" | "Student"
const RoleContext = createContext<{role: Role, setRole: (r: Role)=>void}>({role:"College Admin", setRole:()=>{}})
export function RoleProvider({children}:{children:ReactNode}){
  const [role,setRole]=useState<Role>("College Admin")
  return <RoleContext.Provider value={{role,setRole}}>{children}</RoleContext.Provider>
}
export const useRole=()=>useContext(RoleContext)
