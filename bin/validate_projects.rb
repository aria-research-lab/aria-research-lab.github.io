#!/usr/bin/env ruby
# frozen_string_literal: true

# Checks every _projects/*.md entry against _data/project_taxonomy.yml, the synced publication data, and the
# files it refers to. Standard library only.
#
#   ruby bin/validate_projects.rb           # metadata, offline
#   ruby bin/validate_projects.rb --links   # also request every external link and look for its #section
#   ruby bin/validate_projects.rb --site _site   # also check a production build (JEKYLL_ENV=production)
#
# Guide: docs/PROJECT-CATALOG.md

require "cgi"
require "json"
require "net/http"
require "uri"
require "yaml"

Encoding.default_external = Encoding::UTF_8

ROOT = File.expand_path("..", __dir__)
REQUIRED = %w[project_id title description img_alt importance research_areas artifact_types publications].freeze
# Relations that would overstate the library's coverage without a note.
PARTIAL = %w[partly_in components_in].freeze
# Sites that answer automated requests with a challenge page; check these by hand.
BLOCKED = [401, 403, 429].freeze

def load_yaml(path)
  YAML.safe_load(File.read(File.join(ROOT, path)), aliases: true)
end

def strings(value)
  Array(value).map(&:to_s)
end

taxonomy = load_yaml("_data/project_taxonomy.yml")
tags = load_yaml("_data/publication_tags.yml")
pillars = tags.values.map { |tag| tag["research_pillar"] }.compact.uniq
types = taxonomy["artifact_types"].map { |type| type["slug"] }
relation_kinds = taxonomy["relation_kinds"].keys
tasks = taxonomy["tasks"].map { |task| task["slug"] }
kinds = taxonomy["link_kinds"].keys
used_kinds = taxonomy["resources"].map { |resource| resource["kind"] } + taxonomy["artifact_types"].flat_map { |type| type["primary"] }

