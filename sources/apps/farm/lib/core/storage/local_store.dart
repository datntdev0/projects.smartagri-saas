import 'package:sembast_web/sembast_web.dart';

/// Offline-first local key/value storage abstraction.
abstract interface class LocalStore {
  Future<void> open();
  Future<void> close();
  Future<void> put(String collection, String key, Map<String, Object?> value);
  Future<Map<String, Object?>?> get(String collection, String key);
  Future<List<Map<String, Object?>>> getAll(String collection);
  Future<void> delete(String collection, String key);
}

/// [LocalStore] backed by sembast (IndexedDB on web). Not opened at startup;
/// call [open] explicitly before use.
class SembastLocalStore implements LocalStore {
  SembastLocalStore({this.name = 'smartagri_farm'});

  final String name;
  Database? _db;

  Database get _database {
    final db = _db;
    if (db == null) {
      throw StateError('LocalStore is not open. Call open() first.');
    }
    return db;
  }

  StoreRef<String, Map<String, Object?>> _store(String collection) =>
      stringMapStoreFactory.store(collection);

  @override
  Future<void> open() async {
    _db ??= await databaseFactoryWeb.openDatabase(name);
  }

  @override
  Future<void> close() async {
    await _db?.close();
    _db = null;
  }

  @override
  Future<void> put(
    String collection,
    String key,
    Map<String, Object?> value,
  ) async {
    await _store(collection).record(key).put(_database, value);
  }

  @override
  Future<Map<String, Object?>?> get(String collection, String key) =>
      _store(collection).record(key).get(_database);

  @override
  Future<List<Map<String, Object?>>> getAll(String collection) async {
    final records = await _store(collection).find(_database);
    return records.map((r) => r.value).toList();
  }

  @override
  Future<void> delete(String collection, String key) async {
    await _store(collection).record(key).delete(_database);
  }
}
