# frozen_string_literal: true

site_directory = File.expand_path("../_site", __dir__)
sitemap_path = File.join(site_directory, "sitemap.xml")
robots_path = File.join(site_directory, "robots.txt")

missing = [sitemap_path, robots_path].reject { |path| File.file?(path) && !File.zero?(path) }
abort "Missing generated discovery files: #{missing.join(', ')}" unless missing.empty?

sitemap = File.read(sitemap_path, encoding: "UTF-8")
robots = File.read(robots_path, encoding: "UTF-8")

abort "Generated sitemap is not a URL set" unless sitemap.include?("<urlset")
abort "Generated sitemap has the wrong canonical origin" unless sitemap.include?("https://bryan-porter.com/")
abort "Generated robots.txt does not advertise the sitemap" unless robots.include?("Sitemap: https://bryan-porter.com/sitemap.xml")

puts "Verified sitemap.xml and robots.txt"

# Check the homepage artwork and ensure original article photos are filtered
# without modifying the source posts.
require "yaml"

art = YAML.safe_load_file(File.expand_path("../_data/blog_art.yml", __dir__))
abort "Expected all nine blog designs" unless art.length >= 9 && art.values.map { |entry| entry["design"] }.uniq.length >= 9
pages = [File.join(site_directory, "index.html")] +
        Dir.glob(File.join(site_directory, "page*", "index.html"))
homepage_html = pages.map { |path| File.read(path, encoding: "UTF-8") }.join("\n")
thumbnail_count = homepage_html.scan(/class="blog-art"/).length
abort "Expected #{art.length} blog thumbnails, found #{thumbnail_count}" unless thumbnail_count == art.length
abort "Missing homepage photo gallery" unless homepage_html.include?("data-homepage-photos")

art.each do |url, entry|
  next unless entry["photo_markup"]

  slug = url.delete_prefix("/")
  candidates = [
    File.join(site_directory, "#{slug}.html"),
    File.join(site_directory, slug, "index.html"),
    File.join(site_directory, slug)
  ]
  article = candidates.find { |path| File.file?(path) }
  abort "Missing generated article #{url}" unless article
  html = File.read(article, encoding: "UTF-8")
  source = entry.fetch("photo_markup")[/src="([^"]+)"/, 1]
  abort "Original photo remains in #{url}" if html.include?(%(src="#{source}"))
end
puts "Verified homepage artwork and article photo filtering"
