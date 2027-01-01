# SQL commands for CabinCrew Sim 0.9.8.132

Run these in Supabase → **SQL Editor**. Step 1 is needed for every update; the rest are one-off or optional.

## 1. Update the database (every release, safe to run again)
Paste the whole file `CabinCrewSim_supabase_setup_V0.9.8.132.sql` (it is also in `Private/tools/`) and run it. The last lines print a list: every line should say `ok`.

## 2. Remove the stray ZoiD trigger (only if you ran the ZoiD script here by mistake)
```sql
drop trigger if exists zoid_email_changed on auth.users;
drop function if exists public.sync_email();
```

## 3. Make yourself Marketplace admin (once)
```sql
insert into public.market_admins(uid)
select id from auth.users where email = 'YOUR-DISCORD-EMAIL' on conflict do nothing;
```

## 4. Turn away old versions (after the new game and website are published)
```sql
update public.app_flags set val = '0.9.8.132' where key = 'min_build';
update public.app_flags set on_ = true        where key = 'lock_old_versions';
```
Turn it off again at any time:
```sql
update public.app_flags set on_ = false where key = 'lock_old_versions';
```
Check it is registered: `select rolconfig from pg_roles where rolname = 'authenticator';` should list `pgrst.db_pre_request=public.check_build`.
If it is missing, run: `alter role authenticator set pgrst.db_pre_request = 'public.check_build'; notify pgrst, 'reload config';`
Emergency switch-off of the whole mechanism: `alter role authenticator reset pgrst.db_pre_request; notify pgrst, 'reload config';`

## 5. Human check (hCaptcha), when the Edge Function and keys are set up
```sql
update public.app_flags set on_ = true  where key = 'captcha_required';   -- on
update public.app_flags set on_ = false where key = 'captcha_required';   -- off
```

## 6. Clean-up of old and unverified accounts
It runs by itself about once a day. To look first, or run it now:
```sql
select public.purge_preview();   -- how many unverified and inactive (over 1 year) accounts there are
select public.purge_inactive();  -- delete them now
select * from cron.job;          -- only if pg_cron is enabled (Database → Extensions)
```

## 7. Handy checks
```sql
select * from public.app_flags;
select uid, name, auth_uid is not null as verified, last_seen, sb_user is not null as has_simbrief from public.profiles order by last_seen desc limit 50;
```

## 8. Delete one account on request
```sql
select public._erase((select auth_uid from public.profiles where uid = 'THE-PROFILE-UID'), 'THE-PROFILE-UID');
```