bibliography = File.read(File.join(ROOT, "_bibliography/papers.bib"))
bib_tags = bibliography.split(/^@/).drop(1).to_h do |entry|
  key = entry[/\A\w+\s*\{\s*([^,\s]+)/, 1]
  [key, entry[/^\s*tags\s*=\s*[{"](.*?)[}"],?\s*$/, 1].to_s.split(",").map(&:strip)]
end

errors = (used_kinds - kinds).uniq.map { |kind| "project_taxonomy.yml: unknown link kind: #{kind}" }
warnings = []
projects = Dir[File.join(ROOT, "_projects/*.md")].sort.map do |path|
  front_matter = File.read(path)[/\A---\n(.*?)\n---/m, 1]
  [File.basename(path), YAML.safe_load(front_matter)]
end

ids = projects.map { |_, data| data["project_id"] }
ids.compact.group_by(&:itself).each { |id, same| errors << "duplicate project_id: #{id}" if same.size > 1 }
%w[importance featured].each do |field|
  projects.map { |_, data| data[field] }.compact.group_by(&:itself).each do |value, same|
    warnings << "#{same.size} projects share #{field}: #{value}" if same.size > 1
  end
end
projects.group_by { |_, data| data["img"] }.each do |image, same|
  warnings << "#{same.map(&:first).join(' and ')} use the same image: #{image}" if image && same.size > 1
end

projects.each do |file, data|
  fail_with = ->(message) { errors << "#{file}: #{message}" }

  REQUIRED.each do |field|
    next if field == "img_alt" && !data["img"]

    fail_with.call("missing #{field}") if data[field].nil? || data[field] == "" || data[field] == []
  end
  fail_with.call("project_id must be lowercase letters, digits, and hyphens") unless data["project_id"].to_s.match?(/\A[a-z0-9-]+\z/)
  fail_with.call("image not found: #{data['img']}") if data["img"] && !File.file?(File.join(ROOT, data["img"]))
  warnings << "#{file}: animated or very large image used as a thumbnail" if data["img"].to_s.end_with?(".gif")

  (strings(data["research_areas"]) - pillars).each { |area| fail_with.call("unknown research area: #{area}") }
  (strings(data["artifact_types"]) - types).each { |type| fail_with.call("unknown artifact type: #{type}") }
  (strings(data["tasks"]) - tasks).each { |task| fail_with.call("unknown task: #{task}") }

  links = data["links"] || []
  links.each do |link|
    fail_with.call("unknown link kind: #{link['kind']}") unless kinds.include?(link["kind"])
    fail_with.call("link needs an absolute https URL or a /site/path: #{link['url']}") unless link["url"].to_s.match?(%r{\A(https://|/)})
  end
  # What "software", "dataset", and "demo" promise; a research algorithm may be listed with only its paper.
  { "library" => "code", "dataset" => "dataset", "demo" => "demo" }.each do |type, kind|
    next unless strings(data["artifact_types"]).include?(type)

    fail_with.call("type #{type} needs a #{kind} link") if links.none? { |link| link["kind"] == kind }
  end

  publications = strings(data["publications"])
  (publications - bib_tags.keys).each { |key| fail_with.call("publication not in papers.bib: #{key}") }
  publication_pillars = publications.flat_map { |key| bib_tags[key] || [] }.map { |tag| tags.dig(tag, "research_pillar") }.compact.uniq
  extra = strings(data["research_areas"]) - publication_pillars
  warnings << "#{file}: research areas not backed by publication tags: #{extra.join(', ')}" if publication_pillars.any? && extra.any?

  fail_with.call("use relations instead of implemented_in and related") if data["implemented_in"] || data["related"]
  (data["relations"] || []).each do |relation|
    fail_with.call("unknown related project: #{relation['id']}") unless ids.include?(relation["id"])
    fail_with.call("unknown relation kind: #{relation['kind']}") unless relation_kinds.include?(relation["kind"])
    fail_with.call("relation #{relation['kind']} needs a note that says what the library has") if PARTIAL.include?(relation["kind"]) && relation["note"].to_s.empty?
  end

  next unless data["redirect"]

  fail_with.call("redirect must be /projects/##{data['project_id']}") unless data["redirect"] == "/projects/##{data['project_id']}"
  fail_with.call("entries with a redirect also need sitemap: false") unless data["sitemap"] == false
end

# Returns the status and the page, following redirects.
def fetch(url, hops = 5)
  uri = URI(url)
  response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 15, read_timeout: 20) do |http|
    http.request(Net::HTTP::Get.new(uri, "User-Agent" => "Mozilla/5.0 (link check)"))
  end
  return fetch(URI.join(url, response["location"]).to_s, hops - 1) if response.is_a?(Net::HTTPRedirection) && hops.positive?

  [response.code.to_i, response.body.to_s.dup.force_encoding("UTF-8").scrub]
rescue StandardError => e
  [e.class.name, ""]
end

# Whether the page has an element for `#fragment`. GitHub prefixes README headings with "user-content-".
def anchor?(html, fragment)
  id = Regexp.escape(CGI.unescape(fragment))
  html.match?(/\b(?:id|name)=(["']?)(?:user-content-)?#{id}\1[\s>\/]/)
end

if ARGV.include?("--links")
  urls = projects.flat_map { |file, data| (data["links"] || []).map { |link| [link["url"], file] } }
  urls.select { |url, _| url.start_with?("https://") }.uniq(&:first).each do |url, file|
    status, body = fetch(url)
    puts "#{status}  #{url}"
    fragment = URI(url).fragment
    if status == 200
      warnings << "#{file}: section not found in the page: #{url}" if fragment && !anchor?(body, fragment)
    elsif BLOCKED.include?(status)
      warnings << "#{file}: check by hand (#{status}): #{url}"
    else
      errors << "#{file}: link failed (#{status}): #{url}"
    end
  end
end

# Checks of a finished production build.
if (index = ARGV.index("--site"))
  site_dir = File.expand_path(ARGV[index + 1] || "_site")
  origin = load_yaml("_config.yml")["url"]
  catalog_path = File.join(site_dir, "projects/index.html")
  abort "error: no built catalog at #{catalog_path}" unless File.file?(catalog_path)

  Dir[File.join(site_dir, "**/*.{html,xml,txt,json}")].each do |path|
    local = File.read(path).scrub[%r{https?://(?:localhost|0\.0\.0\.0|127\.0\.0\.1)[^\s"'<]*}]
    errors << "#{path.delete_prefix("#{site_dir}/")}: development URL: #{local}" if local
  end

  built_file = lambda do |path|
    file = File.join(site_dir, CGI.unescape(path.gsub("+", "%2B")))
    file = File.join(file, "index.html") if File.directory?(file)
    file += ".html" if !File.file?(file) && File.file?("#{file}.html") # GitHub Pages serves /page for page.html
    file if File.file?(file)
  end
  attribute = ->(html, pattern) { html[pattern, 1] && CGI.unescapeHTML(html[pattern, 1]) }
  # Card-only entries build a small forwarding page without its own metadata.
  pages = [["/projects/", "project catalog"]] + projects.reject { |_, data| data["redirect"] }.map { |file, _| ["/projects/#{File.basename(file, '.md')}/", file] }
  pages.each do |path, source|
    page = built_file.call(path)
    next errors << "#{source}: page not built: #{path}" unless page

    html = File.read(page)
    canonical = attribute.call(html, /<link rel="?canonical"? href="?([^"\s>]+)/)
    og_url = attribute.call(html, /<meta property="?og:url"? content="?([^"\s>]+)/)
    og_image = attribute.call(html, /<meta property="?og:image"? content="?([^">]+)/)
    errors << "#{source}: canonical URL is #{canonical.inspect}" unless canonical == origin + path
    errors << "#{source}: og:url is #{og_url.inspect}" unless og_url == origin + path
    errors << "#{source}: og:image not found: #{og_image.inspect}" unless og_image.to_s.start_with?(origin) && built_file.call(og_image.delete_prefix(origin))
    html.scan(%r{<script type="?application/ld\+json"?>(.*?)</script>}m).flatten.each do |block|
      JSON.parse(block)
    rescue JSON::ParserError
      errors << "#{source}: structured data is not valid JSON"
    end

    targets = html.scan(/<(?:a|link|img|script|source)\b[^>]*?\s(?:href|src)=(?:"([^"]*)"|([^"\s>]+))/).map { |pair| pair.compact.first }
    targets.map { |target| CGI.unescapeHTML(target).delete_prefix(origin) }.uniq.each do |target|
      next unless target.start_with?("/", "#") && !target.start_with?("//")

      target_path, fragment = target.split("#", 2)
      file = target_path.empty? ? page : built_file.call(target_path.split("?").first)
      if file.nil?
        errors << "#{source}: broken internal link: #{target}"
      elsif fragment.to_s != "" && file.end_with?(".html") && !anchor?(File.read(file), fragment)
        errors << "#{source}: broken internal link, no such section: #{target}"
      end
    end
  end

  # Static cards and counts, as shown without JavaScript, against the metadata.
  catalog = File.read(catalog_path)
  cards = catalog.scan(/<article class="?pc-card"? id="?([a-z0-9-]+)/).flatten
  errors << "project catalog: cards do not match the projects: #{(cards - ids) + (ids - cards) + cards.select { |id| cards.count(id) > 1 }.uniq}" unless cards.sort == ids.sort
  shown = lambda do |name, value|
    catalog[/data-pc-#{name}=(?:"#{value}"|#{value}(?=[\s>])).*?class="?pc-count"?>(\d+)/m, 1].to_i
  end
  types.each do |type|
    count = projects.count { |_, data| strings(data["artifact_types"]).include?(type) }
    errors << "project catalog: #{type} count is not #{count}" if count.positive? && shown.call("type", type) != count
  end
  taxonomy["resources"].each do |resource|
    count = projects.count { |_, data| (data["links"] || []).any? { |link| link["kind"] == resource["kind"] } }
    errors << "project catalog: #{resource['kind']} count is not #{count}" if count.positive? && shown.call("has", resource["kind"]) != count
  end
end

warnings.each { |message| puts "warning: #{message}" }
errors.each { |message| puts "error: #{message}" }
puts "#{projects.size} projects, #{errors.size} errors, #{warnings.size} warnings"
exit(errors.empty? ? 0 : 1)
