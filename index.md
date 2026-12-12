---
layout: default
---

<script src="https://kit.fontawesome.com/72c07d4b2a.js" crossorigin="anonymous"></script>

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
    <img class="search-icon" src="assets/images/followers.svg" alt="" aria-hidden="true"/>
    <input type="search" class="quicksearch" placeholder="Nom, sujet ou mot-clé…" name="search" id='search' />
    <button class='button button_tags' type="button" id="random-creator" aria-haspopup="dialog">Aléatoire</button>
    <button class="button button_tags" type="button" id="reset-filters" hidden>Effacer les filtres</button>
  </div>



<p id="result-count" role="status" aria-live="polite"></p>
<section class="Grid" aria-label="Profils de créateurs">
        {% for creators in site.data.creators %}
				{% if creators.condition_card %}
            <article class="Card {{ creators.categories | escape }} {{ creators.plateforms | escape }}">
                <h3 class='Card__title'>
                    {% if creators.youtube_profil_image_url != '' %}
                    <img src='{{ creators.youtube_profil_image_url | escape }}'  class="Card__profileImage" alt="" loading="lazy" decoding="async"/>
                    {% else %}
                    <img src='{{ creators.twitch_profil_image_url | escape }}'  class="Card__profileImage" alt="" loading="lazy" decoding="async"/>
                    {% endif %}
                    <span class="Card__name">
<span aria-hidden="true">@</span>{{ creators.global_name | escape }}
</span>
                </h3>
                <!--div class="categories">
                  <p class="category">
                    #Python
                  </p>
                  <p class="category">
                    #IA
                  </p>
                </div-->
                <p class="Card__description">
                    {% if creators.youtube_description != '' %}
                        {{ creators.youtube_description | escape | newline_to_br }}
                    {% else %}
                        {{ creators.twitch_description | escape | newline_to_br }}
                    {% endif %}
                </p>
                <footer class="SocialNetworks">
                  {% if  creators.twitter_account_name   != '' and creators.twitter_followers != '' %}
                  <a class="CallToAction Network Network--twitter" rel="noopener" href='https://twitter.com/{{ creators.twitter_screen_name| strip | url_encode | escape}}' target="_blank">
                    <i class="fab fa-twitter"></i>
                    <span class="ReaderOnly">twitter</span>
                    <span class="follower-counter" aria-hidden="true">{{ creators.twitter_followers }}</span>
                  </a>
                  {% endif %}
                  {% if creators.youtube_channel_name  != ''  and	creators.condition_youtube	%}
                  <a class='CallToAction Network Network--youtube' rel="noopener" href='https://youtube.com/channel/{{ creators.youtube_channel_id | strip | url_encode | escape }}' target="_blank">
                    <img src="assets/images/youtube.svg" alt="" aria-hidden="true"/>
                    <span class="ReaderOnly">youtube</span>
                    <span class="follower-counter" aria-hidden="true">{{ creators.youtube_subscriber_count}}</span>
                  </a>
                  {% endif %}     
                  {%  if   creators.twitch_channel_name  != '' and creators.condition_twitch  %}
                  <a class='CallToAction Network Network--twitch' rel="noopener" href='https://twitch.com/{{ creators.twitch_channel_name | strip | url_encode | escape }}' target="_blank">
                    <i class="fab fa-twitch"></i>
                    <span class="ReaderOnly">twitch</span>
                    <span class="follower-counter" aria-hidden="true">{{ creators.twitch_followers}}</span>
                  </a>
                  {% endif  %}
                </footer>
                <!--div class="votes-container">
                  <p class="votes-count">345 votes</p>
                  <div>
                    <span class="thumb" vote="true">
                      <img src="assets/images/thumb.svg"/>
                    </span>
                    <span class="thumb" vote="false">
                      <img class="down" src="assets/images/thumb.svg"/>
                    </span>
                  </div>
                </div-->         
        </article>
				{% endif %}
        {% endfor %}
</section>
<dialog id="display-card-container" aria-label="Profil aléatoire">
  <button type="button" class="close" aria-label="Fermer le profil" autofocus>×</button>
  <div class="preview"></div>
</dialog>
<script type="module" src="{{ '/assets/js/script.js' | relative_url }}"></script>
