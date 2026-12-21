// tags/keep.marko
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__$params = ($scope, body) => $for_content__dynamicTag($scope, body);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", 0, $for_content__$params);
const $if_content__input_items = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__for($scope, [$scope._.e])));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_items);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// tags/panel.marko
const $Title_content__walks = "D l";
const $Title_content__template = "<i> </i>";
const $await_content__$params = ($scope, note) => _text($scope.a, note);
const $await_content = /*@__PURE__*/ _await_content(1, " ", " ");
const $Body_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content__$params);
const $Body_content__input_note = /*@__PURE__*/ _closure_get_setup("c3", 10, ($scope) => $Body_content__await_promise($scope, $scope._.e), 0, "c6", 0);
const $Body_content__setup = ($scope) => {
	$Body_content__input_note($scope);
	$scope.a._ = $scope._;
	$Title_content__setup($scope.a);
	$await_content($scope);
};
const $Body_content = /*@__PURE__*/ _content$1("c2", /*@__PURE__*/ ((_w0) => `<b>${_w0}<!></b>`)($Title_content__template), /*@__PURE__*/ ((_w0) => `D/${_w0}&%l`)($Title_content__walks), $Body_content__setup);
_content_closures_resume($Body_content);
const $Title_content__input_title = /*@__PURE__*/ _closure_get_setup("c1", 9, ($scope) => _text($scope.a, $scope._.d), 0, "c5", 0);
const $Title_content__setup = $Title_content__input_title;
const $Title_content = /*@__PURE__*/ _content$1("c0", $Title_content__template, $Title_content__walks, $Title_content__setup);
_content_closures_resume($Title_content);
