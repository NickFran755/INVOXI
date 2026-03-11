/* ============================================
   INVOXI — Profile / Settings
   ============================================ */

const Profile = {
  async get() {
    const session = await Auth.getSession();
    const { data, error } = await sb
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single();
    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows
    return data;
  },

  async upsert(profile) {
    const session = await Auth.getSession();
    const { data, error } = await sb
      .from('profiles')
      .upsert({ ...profile, id: session.user.id }, { onConflict: 'id' })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async uploadLogo(file) {
    const session = await Auth.getSession();
    const ext = file.name.split('.').pop();
    const path = `${session.user.id}/logo.${ext}`;

    const { error: uploadErr } = await sb.storage
      .from('logos')
      .upload(path, file, { upsert: true });
    if (uploadErr) throw uploadErr;

    const { data } = sb.storage.from('logos').getPublicUrl(path);
    return data.publicUrl;
  },
};
