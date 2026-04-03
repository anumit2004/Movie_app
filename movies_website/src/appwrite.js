import { Client, Databases , ID , Query,Account } from 'appwrite';

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const ENDPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT;

const client  = new Client()
    .setEndpoint(ENDPOINT)
    .setProject(PROJECT_ID);

const databases = new Databases(client);

// connecting account
const account = new Account(client);

export const updateSearchCount = async (searchTerm,movie) =>{
    // 1. using appwrite sdk to search the record 
    try{
        const result = await databases.listDocuments(DATABASE_ID,COLLECTION_ID,[Query.equal('searchTerm',searchTerm)])
        // 2. if record exists update the count by 1
        if(result.documents.length >0){
            const record = result.documents[0];
            await databases.updateDocument(DATABASE_ID,COLLECTION_ID,record.$id,{
                count : record.count + 1
            });
        }
         // 3. if record does not exist create a new record with count 1
        else{
            await databases.createDocument(DATABASE_ID,COLLECTION_ID,ID.unique(),{
                searchTerm,
                count : 1,
                movie_id : movie.id,
                poster_url : `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            });
        }
    }catch(error){
        console.log('Error updating search count:',error);
    }
    
   
}

export const getTrendingMovies = async()=>{
    try{
        const result = await databases.listDocuments(DATABASE_ID,COLLECTION_ID,[
            Query.limit(5),
            Query.orderDesc('count')
        ])
        return result.documents;

    }catch(error){
        console.log('Error fetching trending movies:',error);
    }
} 

export const signupUser = async(name, email, password)=>{
    try{
        const user = await account.create(ID.unique(),email,password,name);
        await account.createEmailPasswordSession(email,password);
        return user;
    }catch(error){
            console.log('Error signing up user:',error);
            throw error;
    }
};

export const loginUser = async(email,password)=>{
    return account.createEmailPasswordSession(email,password);
};

export const logoutUser = async()=>{
    return account.deleteSession('current');
};

export const getCurrentUser = async()=>{
    return account.get();
};




