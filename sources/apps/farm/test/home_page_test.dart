import 'package:flutter_test/flutter_test.dart';
import 'package:smartagri_farm/app.dart';

void main() {
  testWidgets('home page shows Smartagri Farm', (tester) async {
    await tester.pumpWidget(const FarmApp());
    await tester.pumpAndSettle();

    expect(find.text('Smartagri Farm'), findsWidgets);
  });
}
