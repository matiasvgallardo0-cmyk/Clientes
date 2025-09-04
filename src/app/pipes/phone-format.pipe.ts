
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'phoneFormat' })
export class PhoneFormatPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';
    const clean = value.replace(/\s+/g, '');
    const chunks: string[] = [];
    for (let i = 0; i < clean.length; i += 4) {
      chunks.push(clean.substring(i, i + 4));
    }
    return chunks.join(' ');
  }
}
