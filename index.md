---
layout: default
---

  <div class='filters'>
    <h2 id="platform-label">Plateforme</h2>
    <div class="button-group filter-button-group" role="group" aria-labelledby="platform-label" data-filter-group="platform">
        {% for plateform in site.data.plateforms %}
        <button class='button button_tags' type="button" aria-pressed="false" data-filter="{{ plateform | downcase | replace: ' ', '_' | escape }}">{{ plateform | escape }}</button>
        {%endfor%}
        <button class='button button_tags button_plateform'  type="button" data-filter="" aria-pressed="true">Tout</button>
    </div>

    <h2 id="topic-label">Sujet</h2>
    <div class="button-group filter-button-group" role="group" aria-labelledby="topic-label" data-filter-group="categories" >
        {% for categorie in site.data.categories %}
        <button class='button button_tags' type="button" aria-pressed="false" data-filter="{{ categorie | downcase | replace: ' ', '_' | escape }}">{{ categorie | escape }}</button>
        {%endfor%}
        <button class='button button_tags button_categorie'  type="button" data-filter="" aria-pressed="true">Tout</button>
    </div>

  </div>

  <div>
    <label for="search">Recherche</label>
  </div>

  <div class="search">
    <div class="search-field">
      <img class="search-icon" src="{{ '/assets/images/followers.svg' | relative_url }}" alt="" aria-hidden="true"/>
      <input type="search" class="quicksearch" placeholder="Nom, sujet ou mot-clé…" name="search" id="search" />
    </div>
    <button class='button button_tags' type="button" id="random-creator" aria-haspopup="dialog">Aléatoire</button>
    <button class="button button_tags" type="button" id="reset-filters" hidden>Effacer les filtres</button>
  </div>



<p id="result-count" role="status" aria-live="polite"></p>
<section class="Grid" aria-label="Profils de créateurs">
  {% for creators in site.data.creators %}
    {% if creators.condition_card %}
      {% assign youtube = '' %}
      {% assign twitch = '' %}
      {% assign avatar = '' %}
      {% assign description = '' %}
      {% if creators.condition_youtube %}
        {% assign youtube = creators.youtube_channel_id | default: '' | strip %}
      {% endif %}
      {% if creators.condition_twitch %}
        {% assign twitch = creators.twitch_channel_name | default: '' | strip %}
      {% endif %}
      {% assign twitter = creators.twitter_screen_name | default: '' | strip %}
      {% assign hidden_count = creators.youtube_hidden_subscriber_count | append: '' | downcase %}
      {% if youtube != '' %}
        {% assign avatar = creators.youtube_profil_image_url | default: '' | strip %}
        {% assign description = creators.youtube_description | default: '' | strip %}
      {% endif %}
      {% if twitch != '' %}
        {% if avatar == '' %}
          {% assign avatar = creators.twitch_profil_image_url | default: '' | strip %}
        {% endif %}
        {% if description == '' %}
          {% assign description = creators.twitch_description | default: '' | strip %}
        {% endif %}
      {% endif %}
      <article class="Card {{ creators.categories | escape }}{% if youtube != '' %} youtube{% endif %}{% if twitch != '' %} twitch{% endif %}">
        <h3 class="Card__title">
          <span class="Card__avatar" aria-hidden="true" data-initial="{{ creators.global_name | strip | slice: 0 | upcase | escape }}">
            {% if avatar != '' %}
              <img src="{{ avatar | escape }}" class="Card__profileImage" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"/>
            {% endif %}
          </span>
          <span class="Card__name"><span aria-hidden="true">@</span>{{ creators.global_name | escape }}</span>
        </h3>
        <p class="Card__description">{{ description | escape | newline_to_br }}</p>
        <footer class="SocialNetworks">
          {% if twitter != '' %}
            <a class="CallToAction Network Network--twitter" rel="noopener noreferrer" href="https://twitter.com/{{ twitter | url_encode | escape }}" target="_blank" aria-label="Twitter de {{ creators.global_name | escape }}">
              <svg class="Network__icon" aria-hidden="true" viewBox="0 0 16 16"><use href="{{ '/assets/minima-social-icons.svg' | relative_url }}#twitter"></use></svg>
              {% if creators.twitter_followers and creators.twitter_followers != '' %}
                <span class="follower-counter">{{ creators.twitter_followers | escape }}</span>
              {% endif %}
            </a>
          {% endif %}
          {% if youtube != '' %}
            <a class="CallToAction Network Network--youtube" rel="noopener noreferrer" href="https://youtube.com/channel/{{ youtube | url_encode | escape }}" target="_blank" aria-label="YouTube de {{ creators.global_name | escape }}">
              <img src="{{ '/assets/images/youtube.svg' | relative_url }}" alt=""/>
              {% if hidden_count != '1' and hidden_count != 'true' and creators.youtube_subscriber_count and creators.youtube_subscriber_count != '' %}
                <span class="follower-counter">{{ creators.youtube_subscriber_count | escape }}</span>
              {% endif %}
            </a>
          {% endif %}
          {% if twitch != '' %}
            <a class="CallToAction Network Network--twitch" rel="noopener noreferrer" href="https://twitch.com/{{ twitch | url_encode | escape }}" target="_blank" aria-label="Twitch de {{ creators.global_name | escape }}">
              <img src="{{ '/assets/images/twitch-logo.svg' | relative_url }}" alt=""/>
              {% if creators.twitch_followers and creators.twitch_followers != '' %}
                <span class="follower-counter">{{ creators.twitch_followers | escape }}</span>
              {% endif %}
            </a>
          {% endif %}
        </footer>
      </article>
    {% endif %}
  {% endfor %}
</section>
<dialog id="display-card-container" aria-label="Profil aléatoire">
  <button type="button" class="close" aria-label="Fermer le profil" autofocus>×</button>
  <div class="preview"></div>
</dialog>
<script type="module" src="{{ '/assets/js/script.js' | relative_url }}"></script>
