import { useState, useMemo } from "react";
 
function useSearch(users) {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("default");
 
    const filteredUsers = 
    
        users
            .filter((user) =>
                user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .sort((a, b) => {
                if (sortOrder === "A-Z") {
                    return a.name.localeCompare(b.name);
                }
 
                if (sortOrder === "Z-A") {
                    return b.name.localeCompare(a.name);
                }
 
                return 0;
            });
 
   
 
    return {
        searchTerm,
        setSearchTerm,
        filteredUsers,
        sortOrder,
        setSortOrder
    };
}
 
export default useSearch;

