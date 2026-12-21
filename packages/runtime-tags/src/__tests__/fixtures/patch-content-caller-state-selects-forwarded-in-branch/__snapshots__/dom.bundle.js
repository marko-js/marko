// tags/inner.marko
const $template = "<div><!></div>";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_actions = $dynamicTag;

// tags/outer.marko
const $if_content__input_actions = /*@__PURE__*/ _register("c1", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_actions($scope.a, $scope._.e)));
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content__input_actions);
const $input_error = ($scope, input_error) => $if($scope, input_error ? 0 : 1);

// template.marko
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("a2", 6, ($scope) => _text($scope.a, $scope._.e), 0, "a4", 0);
const $actions_content = _content$1("a1", "<button>send <!></button>", "Db%", $actions_content__input_title);
const $error = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $input_error($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.f ? void 0 : "bad");
}));
