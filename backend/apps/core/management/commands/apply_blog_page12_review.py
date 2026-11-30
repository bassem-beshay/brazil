from __future__ import annotations

from pathlib import Path

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils import timezone

from apps.cms.models import Blog, SiteProfile
from apps.core.blog_page12_review import PAGE_12_DELETE_SLUGS, PAGE_12_IMAGE_DIRECTIVES


REPOSITORY_DIR = Path(__file__).resolve().parents[5]


class Command(BaseCommand):
    help = 'Apply the approved Page 12 image replacements and blog deletion list.'

    def add_arguments(self, parser):
        parser.add_argument('--dry-run', action='store_true')

    def handle(self, *args, **options):
        update_targets = {
            post.slug: post
            for post in Blog.objects.filter(slug__in=PAGE_12_IMAGE_DIRECTIVES)
        }
        missing_updates = sorted(PAGE_12_IMAGE_DIRECTIVES.keys() - update_targets.keys())
        if missing_updates:
            raise CommandError(f'Required image targets are missing: {missing_updates}')

        public_root = REPOSITORY_DIR / 'frontend' / 'public'
        if public_root.exists():
            for directive in PAGE_12_IMAGE_DIRECTIVES.values():
                urls = [directive['main_image']]
                urls.extend(image['url'] for image in directive.get('gallery', []))
                for url in urls:
                    asset = public_root / url.lstrip('/')
                    if not asset.exists():
                        raise CommandError(f'Approved image is missing: {asset}')

        delete_matches = set(
            Blog.objects.filter(slug__in=PAGE_12_DELETE_SLUGS).values_list('slug', flat=True)
        )
        changed_posts = []
        changed_fields: dict[int, set[str]] = {}

        def set_value(post: Blog, field: str, value) -> None:
            if getattr(post, field) == value:
                return
            setattr(post, field, value)
            changed_fields.setdefault(post.pk, set()).add(field)

        for slug, post in update_targets.items():
            directive = PAGE_12_IMAGE_DIRECTIVES[slug]
            set_value(post, 'main_image', directive['main_image'])
            set_value(post, 'main_image_credit', directive.get('credit', ''))
            set_value(post, 'main_image_source_url', directive.get('source_url', ''))
            if 'gallery' in directive:
                set_value(post, 'gallery', directive['gallery'])
            if post.pk in changed_fields:
                changed_posts.append(post)

        self.stdout.write(
            f'delete_matches={len(delete_matches)}/{len(PAGE_12_DELETE_SLUGS)} '
            f'updates={len(changed_posts)}/{len(PAGE_12_IMAGE_DIRECTIVES)} '
            f'current_total={Blog.objects.count()}'
        )
        if options['dry_run']:
            self.stdout.write(self.style.SUCCESS('Dry run complete; no database changes were made.'))
            return

        with transaction.atomic():
            deleted_posts = Blog.objects.filter(slug__in=PAGE_12_DELETE_SLUGS).count()
            Blog.objects.filter(slug__in=PAGE_12_DELETE_SLUGS).delete()
            updated_at = timezone.now()
            for post in changed_posts:
                post.updated_at = updated_at
                fields = sorted(changed_fields[post.pk] | {'updated_at'})
                post.save(update_fields=fields)
            SiteProfile.objects.update(blog_count=Blog.objects.count())

        self.stdout.write(
            self.style.SUCCESS(
                f'Applied Page 12 review: deleted_posts={deleted_posts}, '
                f'updated={len(changed_posts)}, remaining={Blog.objects.count()}'
            )
        )
