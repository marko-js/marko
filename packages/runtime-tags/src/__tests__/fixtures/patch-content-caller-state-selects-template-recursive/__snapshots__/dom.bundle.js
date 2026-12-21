// tags/tree.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_actions = /*@__PURE__*/ _register("b1", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__input_actions);
const $input_error = ($scope, input_error) => $if($scope, input_error ? 0 : 1);

// template.marko
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => _text($scope.a, $scope._.f), 0, "a4", 0);
const $actions_content = _content$1("a1", "<button>send <!></button>", "Db%", $actions_content__input_title);
const $error = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, ($scope) => $input_error($scope.a, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.g ? void 0 : "bad");
}));
