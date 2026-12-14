// tags/text-area.marko
const $if_content__input_error = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.a, $scope._._.d), "b0", ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__input_error($scope);
	$if_content__input_actions($scope);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $if_content__input_actions = /*@__PURE__*/ _closure_get(6, ($scope) => $if_content__dynamicTag($scope, $scope._._.e), "b1", ($scope) => $scope._._, "b5", 0);
const $Actions_content__if = /*@__PURE__*/ _if(0, "<span> </span><!><!>", "D l%", $if_content__setup);
const $Actions_content__input_error = /*@__PURE__*/ _closure_get(5, ($scope) => $Actions_content__if($scope, $scope._.d ? 0 : 1), "b4");
const $input_error__closure = /*@__PURE__*/ _closure($Actions_content__input_error, $if_content__input_error);
const $input_error = /*@__PURE__*/ _const(3, $input_error__closure);

// template.marko
const $actions_content = _content$1("a0", "<button>send</button>");
const $error = /*@__PURE__*/ _fill_let("a2", 6, ($scope) => $input_error($scope.a, $scope.g));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.g ? void 0 : "bad");
}));
