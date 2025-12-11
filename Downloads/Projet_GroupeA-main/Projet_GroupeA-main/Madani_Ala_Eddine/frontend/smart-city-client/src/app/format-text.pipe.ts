import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
@Pipe({
  name: 'formatText',
  standalone: true
})
export class FormatTextPipe implements PipeTransform {

  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string): SafeHtml {
    if (!value) return '';

    let formatted = value
      // Gras (**text**)
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Italique (*text*)
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Listes à puces (- item ou * item)
      .replace(/^\s*[-*]\s+(.*)$/gm, '<li>$1</li>')
      // Sauts de ligne
      .replace(/\n/g, '<br>');

    // Envelopper les listes si besoin
    if (formatted.includes('<li>')) {
      formatted = formatted.replace(/((<li>.*<\/li>)+)/g, '<ul style="margin: 5px 0; padding-left: 20px;">$1</ul>');
    }

    return this.sanitizer.bypassSecurityTrustHtml(formatted);
  }

}
