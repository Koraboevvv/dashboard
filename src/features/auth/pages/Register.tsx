import { memo } from "react";
import type { FormProps } from "antd";
import { Alert, Button, Form, Input } from "antd";
import { useAuth } from "../service/useAuth";
import { useDispatch } from "react-redux";
import { setKey, setUser } from "../store/authSlice";
import { Link, useNavigate } from "react-router-dom";

type FieldType = {
  email: string;
  password: string;
  fname: string;
  lname?: string;
  address?: string;
};

const Register = () => {
  const { signUp } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    signUp.mutate(values, {
      onSuccess: (res) => {
        dispatch(setUser(values));
        dispatch(setKey(res.verificationKey));
        navigate("/otp");
      },
    });
  };

  const message = signUp.error?.response?.data?.message;

  const errorMessage =
    typeof message === "string"
      ? message
      : message?.map((i: string, inx: number) => <p key={inx}>{i}</p>);

  return (
    <div className="bg-gradient-to-br from-slate-100 to-slate-200 min-h-screen grid place-items-center px-4">
      <div className="max-w-[480px] w-full bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-slate-900 mb-2 text-center">Create an account</h2>
        <p className="text-sm text-gray-500 mb-6 text-center">
          Fill in the form to register and get started
        </p>

        <Form
          name="register"
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item<FieldType>
              label={<span className="font-medium">First name</span>}
              name="fname"
              rules={[{ required: true, message: "Please input your first name!" }]}
            >
              <Input size="large" placeholder="John" />
            </Form.Item>

            <Form.Item<FieldType>
              label={<span className="font-medium">Last name</span>}
              name="lname"
            >
              <Input size="large" placeholder="Doe" />
            </Form.Item>
          </div>

          <Form.Item<FieldType>
            label={<span className="font-medium">Address</span>}
            name="address"
          >
            <Input size="large" placeholder="123 Main St" />
          </Form.Item>

          <Form.Item<FieldType>
            label={<span className="font-medium">Email</span>}
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input size="large" placeholder="example@email.com" />
          </Form.Item>

          <Form.Item<FieldType>
            label={<span className="font-medium">Password</span>}
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password size="large" placeholder="••••••••" />
          </Form.Item>

          {signUp.isError && (
            <div className="mb-4">
              <Alert message="Registration failed" description={errorMessage} type="error" showIcon />
            </div>
          )}

          <Form.Item label={null} className="mb-2">
            <Button
              loading={signUp.isPending}
              type="primary"
              htmlType="submit"
              size="large"
              className="w-full"
            >
              Sign up
            </Button>
          </Form.Item>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
};

export default memo(Register);
