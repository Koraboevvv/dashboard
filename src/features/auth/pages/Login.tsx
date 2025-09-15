import { memo } from "react";
import type { FormProps } from "antd";
import { Alert, Button, Form, Input } from "antd";
import { useAuth } from "../service/useAuth";
import { useDispatch, useSelector } from "react-redux";
import { setToken } from "../store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import type { RootState } from "../../../app/store";

type FieldType = {
  email: string;
  password: string;
};

const Login = () => {
  const { signIn } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    signIn.mutate(values, {
      onSuccess: (res) => {
        dispatch(setToken(res.data.token));
        navigate("/");
      },
    });
  };

  const message = signIn.error?.response?.data?.message;

  const errorMessage =
    typeof message === "string"
      ? message
      : message?.map((i: string, inx: number) => <p key={inx}>{i}</p>);

  return (
    <div className="bg-gradient-to-br from-slate-100 to-slate-200 min-h-screen grid place-items-center px-4">
      <div className="max-w-[420px] w-full bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2 text-center">Welcome back</h2>
        <p className="text-sm text-gray-500 mb-6 text-center">
          Please sign in to your account
        </p>

        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
          initialValues={
            user ? { email: user.email, password: user.password } : {}
          }
        >
          <Form.Item<FieldType>
            label={<span className="font-medium">Email</span>}
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input autoComplete="email" size="large" placeholder="Enter your email" />
          </Form.Item>

          <Form.Item<FieldType>
            label={<span className="font-medium">Password</span>}
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password autoComplete="current-password" size="large" placeholder="Enter your password" />
          </Form.Item>

          {signIn.isError && (
            <div className="mb-4">
              <Alert
                message="Login failed"
                description={errorMessage}
                type="error"
                showIcon
              />
            </div>
          )}

          <Form.Item label={null} className="mb-2">
            <Button
              loading={signIn.isPending}
              type="primary"
              htmlType="submit"
              size="large"
              className="w-full"
            >
              Sign in
            </Button>
          </Form.Item>

          <div className="flex  items-center text-sm justify-center">
            <Link to="/register" className="text-blue-600 hover:underline">
              Create account
            </Link>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default memo(Login);
