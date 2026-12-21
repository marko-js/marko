// template.marko
const $Message_content__walks = "%b";
const $Message_content__template = "<!>";
const $Message_content__input_before__OR__input_after = /*@__PURE__*/ _or_setup("a8", 5, ($scope) => _text($scope.a, $scope.d + $scope.e));
const $Message_content__input_before = /*@__PURE__*/ _const(3, $Message_content__input_before__OR__input_after);
const $Message_content__input_after = /*@__PURE__*/ _const(4, $Message_content__input_before__OR__input_after);
const $Wrap_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $Wrap_content2__as__OR__onClick__OR__content = /*@__PURE__*/ _or_setup("a7", 6, ($scope) => $Wrap_content2__dynamicTag($scope, $scope.d, ($_) => ({
	onClick: $scope.e,
	content: $scope.f
})), 2);
const $Wrap_content2__onClick = /*@__PURE__*/ _const(4, $Wrap_content2__as__OR__onClick__OR__content);
const $Wrap_content__input_after = /*@__PURE__*/ _closure_get_setup("a2", 5, ($scope) => $Message_content__input_after($scope.a, $scope._.d), 0, "a6", 0);
const $Wrap_content__setup = ($scope) => {
	$Wrap_content__input_after($scope);
	$Message_content__input_before($scope.a, "hello");
};
const $Wrap_content = _content$1("a1", $Message_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Message_content__walks), $Wrap_content__setup);
const $x = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(4, ($scope) => $Wrap_content2__onClick($scope.a, $onClick($scope))));
const $onClick = ($scope) => function() {
	console.log($x($scope, +$scope.e + 1) - 1);
};
_resumed.a0 = $onClick;
