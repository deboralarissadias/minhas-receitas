<template>
  <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    <router-link
      :to="{ name: 'home' }"
      class="mb-8 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600"
    >
      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Voltar
    </router-link>

    <article class="prose-custom space-y-6">
      <h1 class="text-2xl font-bold text-gray-800 sm:text-3xl">Política de Privacidade</h1>
      <p class="text-sm text-gray-400">Última atualização: {{ currentDate }}</p>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-gray-700">1. Informações coletadas</h2>
        <p class="text-sm leading-relaxed text-gray-600">
          O <strong>Minhas Receitas</strong> coleta apenas as informações necessárias para o funcionamento do site:
        </p>
        <ul class="list-inside list-disc space-y-1 text-sm text-gray-600">
          <li><strong>Comentários:</strong> nome e texto do comentário, que ficam armazenados até aprovação manual pelo administrador.</li>
          <li><strong>Dados de autenticação:</strong> e-mail e senha utilizados exclusivamente pelo administrador para acessar o painel de gerenciamento.</li>
        </ul>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-gray-700">2. Uso das informações</h2>
        <p class="text-sm leading-relaxed text-gray-600">
          As informações coletadas são utilizadas apenas para:
        </p>
        <ul class="list-inside list-disc space-y-1 text-sm text-gray-600">
          <li>Exibir comentários aprovados na página das receitas.</li>
          <li>Permitir que o administrador gerencie receitas e comentários.</li>
          <li>Manter a segurança do painel administrativo.</li>
        </ul>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-gray-700">3. Comentários</h2>
        <p class="text-sm leading-relaxed text-gray-600">
          Os comentários enviados pelos usuários passam por um processo de aprovação manual antes de serem publicados.
          O administrador pode editar, aprovar, rejeitar ou excluir qualquer comentário.
          Ao enviar um comentário, você concorda que ele poderá ser revisado e moderado.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-gray-700">4. Serviços de terceiros</h2>
        <p class="text-sm leading-relaxed text-gray-600">
          Utilizamos os seguintes serviços para o funcionamento do site:
        </p>
        <ul class="list-inside list-disc space-y-1 text-sm text-gray-600">
          <li><strong>Firebase (Google):</strong> hospedagem do banco de dados Firestore e autenticação de usuários.</li>
          <li><strong>Vercel:</strong> hospedagem e distribuição do site.</li>
        </ul>
        <p class="text-sm leading-relaxed text-gray-600">
          Esses serviços possuem suas próprias políticas de privacidade. Recomendamos a consulta dos respectivos termos.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-gray-700">5. Cookies e rastreamento</h2>
        <p class="text-sm leading-relaxed text-gray-600">
          O site não utiliza cookies próprios para rastreamento. O Firebase pode utilizar cookies técnicos
          para manter a sessão de autenticação do administrador.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-gray-700">6. Segurança</h2>
        <p class="text-sm leading-relaxed text-gray-600">
          Adotamos medidas de segurança para proteger os dados armazenados. No entanto, nenhum
          método de transmissão pela internet é 100% seguro, e não podemos garantir segurança absoluta.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-gray-700">7. Seus direitos</h2>
        <p class="text-sm leading-relaxed text-gray-600">
          Você pode solicitar a exclusão do seu comentário a qualquer momento entrando em contato
          com o administrador do site.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-lg font-semibold text-gray-700">8. Alterações nesta política</h2>
        <p class="text-sm leading-relaxed text-gray-600">
          Esta política pode ser atualizada periodicamente. Alterações significativas serão refletidas
          nesta página com a data de atualização revisada.
        </p>
      </section>
    </article>
  </div>
</template>

<script setup lang="ts">
const currentDate = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
}).format(new Date())
</script>
