# Homepage paper previews

The homepage shows all 13 published papers from MYSSP Cohort 01. The [Hover Stack demo](https://21st.dev/@hyperiux/components/hover-stack) inspired the interaction. Each paper links to its own Project Archive page via `boardUrl(projectId)`.

The WebP images in `public/papers/2026/` are first-page renders at 640 pixels wide and WebP quality 86. Filenames use the lowercase team code. The original PDFs stay on the teams’ Google Drive accounts. Preview titles follow the printed titles, including A-5 and B-2 where the archive titles differ.

| Team | Project ID | Original report |
| --- | --- | --- |
| A-1 | object-detector-occlusion | https://drive.google.com/file/d/1sERziQsnE9srbS8sWv2Jd_k-agibojpZ/view |
| A-2 | llm-personality-emotion | https://drive.google.com/file/d/1CPmskBGtCWS-EPaOJ9pV4mCQC3gozSYV/view |
| A-3 | self-evolving-agents-physics | https://drive.google.com/file/d/1gMPgfitSPYrtsiqKgeJQ27Zts12_JQSR/view |
| A-4 | financial-document-tampering | https://drive.google.com/file/d/1ui3HCGyFi9ohO6rro2f0nJulRbYSZxBv/view |
| A-5 | llm-inference-nondeterminism | https://drive.google.com/file/d/1k46oA9aEzMrKDCPjVbkzunrbizAUhUFt/view |
| B-1 | cancer-immunotherapy | https://drive.google.com/file/d/14YN5vTtcCgZOs7DEdWtUisrBp5pT4VEJ/view |
| B-2 | tp53-sequences-transcripts | https://drive.google.com/file/d/1j5PhcyeGu5emDLfhtCMmZT5kBJAs7O1I/view |
| C-1 | microalgae-harvesting | https://drive.google.com/file/d/1emZbnpjXr_Oi9UA_Gu0E34pwdYKnNqZx/view |
| I-1 | youth-wellbeing-digital-resilience | https://drive.google.com/file/d/1162xzwVkVTFUHxftHKdw9CgCpslb0S67/view |
| I-2A | active-suspension-nonlinearities-a-5fe79ced | https://drive.google.com/file/d/16KNr0Ca9E6yWMgG2FH4f8Zt_OaKZmYRs/view |
| I-2B | active-suspension-nonlinearities-b-4e8011bb | https://drive.google.com/file/d/1snNl9Nt9Uxi1D-UBFFYdncyzJrF40_NS/view |
| M-1 | space-of-trees | https://drive.google.com/file/d/1jLgqNABtwMC-VmQC2gPwuWn1m8nhhEM9/view |
| P-1 | cosmic-ray-muon-imaging | https://drive.google.com/file/d/12HuUrPPYTq2LxObiD_WiYXblqJULZWlZ/view |

If a featured report changes or is withdrawn, update its entry in `src/components/sections/featured-papers.tsx` and regenerate or remove the corresponding thumbnail.
