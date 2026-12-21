// tags/card.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_content = $dynamicTag;

// tags/outer.marko
const $await_content__c = /*@__PURE__*/ _closure_get_setup("c1", 8, ($scope) => $input_content($scope.a, $scope._.g));
const $c = _fill("c2", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($await_content__c)));
const $await_promise = /*@__PURE__*/ _await_promise(1);
const $p = /*@__PURE__*/ _fill("c3", /*@__PURE__*/ _let(7, ($scope) => $await_promise($scope, $scope.h)));
const $setup__script = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, 0);
}));

// template.marko
const $outer_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => _text($scope.c, $scope._._.f), ($scope) => $scope._._, "a4", 0);
const $outer_content__uid = ($scope, uid) => {
	_attr($scope.a, "id", uid);
	_attr($scope.b, "for", uid);
};
const $outer_content__setup = ($scope) => {
	$outer_content__input_label($scope);
	$outer_content__uid($scope, _id($scope));
};
const $outer_content = _content$1("a0", "<input><label> </label>", " b D ", $outer_content__setup);
