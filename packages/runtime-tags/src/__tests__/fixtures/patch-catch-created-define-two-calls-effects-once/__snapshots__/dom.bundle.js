// tags/panel.marko
const $Message_content__walks = "D l%c";
const $Message_content__template = "<i> </i><!><!>";
const $for_content__text__OR__item__script = _script_patch("b0 ^e", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[$scope._.e + $scope.c] = (runs[$scope._.e + $scope.c] || 0) + 1;
	}
});
const $for_content__text__OR__item = /*@__PURE__*/ _or(3, $for_content__text__OR__item__script, "b1");
const $for_content__text = /*@__PURE__*/ _for_closure(1, $for_content__text__OR__item, "b9", 7);
const $for_content__setup = $for_content__text;
const $for_content__$params = /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$for_content__text__OR__item($scope);
});
const $Message_content__detail__script = _script_patch("b6 g", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[$scope.g] = (runs[$scope.g] || 0) + 1;
	}
});
const $Message_content__detail = /*@__PURE__*/ _const(6, ($scope) => {
	_text($scope.a, $scope.g);
	$Message_content__detail__script($scope);
});
const $Message_content__err_message__OR__text = /*@__PURE__*/ _or(5, ($scope) => $Message_content__detail($scope, `${$scope.e}: ${$scope._.e}`));
const $Message_content__err_message = /*@__PURE__*/ _closure_get(5, $Message_content__err_message__OR__text, "b7");
const $Message_content__for = /*@__PURE__*/ _for_of_unkeyed(1, "<u> </u>", "D ", $for_content__setup, $for_content__$params);
const $Message_content__setup = ($scope) => {
	$Message_content__err_message($scope);
	$Message_content__for($scope, [[1, 2]]);
};
const $Message_content__text = /*@__PURE__*/ _const(4, ($scope) => {
	$Message_content__err_message__OR__text($scope);
	$for_content__text($scope);
});
const $catch_content__setup = ($scope) => {
	$scope.a._ = $scope;
	$Message_content__setup($scope.a);
	$scope.b._ = $scope;
	$Message_content__setup($scope.b);
	$Message_content__text($scope.b, "k");
};
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($Message_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const(4, ($scope) => {
	$Message_content__text($scope.a, $scope.e);
	$catch_content__err_message__closure($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("b3", /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<!>`)($Message_content__template, $Message_content__template), /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&b`)($Message_content__walks, $Message_content__walks), $catch_content__setup, $catch_content__$params);

// template.marko
const $label = /*@__PURE__*/ _fill_let("a1", 5);
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));
