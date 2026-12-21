// tags/keep.marko
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__$params = ($scope, body) => $for_content__dynamicTag($scope, body);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", 0, $for_content__$params);
const $if_content__input_items = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__for($scope, [$scope._.e])));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_items);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// tags/panel.marko
const $Body_content__input_count = /*@__PURE__*/ _closure_get_setup("c1", 7, ($scope) => _text($scope.a, $scope._.d), 0, "c3", 0);
const $Body_content = /*@__PURE__*/ _content$1("c0", "<b> </b>", "D ", $Body_content__input_count);
_content_closures_resume($Body_content);
const $input_count__closure = /*@__PURE__*/ _closure($Body_content__input_count);
const $input_count = /*@__PURE__*/ _const(3, $input_count__closure);

// template.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_count($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
