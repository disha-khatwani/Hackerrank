'use client';

import { useStore } from '@/lib/store';

export default function ProfilePage() {
  const { user, signIn, notify } = useStore();
  if (!user) return null;
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    signIn(user.email, { firstName: String(f.get('first') || user.firstName), lastName: String(f.get('last') || '') });
    notify('Profile updated');
  };
  return (
    <>
      <h1 className="page-title">Personal Information</h1>
      <form className="account-form" onSubmit={submit}>
        <div className="grid-2">
          <label className="field"><span>First name</span><input name="first" defaultValue={user.firstName} /></label>
          <label className="field"><span>Last name</span><input name="last" defaultValue={user.lastName} /></label>
        </div>
        <label className="field"><span>E-mail</span><input value={user.email} disabled /></label>
        <button className="btn btn-primary" type="submit">Save Changes</button>
      </form>
    </>
  );
}
