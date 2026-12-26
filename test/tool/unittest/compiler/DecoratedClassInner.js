@qx.decorator.Class()
class DecoratedClassInner extends qx.core.Object {
  static create() {
    @qx.decorator.Class()
    class DecoratedClassInner extends qx.core.Object {}
    return DecoratedClassInner;
  }
}
