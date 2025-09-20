
import { createContext, useContext, useState, useEffect } from "react";

type User = {
  email: string;
  password: string;
  role: "user" | "admin";
  purchasedCategories: string[];
};

type CategoryRequest = {
  userEmail: string;
  category: string;
  status: "pending" | "approved";
};

type AuthContextType = {
  currentUser: User | null;
  users: User[];
  requests: CategoryRequest[];
  login: (email: string, password: string) => boolean;
  signup: (
    email: string,
    password: string,
    role?: "user" | "admin"
  ) => { success: boolean; message: string };
  logout: () => void;
  toggleCategory: (category: string, userEmail?: string) => void;
  sendCategoryRequest: (category: string) => void;
  approveRequest: (userEmail: string, category: string) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  //  Load from localStorage
  const [users, setUsers] = useState<User[]>(() => {
    const storedUsers = localStorage.getItem("users");
    return storedUsers ? JSON.parse(storedUsers) : [];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const storedCurrentUser = localStorage.getItem("currentUser");
    return storedCurrentUser ? JSON.parse(storedCurrentUser) : null;
  });

  const [requests, setRequests] = useState<CategoryRequest[]>(() => {
    const storedRequests = localStorage.getItem("requests");
    return storedRequests ? JSON.parse(storedRequests) : [];
  });

  //  Sync with localStorage
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("requests", JSON.stringify(requests));
  }, [requests]);

  //  Login function with dummy data
  const login = (email: string, password: string) => {
    // 🔹 Dummy credentials
    const dummyUsers: User[] = [
      { email: "admin@example.com", password: "123456", role: "admin", purchasedCategories: [] },
      { email: "user1@example.com", password: "password1", role: "user", purchasedCategories: [] },
    ];

    //  Pehle dummy users check karo
    const dummyUser = dummyUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (dummyUser) {
      setCurrentUser(dummyUser);
      return true;
    }

    //  Agar dummy se match nahi mila to localStorage users check karo
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }

    return false;
  };

  //  Signup function
  const signup = (
    email: string,
    password: string,
    role: "user" | "admin" = "user"
  ): { success: boolean; message: string } => {
    const userExists = users.some((u) => u.email === email);
    if (userExists) {
      return { success: false, message: "❌ This email is already registered!" };
    }

    const newUser: User = { email, password, role, purchasedCategories: [] };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, message: " Account created successfully!" };
  };

  //  Logout
  const logout = () => {
    setCurrentUser(null);
  };

  // Toggle Category
  const toggleCategory = (category: string, userEmail?: string) => {
    setUsers((prevUsers) =>
      prevUsers.map((u) => {
        if (userEmail) {
          if (u.email === userEmail) {
            return u.purchasedCategories.includes(category)
              ? {
                  ...u,
                  purchasedCategories: u.purchasedCategories.filter((c) => c !== category),
                }
              : {
                  ...u,
                  purchasedCategories: [...u.purchasedCategories, category],
                };
          }
          return u;
        } else if (u.email === currentUser?.email) {
          return u.purchasedCategories.includes(category)
            ? {
                ...u,
                purchasedCategories: u.purchasedCategories.filter((c) => c !== category),
              }
            : {
                ...u,
                purchasedCategories: [...u.purchasedCategories, category],
              };
        }
        return u;
      })
    );

    if (!userEmail && currentUser) {
      const updatedUser = {
        ...currentUser,
        purchasedCategories: currentUser.purchasedCategories.includes(category)
          ? currentUser.purchasedCategories.filter((c) => c !== category)
          : [...currentUser.purchasedCategories, category],
      };
      setCurrentUser(updatedUser);
    }
  };

  //  Send request
  const sendCategoryRequest = (category: string) => {
    if (!currentUser) return;
    const exists = requests.some(
      (r) =>
        r.userEmail === currentUser.email &&
        r.category === category &&
        r.status === "pending"
    );
    if (exists) return;
    setRequests((prev) => [
      ...prev,
      { userEmail: currentUser.email, category, status: "pending" },
    ]);
    alert(` Request sent to admin for ${category}`);
  };

  //  Approve request
  const approveRequest = (userEmail: string, category: string) => {
    toggleCategory(category, userEmail);
    setRequests((prev) =>
      prev.map((r) =>
        r.userEmail === userEmail && r.category === category
          ? { ...r, status: "approved" }
          : r
      )
    );
    alert(` Request approved for ${userEmail}`);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        requests,
        login,
        signup,
        logout,
        toggleCategory,
        sendCategoryRequest,
        approveRequest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
