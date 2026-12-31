/**
 * 관리자 비밀번호 다시 정하기 (비밀번호를 잊었을 때).
 *   npx tsx --env-file=.env.vercel scripts/reset-admin-password.ts you@example.com
 * 새 비밀번호는 실행 중에 물어봅니다(화면에 표시되지 않음, 10자 이상).
 * 비밀번호가 바뀌면 기존에 로그인해 둔 기기는 모두 자동으로 로그아웃됩니다.
 */
import readline from "node:readline";
import { pool } from "../src/server/db";
import { hashPassword } from "../src/server/admin/auth";

function askHidden(q: string): Promise<string> {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    const anyRl = rl as any;
    anyRl._writeToOutput = (s: string) => { if (s.includes(q)) process.stdout.write(s); else if (s.includes("\n") || s.includes("\r")) process.stdout.write("\n"); };
    rl.question(q, (a) => { rl.close(); resolve(a); });
  });
}

(async () => {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) {
    console.error("사용법: npx tsx scripts/reset-admin-password.ts 이메일");
    process.exitCode = 1;
    return;
  }
  const pw = await askHidden("새 비밀번호(10자 이상): ");
  if (pw.length < 10) throw new Error("비밀번호는 10자 이상이어야 합니다");
  const again = await askHidden("한 번 더 입력: ");
  if (pw !== again) throw new Error("두 비밀번호가 다릅니다. 다시 실행해 주세요");
  const r = await pool.query(`update admin_users set password_hash = $1 where email = $2 returning id`, [hashPassword(pw), email]);
  if (r.rowCount === 0) throw new Error("이 이메일로 등록된 관리자가 없습니다");
  console.log("비밀번호를 바꿨습니다. /admin/login 에서 새 비밀번호로 로그인하세요.");
})().catch((e) => { console.error(e.message ?? e); process.exitCode = 1; }).finally(() => pool.end());
