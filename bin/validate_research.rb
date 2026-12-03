#!/usr/bin/env ruby
# frozen_string_literal: true

# Checks _data/research.yml against the synced publication data, the research pages, and the files it refers to.
# Standard library only. Guide: docs/RESEARCH-PAGES.md
#
#   ruby bin/validate_research.rb

require "yaml"

Encoding.default_external = Encoding::UTF_8

ROOT = File.expand_path("..", __dir__)

def read(path)
  File.read(File.join(ROOT, path))
end

research = YAML.safe_load(read("_data/research.yml"))
tags = YAML.safe_load(read("_data/publication_tags.yml"))
bib = read("_bibliography/papers.bib").scan(/^@\w+\s*\{\s*([^,\s]+)/).flatten
directions = research["directions"]
papers = research["papers"]
slugs = directions.map { |direction| direction["slug"] }
pages = Dir[File.join(ROOT, "_pages/research/*.md")].to_h { |path| [File.basename(path, ".md"), File.read(path)] }
projects = Dir[File.join(ROOT, "_projects/*.md")].flat_map { |path| File.read(path).scan(/^project_id: *(\S+)/).flatten }
errors = []

pillars = tags.values.map { |tag| tag["research_pillar"] }.compact.uniq
names = directions.map { |direction| direction["pillar"] }
(pillars - names).each { |name| errors << "no direction for research pillar: #{name}" }
(names - pillars).each { |name| errors << "direction is not a research pillar: #{name}" }

(papers.keys - bib).each { |key| errors << "papers: unknown bibliography key: #{key}" }
papers.each { |key, paper| %w[name step note].each { |field| errors << "papers: #{key} has no #{field}" unless paper[field] } }
papers.each { |key, paper| errors << "papers: #{key} has an open question; do not publish those" if paper["open"] }

used = research["themes"].flat_map { |theme| theme["papers"] } + research["relations"].flat_map { |relation| relation["papers"] || [] }
research["relations"].each do |relation|
  errors << "relation without papers must be conceptual: #{relation['label']}" if relation["kind"] == "documented" && Array(relation["papers"]).empty?
  (relation["between"] - slugs).each { |slug| errors << "relations: unknown direction: #{slug}" }
end

directions.each do |direction|
  slug = direction["slug"]
  page = pages[slug]
  errors << "missing page: _pages/research/#{slug}.md" unless page
  errors << "#{slug}: figure not found" unless File.exist?(File.join(ROOT, direction["figure"]["src"]))
  threads = direction["subdirections"] + (direction["threads"] || [])
  used += direction["featured"] + (direction["tracks"] || []).flat_map { |track| track["papers"] } + threads.flat_map { |thread| thread["papers"] || [] }
  Array(direction["figure"]["video"]).each { |file| errors << "#{slug}: video not found: #{file}" unless File.exist?(File.join(ROOT, file)) }
  (direction["artifact_notes"] || {}).each_key { |id| errors << "#{slug}: artifact_notes: unknown project_id: #{id}" unless projects.include?(id) }
  errors << "#{slug}: tracks need at least one track with two papers; leave them out otherwise" if direction["tracks"]&.none? { |track| track["papers"].size > 1 }
  next unless page

  listed = page.scan(/papers\.liquid keys="([^"]+)"/).flatten.flat_map { |keys| keys.split(",").map(&:strip) }
  listed += listed.flat_map { |key| papers.dig(key, "earlier") || [] }
  used += listed
  linked = (direction["tracks"] || []).flat_map { |track| track["papers"] } + threads.flat_map { |thread| thread["papers"] || [] }
  (linked - listed).uniq.each { |key| errors << "#{slug}: #{key} is linked but not listed on the page" }
  errors << "#{slug}: the page does not include research/lead.liquid" unless page.include?("research/lead.liquid")
  (direction["threads"] || []).each do |thread|
    errors << "#{slug}: no heading \"#{thread['name']}\" on the page" unless page.match?(/^###? #{Regexp.escape(thread['name'])}$/)
  end
  direction["subdirections"].each do |sub|
    heading = /^## #{Regexp.escape(sub['name'])}$/
    errors << "#{slug}: no \"## #{sub['name']}\" heading on the page" unless page.match?(heading)
  end
end
(used - papers.keys).uniq.each { |key| errors << "paper without an entry under papers: #{key}" }
(papers.keys - used).each { |key| errors << "paper is never shown: #{key}" }

# Anchors that tags.yaml sends visitors to must exist on the overview.
anchors = names.map { |name| name.downcase.gsub(/[^a-z0-9]+/, "-") }
anchors += directions.flat_map { |direction| direction["subdirections"].map { |sub| sub["link"] || sub["name"].downcase.gsub(/[^a-z0-9]+/, "-") } }
tags.each { |tag, data| errors << "#{tag}: no such anchor: #{data['research_anchor']}" if data["research_anchor"] && !anchors.include?(data["research_anchor"].delete("#")) }

research["demos"].each do |demo|
  id = demo["id"]
  include_path = File.join(ROOT, "_includes/research-interactive-demos", demo["file"])
  errors << "demo #{id}: no direction #{demo['direction']}" unless slugs.include?(demo["direction"])
  errors << "demo #{id}: missing _pages/research/demos/#{id}.md" unless File.exist?(File.join(ROOT, "_pages/research/demos/#{id}.md"))
  errors << "demo #{id}: not shown on its direction page" unless pages[demo["direction"]].to_s.include?("demo.liquid id=\"#{id}\"")
  if !File.exist?(include_path)
    errors << "demo #{id}: missing include #{demo['file']}"
  elsif !File.read(include_path).include?("id=\"#{demo['anchor']}\"")
    errors << "demo #{id}: #{demo['file']} has no id #{demo['anchor']}"
  end
  %w[title text evidence].each { |field| errors << "demo #{id}: no #{field}" unless demo[field] }
end
demo_files = Dir[File.join(ROOT, "_includes/research-interactive-demos/*.html")].map { |path| File.basename(path) }
(demo_files - research["demos"].map { |demo| demo["file"] }).each { |file| errors << "demo include without an entry: #{file}" }

missing = bib - papers.keys
warn "Not on the research pages: #{missing.join(', ')}" if missing.any?
if errors.any?
  warn errors.map { |error| "ERROR #{error}" }
  exit 1
end
puts "#{directions.size} directions, #{papers.size} papers, and #{research['demos'].size} demos are valid."
