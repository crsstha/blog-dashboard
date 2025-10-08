import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Card from "../../components/Card";
import type { Post, User } from "../../types";
import { useEffect, useState } from "react";
import { Loader, RefreshCcwIcon } from "lucide-react";
import style from "./style.module.scss";

const Chart = () => {
  const userURL = "https://jsonplaceholder.typicode.com/users";
  const postURL = "https://jsonplaceholder.typicode.com/posts";
  const [numberOfPosts, setNumberOfPosts] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [pieChatData, setPieChatData] = useState<
    {
      name: string;
      numberOfPosts: number;
    }[]
  >();

  const fetchTableData = async () => {
    try {
      const users = await fetch(userURL);
      const posts = await fetch(postURL);
      const usersData = await users.json();
      const postsData = (await posts.json()) as Post[];

      const data = usersData.map((userData: User) => {
        const posts = postsData.filter(
          (post: Post) => post.userId === userData.id
        );
        return {
          name: userData.username,
          posts: posts.length || 0,
        };
      });

      const pieData = postsData.reduce<
        { name: string; numberOfPosts: number }[]
      >((acc, post) => {
        const user = usersData.find((user: User) => user.id === post.userId);
        if (user) {
          const city = user.address.city;
          const exists = acc.find((item) => item.name === city);
          if (exists) {
            exists.numberOfPosts += 1;
          } else {
            acc.push({ name: city, numberOfPosts: 1 });
          }
        }
        return acc;
      }, []);

      setPieChatData(pieData);
      setNumberOfPosts(data);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      setIsError(true);
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    fetchTableData();
  }, []);

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#06b6d4",
    "#6366f1",
    "#84cc16",
    "#f97316",
    "#14b8a6",
  ];

  return (
    <>
      <Card>
        <h2>Number of Posts Per User</h2>
        {isLoading && (
          <Card className={style.loaderWrapper} style={{ minHeight: "300px" }}>
            <Loader className={style.loader} />
          </Card>
        )}
        {isError && (
          <Card className={style.errorWrapper} style={{ minHeight: "300px" }}>
            <h3>Something went wrong! Please Refresh the page</h3>
            <RefreshCcwIcon
              onClick={() => window.location.reload()}
              style={{ cursor: "pointer" }}
            />
          </Card>
        )}
        {!isLoading && !isError && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={numberOfPosts}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="posts" fill="#ff637e" name="Number of Posts" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </Card>
      <Card>
        <h2>Posts Distribution by City</h2>
        {isLoading && (
          <Card className={style.loaderWrapper} style={{ minHeight: "300px" }}>
            <Loader className={style.loader} />
          </Card>
        )}
        {isError && (
          <Card className={style.errorWrapper} style={{ minHeight: "300px" }}>
            <h3>Something went wrong! Please Refresh the page</h3>
            <RefreshCcwIcon
              onClick={() => window.location.reload()}
              style={{ cursor: "pointer" }}
            />
          </Card>
        )}
        {!isLoading && !isError && (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieChatData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${((percent as number) * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="numberOfPosts"
              >
                {pieChatData &&
                  pieChatData.map((entry, index) => (
                    <Cell
                      key={`cell-${entry.name}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
      </Card>
    </>
  );
};

export default Chart;
