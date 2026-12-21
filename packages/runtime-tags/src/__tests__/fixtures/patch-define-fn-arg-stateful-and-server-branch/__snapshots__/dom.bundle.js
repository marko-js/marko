// lib.ts
const units = [
	"",
	"K",
	"M"
];
const lib = { format(value) {
	return value.toUpperCase() + units[value.length % units.length];
} };

// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $Panel_content__fmt__OR__label = /*@__PURE__*/ _or_setup("a8", 5, ($scope) => _text($scope.a, $scope.d($scope.e)));
const $Panel_content__fmt = /*@__PURE__*/ _const(3, $Panel_content__fmt__OR__label);
const $Panel_content__label = /*@__PURE__*/ _const(4, $Panel_content__fmt__OR__label);
const $if_content__input_label = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Panel_content__label($scope.a, $scope._.f)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$Panel_content__fmt($scope.a, $fmt);
};
const $if = /*@__PURE__*/ _if(0, $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(7, ($scope) => $if($scope, $scope.h ? 0 : 1)));
const $setup__script = _script("a2", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.h);
}));
function $fmt2(value) {
	return lib.format(value);
}
function $fmt(value) {
	return lib.format(value);
}
_resumed.a1 = $fmt2;
_resumed.a0 = $fmt;
