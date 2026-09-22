# Supabase Storage Setup

This guide details how to set up the necessary Storage buckets for the LawSections platform.

## 1. Lawyer Documents Bucket
- **Name:** `lawyer-documents`
- **Public:** No (Private bucket)
- **File Size Limit:** 10MB
- **Allowed MIME Types:** `image/jpeg`, `image/png`, `application/pdf`

### Storage Policies (lawyer-documents)
1. **Insert:** Authenticated users can upload files to their own folder:
   ```sql
   (auth.uid() = (storage.foldername(name))[1]::uuid)
   ```
2. **Select:** Only the owning lawyer or an admin can read the files. No public access.

## 2. Profile Photos Bucket
- **Name:** `profile-photos`
- **Public:** Yes
- **File Size Limit:** 5MB
- **Allowed MIME Types:** `image/jpeg`, `image/png`, `image/webp`

### Storage Policies (profile-photos)
1. **Insert/Update:** Authenticated users can upload to their own folder.
2. **Select:** Publicly accessible (anyone can view profile photos).
3. **Delete:** Users can delete their own photos.
