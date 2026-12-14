// tags/inner.marko
const $template = "<div><!></div>";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_actions = $dynamicTag;

// tags/outer.marko
const $if_content__input_actions = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_actions($scope.a, $scope._.e), "c0");
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content__input_actions);
const $open = /*@__PURE__*/ _fill_let("c2", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("c1", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $actions_content__input_title = /*@__PURE__*/ _closure_get(4, ($scope) => _text($scope.a, $scope._.d), "a0", 0, "a2", 0);
const $actions_content = _content$1("a1", "<button>send <!></button>", "Db%", $actions_content__input_title);
