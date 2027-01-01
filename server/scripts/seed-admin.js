require("dotenv").config();
const { supabase } = require("../src/config/supabase");

const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;

if (!adminEmail || !adminPassword) {
  console.error("ADMIN_EMAIL and ADMIN_PASSWORD must be set.");
  process.exit(1);
}

async function seed() {
  const { data: authUser, error: authError } =
    await supabase.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true, // skips email verification for staff accounts
    });
  if (authError) {
    console.error(authError);
    process.exit(1);
  }

  const { data, error } = await supabase
    .from("employees")
    .insert({
      first_name: "Admin",
      last_name: "User",
      email: adminEmail,
      role: "admin",
      active: true,
      auth_user_id: authUser.user.id,
    })
    .select();

  if (error) {
    console.error(error);
    process.exit(1);
  }
  console.log("Seeded admin:", data);
  process.exit(0);
}
seed();
