# Pastorall

Gestão pastoral: sermões, agenda, membros e liturgia.

- `src/pages.js` é gerado por `build.py` a partir das páginas do protótipo (Claude Design).
- `npm run build` gera a pasta `dist/`, que a Vercel publica.
- Dados e login: Supabase (tabelas `pastorall_*`). Lembretes: função `pastorall-lembretes`, executada a cada 10 minutos.
