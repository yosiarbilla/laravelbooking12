/*
  Reset password page dinonaktifkan sementara.
  Seluruh implementasi asli ditutup komentar untuk mencegah error build
  karena import ke controller actions yang tidak tersedia.
*/

interface ResetPasswordProps {
    token: string;
    email: string;
}

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    return null;
}
