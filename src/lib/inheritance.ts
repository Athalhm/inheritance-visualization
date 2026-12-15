/**
 * Membaca struktur inheritance langsung dari class JavaScript (prototype chain),
 * jadi pohon di layar selalu sesuai dengan kode `extends` yang sebenarnya.
 */
import type { AnyClass, ClassMeta } from '@/models'

/** Metadata milik class itu sendiri (bukan warisan static dari parent). */
export function ownMeta(C: AnyClass): ClassMeta {
  if (!Object.hasOwn(C, 'meta')) {
    throw new Error(`Class "${C.name}" belum punya "static readonly meta".`)
  }
  return C.meta
}

export function isAbstract(C: AnyClass): boolean {
  return ownMeta(C).abstrak === true
}

/** Parent class, atau `null` jika C adalah class paling atas. */
export function getParent(C: AnyClass): AnyClass | null {
  const parent: unknown = Object.getPrototypeOf(C)
  return typeof parent === 'function' && Object.hasOwn(parent, 'meta') ? (parent as AnyClass) : null
}

/** Rantai pewarisan dari class paling atas sampai C, misalnya [Hewan, Vertebrata, Mamalia, Kucing]. */
export function getChain(C: AnyClass): AnyClass[] {
  const chain: AnyClass[] = []
  for (let k: AnyClass | null = C; k; k = getParent(k)) chain.unshift(k)
  return chain
}

/** Turunan langsung dari C di antara `classes`. */
export function getChildren(C: AnyClass, classes: readonly AnyClass[]): AnyClass[] {
  return classes.filter((k) => getParent(k) === C)
}

/** Semua turunan konkret (bisa di-`new`) dari C, termasuk cucu dan seterusnya. */
export function getConcreteDescendants(C: AnyClass, classes: readonly AnyClass[]): AnyClass[] {
  return getChildren(C, classes).flatMap((child) =>
    isAbstract(child) ? getConcreteDescendants(child, classes) : [child, ...getConcreteDescendants(child, classes)],
  )
}

export interface FieldInfo {
  name: string
  /** Class yang memperkenalkan field ini. */
  definedIn: AnyClass
}

/** Semua field yang dimiliki objek dari class C, beserta asal class-nya. */
export function getFields(C: AnyClass): FieldInfo[] {
  return getChain(C).flatMap((k) => (ownMeta(k).fieldBaru ?? []).map((name) => ({ name, definedIn: k })))
}

/**
 * Status sebuah method dilihat dari class C:
 * - `abstract`     : baru dideklarasikan, belum ada isinya (wajib diisi turunan)
 * - `implementasi` : C mengisi method abstract milik leluhurnya
 * - `override`     : C mengganti method yang sudah punya isi di leluhurnya
 * - `baru`         : method yang pertama kali muncul di C
 * - `warisan`      : C memakai method milik leluhur apa adanya
 */
export type MethodStatus = 'abstract' | 'implementasi' | 'override' | 'baru' | 'warisan'

export interface MethodInfo {
  name: string
  status: MethodStatus
  /** Class yang isinya dipakai (atau yang mendeklarasikan, jika abstract). */
  definedIn: AnyClass
}

function ownMethodNames(C: AnyClass): string[] {
  return Object.getOwnPropertyNames(C.prototype).filter(
    (name) => name !== 'constructor' && typeof Object.getOwnPropertyDescriptor(C.prototype, name)?.value === 'function',
  )
}

export function getMethods(C: AnyClass): MethodInfo[] {
  const chain = getChain(C)
  const names: string[] = []
  for (const k of chain) {
    for (const name of [...(ownMeta(k).methodAbstrak ?? []), ...ownMethodNames(k)]) {
      if (!names.includes(name)) names.push(name)
    }
  }

  return names.map((name): MethodInfo => {
    const implementers = chain.filter((k) => ownMethodNames(k).includes(name))
    const declarer = chain.find((k) => ownMeta(k).methodAbstrak?.includes(name)) ?? C
    const nearest = implementers.at(-1)

    if (!nearest) return { name, status: 'abstract', definedIn: declarer }
    if (nearest !== C) return { name, status: 'warisan', definedIn: nearest }
    if (implementers.length > 1) return { name, status: 'override', definedIn: C }
    if (declarer !== C) return { name, status: 'implementasi', definedIn: C }
    return { name, status: 'baru', definedIn: C }
  })
}

export type Instance = Record<string, unknown>

/** Membuat objek dari class konkret. Class abstract tidak boleh di-`new`, jadi menghasilkan `null`. */
export function createInstance(C: AnyClass): Instance | null {
  if (isAbstract(C)) return null
  const Concrete = C as unknown as new () => Instance
  return new Concrete()
}

/** Memanggil method tanpa argumen pada sebuah objek dan mengembalikan hasilnya sebagai teks. */
export function callMethod(instance: Instance, name: string): string {
  const method = instance[name]
  if (typeof method !== 'function') throw new Error(`"${name}" bukan method.`)
  return String(method.call(instance))
}

/** Nama class seperti di kode, misalnya "Kura-kura" → "KuraKura", "Kendaraan Darat" → "KendaraanDarat". */
export function namaKode(C: AnyClass): string {
  return ownMeta(C)
    .nama.split(/[\s-]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}
