import { Pipe, PipeTransform } from '@angular/core';

/** Returns the value if it is an array (e.g. a translated list), otherwise an empty list. */
@Pipe({ name: 'asArray', standalone: true })
export class AsArrayPipe implements PipeTransform {
  transform<T>(value: T[] | unknown): T[] {
    return Array.isArray(value) ? value : [];
  }
}
