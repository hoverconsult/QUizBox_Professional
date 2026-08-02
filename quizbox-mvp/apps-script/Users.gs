function getCurrentUser_(context) {
  var profile = findOne_('Profiles', function(candidate) { return candidate.user_id === context.user.user_id; });
  return {
    user_id: context.user.user_id,
    email: context.user.email_normalized,
    account_status: context.user.account_status,
    role: context.user.platform_role,
    profile: profile ? {
      display_name: profile.display_name,
      bio: profile.bio || '',
      locale: profile.locale || 'en'
    } : null,
    session: {
      expires_at: context.session.expires_at,
      renewed_token: context.renewedToken || null
    }
  };
}

