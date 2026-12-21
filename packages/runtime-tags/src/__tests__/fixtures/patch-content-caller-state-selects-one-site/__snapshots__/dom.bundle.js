// tags/text-area.marko
const $if_content__input_error = /*@__PURE__*/ _register("b1", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$if_content__input_actions._($scope);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $if_content__input_actions = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $if = /*@__PURE__*/ _if(0, "<span> </span><!><!>", "D l%", $if_content__setup);
const $input_error = /*@__PURE__*/ _const(4, ($scope) => {
	$if($scope, $scope.e ? 0 : 1);
	$if_content__input_error($scope);
});

// template.marko
const $actions_content = _content$1("a1", "<button>send</button>");
const $error = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $input_error($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.f ? void 0 : "bad");
}));
