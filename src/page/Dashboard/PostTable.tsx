import { useEffect, useState } from "react";
import type { Post, TableData, User } from "../../types";
import useDebounce from "../../hooks/useDebounce";
import InputField from "../../components/InputField";
import SelectDropdown from "../../components/SelectDropdown";
import style from "./style.module.scss";
import Button from "../../components/Button";
import Card from "../../components/Card";
import { Loader, RefreshCcwIcon } from "lucide-react";

const PostTable = () => {
  const userURL = "https://jsonplaceholder.typicode.com/users";
  const postURL = "https://jsonplaceholder.typicode.com/posts";

  const [tableData, setTableData] = useState<{
    isLoading: boolean;
    data: TableData[];
    isError?: boolean;
  }>({
    isLoading: true,
    data: [],
    isError: false,
  });

  const [userData, setUserData] = useState<User[]>([]);
  const [search, setSearch] = useState<string>("");
  const debouncedSearch = useDebounce(search);
  const [selectedUser, setSelectedUser] = useState<number>(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 6;

  const fetchTableData = async () => {
    try {
      setHasMore(true);
      setTableData({ isLoading: true, data: [], isError: false });
      const users = await fetch(userURL);
      const posts = await fetch(
        `${postURL}?_page=${page}&_limit=${limit}${
          selectedUser ? `&userId=${selectedUser}` : ""
        }`
      );
      const usersData = await users.json();
      const postsData = await posts.json();
      if (postsData.length < limit) {
        setHasMore(false);
      }
      setUserData(usersData);
      const data: TableData[] = postsData.map((post: Post) => {
        const user = usersData.find((user: User) => post.userId === user.id);
        return {
          ...post,
          name: user.name,
          username: user.username,
          email: user.email,
        };
      });

      const filterSearch = data.filter((item: TableData) => {
        return (
          item.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          item.body.toLowerCase().includes(debouncedSearch.toLowerCase())
        );
      });
      setTableData({ isLoading: false, data: filterSearch });
    } catch (error) {
      setTableData({ isLoading: false, data: [], isError: true });
      console.error("Error fetching data:", error);
    }
  };

  const tableHeader = [
    {
      title: "Id",
    },
    {
      title: "Title",
    },
    {
      title: "Body",
    },
    {
      title: "Name",
    },
    {
      title: "Username",
    },
    {
      title: "Email",
    },
  ];

  useEffect(() => {
    fetchTableData();
  }, [page, selectedUser, debouncedSearch]);

  const selectDropdownOptions = userData.map((user) => ({
    value: user.id,
    label: user.name,
  }));

  if (tableData.isError) {
    return (
      <Card className={style.errorWrapper}>
        <h3>Something went wrong! Please Refresh the page</h3>
        <RefreshCcwIcon
          onClick={() => window.location.reload()}
          style={{ cursor: "pointer" }}
        />
      </Card>
    );
  }

  return (
    <div className={style.container}>
      <Card className={style.filterContainer}>
        <h3>Filters</h3>
        <div>
          <h5>Filter by User</h5>
          <SelectDropdown
            options={selectDropdownOptions}
            placeholder="Select Name"
            onChange={(e) => setSelectedUser(parseInt(e.target.value))}
          />
        </div>
        <div>
          <h5>Search Posts</h5>
          <InputField
            placeholder="Search by Title or body"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </Card>
      <div className={style.tableWrapper}>
        {tableData.isLoading ? (
          <Card className={style.loaderWrapper}>
            <Loader className={style.loader} />
          </Card>
        ) : (
          <div className={style.tableContainer}>
            <table className={style.table}>
              <thead className={style.thead}>
                <tr>
                  {tableHeader.map((item) => (
                    <th key={item.title}>{item.title}</th>
                  ))}
                </tr>
              </thead>
              <tbody className={style.tbody}>
                {tableData.data.map((item: TableData) => (
                  <tr key={item.title} className={style.row}>
                    <td>{item.id}</td>
                    <td>{item.title}</td>
                    <td>{item.body}</td>
                    <td>{item.name}</td>
                    <td>{item.username}</td>
                    <td>{item.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={style.pagination}>
              <Button
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
                size="small"
              >
                <span>Previous</span>
              </Button>
              <Button
                onClick={() => setPage(page + 1)}
                disabled={!hasMore}
                size="small"
              >
                <span>Next</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostTable;
